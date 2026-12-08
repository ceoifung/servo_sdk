// 按命令号组帧。帧头 AB/AC，读写用命令号，不是寄存器地址。型号差异只写在各目录的 spec.js。
globalThis.Extension = class Extension {
  constructor() {
    this.bag = {};
  }

  getInfo() {
    const operations = Object.assign({}, SPEC.operations);
    if (!SPEC.setCenter) delete operations.setCenter;
    return {
      apiVersion: 2,
      id: SPEC.id,
      name: SPEC.name,
      description: SPEC.description,
      version: SPEC.version,
      cover: SPEC.cover,
      baudrates: SPEC.baudrates,
      defaultBaud: SPEC.defaultBaud,
      scan: SPEC.scan,
      broadcastId: SPEC.broadcastId,
      protocol: SPEC.protocol,
      motion: SPEC.motion,
      operations,
      buttons: SPEC.buttons,
      extraActions: SPEC.extraActions,
      resources: SPEC.resources,
      registers: [],
      rows: SPEC.rows.map((row) => {
        const address = commandOf(row.id);
        return address == null ? row : Object.assign({ address }, row);
      })
    };
  }

  plan(request) {
    const args = request.args || {};
    if (request.operation === "readParameters") {
      this.bag = {};
      return SPEC.reads.map((item, index) => step(args.id, item.command, item.what, index === SPEC.reads.length - 1, false));
    }
    if (request.operation === "poll") {
      return [step(args.id, SPEC.commands.poll, "bundle", true, true)];
    }
    if (request.operation === "writeParameter") {
      const field = SPEC.writes[args.row];
      if (!field) fail("errors.unsupportedOperation");
      const steps = [];
      if (field.what) steps.push(step(args.id, field.command, field.what, false, false));
      steps.push({ kind: "request", request: { operation: "rc", args: { id: args.id, command: field.command, write: true, row: args.row, value: args.value } } });
      if (field.save) steps.push(...commit());
      return steps;
    }
    if (request.operation === "setCenter") {
      if (!SPEC.setCenter) return null;
      return [
        { kind: "request", request: { operation: "rc", args: { id: args.id, command: SPEC.commands.center, write: true, data: SPEC.commands.centerData.slice() } } },
        ...commit()
      ];
    }
    if (request.operation === "setId") {
      return [
        { kind: "request", request: { operation: "rc", args: { id: args.id, command: SPEC.commands.setId, write: true, data: u16(args.newId) } } },
        ...commit()
      ];
    }
    if (request.operation === "setBaud") {
      return [
        { kind: "request", request: { operation: "rc", args: { id: args.id, command: SPEC.commands.setBaud, write: true, data: u16(Math.round(args.baud / 100)) } } },
        ...commit()
      ];
    }
    if (request.operation === "factoryReset") {
      return [{ kind: "request", request: { operation: "rc", args: { id: SPEC.superId, command: SPEC.commands.factory, write: true, data: SPEC.commands.marker.slice() } } }];
    }
    return null;
  }

  encode(request) {
    const args = request.args || {};
    if (request.operation === "rc") return this.rc(args);
    if (request.operation === "ping") return packet(args.id, SPEC.commands.ping, [], { what: "ping" }, true);
    if (request.operation === "torqueOn") return packet(args.id, SPEC.commands.torque, SPEC.commands.torqueOn.slice(), {}, false);
    if (request.operation === "torqueOff") return packet(args.id, SPEC.commands.torque, SPEC.commands.torqueOff.slice(), {}, false);
    if (request.operation === "move") return packet(args.id, SPEC.commands.move, i16(args.position).concat(u16(args.accel || 0)), {}, false);
    fail("errors.unsupportedOperation");
  }

  rc(args) {
    let data = [];
    if (args.data) data = args.data.slice();
    else if (args.row) {
      const field = SPEC.writes[args.row];
      data = field.what ? patch(this.bag[field.what], field, args.value) : packField(field, args.value);
    }
    return packet(args.id, args.command, data, { what: args.what, final: !!args.final, poll: !!args.poll }, !args.write);
  }

  decode(input) {
    const buf = input.buffer || [];
    const start = buf.indexOf(0xAC);
    if (start < 0) return buf.length ? { status: "discard", consumed: buf.length } : { status: "needMore", consumed: 0 };
    if (start > 0) return { status: "discard", consumed: start };
    if (buf.length < 5) return { status: "needMore", consumed: 0 };
    const len = buf[2];
    if (len < 5 || len > 250) return { status: "discard", consumed: 1 };
    if (buf.length < len) return { status: "needMore", consumed: 0 };
    if (checksum(buf.slice(0, len - 1)) !== buf[len - 1]) return { status: "discard", consumed: 1 };
    const params = buf.slice(4, len - 1);
    const ctx = input.context || {};
    const want = ctx.command;
    if (want != null && (buf[3] & 127) !== (want & 127)) return { status: "frame", consumed: len, matched: false };
    if (buf[3] === 0x80) {
      const value = ctx.poll ? { samples: [] } : ctx.final ? { rows: rowsFrom(this.bag) } : null;
      return { status: "frame", consumed: len, value };
    }
    if (ctx.what) this.bag[ctx.what] = params;
    let value = ctx.what === "ping" ? true : null;
    if (ctx.poll) value = { samples: samplesFrom(params) };
    else if (ctx.what && ctx.what !== "ping" && ctx.what !== "save") value = { rows: rowsFrom(this.bag) };
    else if (ctx.final) value = { rows: rowsFrom(this.bag) };
    return { status: "frame", consumed: len, matched: true, value };
  }
};

function commandOf(id) {
  const write = SPEC.writes[id];
  if (write) return write.command;
  const what = id === "softwareVersion" ? "software" : id === "hardwareVersion" ? "hardware" : id === "runTime" ? "runtime" : id;
  const read = SPEC.reads.find((item) => item.what === what);
  return read ? read.command : null;
}

function view(id, name, access, unit, extra) {
  return Object.assign({ id, name, access, unit: unit || "" }, extra || {});
}

function step(id, command, what, final, poll) {
  return { kind: "request", optional: !poll, request: { operation: "rc", args: { id, command, what, final, poll } } };
}

function saveStep() {
  return { kind: "request", request: { operation: "rc", args: { id: SPEC.superId, command: SPEC.commands.save, what: "save", write: true, data: SPEC.commands.marker.slice() } } };
}

function commit() {
  return [saveStep(), { kind: "delay", ms: 100 }];
}

function packet(id, command, data, context, expect) {
  const body = [0xAB, id & 255, (5 + data.length) & 255, command & 255].concat(data);
  body.push(checksum(body));
  const wait = expect !== false && (id & 255) !== SPEC.broadcastId;
  return { tx: body, expectResponse: wait, timeoutMs: 120, context: Object.assign({ id: id & 255, command: command & 255 }, context) };
}

function checksum(data) {
  let sum1 = 0xAB;
  let sum2 = 0xAC;
  for (const byte of data) {
    sum1 = (sum1 + byte) & 255;
    sum2 = (sum2 + sum1) & 255;
  }
  return (sum1 + sum2) & 255;
}

function u16(value) {
  const n = Math.round(value) & 0xFFFF;
  return [n & 255, (n >> 8) & 255];
}

function i16(value) {
  return u16(value);
}

function writeAt(bytes, offset, width, value, signed) {
  let n = Math.round(value);
  if (signed && n < 0) n += 2 ** (width * 8);
  for (let i = 0; i < width; i++) bytes[offset + i] = (n >>> (i * 8)) & 255;
}

function readAt(bytes, offset, width, signed) {
  let n = 0;
  for (let i = width - 1; i >= 0; i--) n = n * 256 + (bytes[offset + i] || 0);
  if (signed && n >= 2 ** (width * 8 - 1)) n -= 2 ** (width * 8);
  return n;
}

function packField(field, value) {
  if (field.pack === "baud") return u16(Math.round(value / 100));
  const raw = Math.round(value * (field.scale || 1));
  if (field.pack === "u8") return [raw & 255];
  return u16(raw);
}

function patch(bytes, field, value) {
  if (!bytes) fail("errors.readFailed");
  const next = bytes.slice();
  const scale = field.scale || 1;
  if (field.bits) {
    const shift = field.bits[0];
    const mask = ((1 << field.bits[1]) - 1) << shift;
    let n = readAt(next, 0, 4, false);
    n = (n & ~mask) | ((Math.round(value) << shift) & mask);
    n &= 0x3FFFFFFF;
    writeAt(next, 0, 4, n, false);
    return next;
  }
  const width = field.width || next.length;
  while (next.length < field.at + width) next.push(0);
  writeAt(next, field.at, width, value * scale, !!field.signed);
  return next;
}

function rowsFrom(bag) {
  const rows = [];
  const put = (id, value) => rows.push({ id, value });
  if (bag.product) rows.push({ id: "product", text: textOf(bag.product) });
  if (bag.software && bag.software.length >= 4) put("softwareVersion", readAt(bag.software, 0, 4, false));
  if (bag.hardware && bag.hardware.length >= 4) put("hardwareVersion", readAt(bag.hardware, 0, 4, false));
  if (bag.runtime && bag.runtime.length >= 4) put("runTime", readAt(bag.runtime, 0, 4, false) / 1000);
  if (bag.id && bag.id.length >= 2) put("id", readAt(bag.id, 0, 2, false));
  if (bag.baud && bag.baud.length >= 2) put("baud", readAt(bag.baud, 0, 2, false) * 100);
  if (bag.config && bag.config.length >= 4) {
    const n = readAt(bag.config, 0, 4, false);
    put("powerOn", n & 3);
    put("direction", (n >> 2) & 1);
    put("writeReply", (n >> 3) & 1);
    put("motorMode", (n >> 4) & 1);
    put("rejectOverLimit", (n >> 5) & 1);
    put("angleCalibration", (n >> 6) & 1);
    put("saveTurns", (n >> 7) & 1);
  }
  if (bag.trim && bag.trim.length >= 6) {
    put("centerOffset", readAt(bag.trim, 0, 2, true) / 10);
    put("ccwScale", readAt(bag.trim, 2, 2, true));
    put("cwScale", readAt(bag.trim, 4, 2, true));
  }
  if (bag.limit && bag.limit.length >= 8) {
    put("ccwLimit", readAt(bag.limit, 0, 4, true) / 10);
    put("cwLimit", readAt(bag.limit, 4, 4, true) / 10);
  }
  const plain = [
    ["replyDelay", bag.replyDelay, 2, 1], ["speedLimit", bag.speedLimit, 2, 1], ["currentLimit", bag.currentLimit, 2, 1],
    ["pwmLimit", bag.pwmLimit, 2, 1], ["resolution", bag.resolution, 2, 10], ["stallProtectionTime", bag.stallTime, 2, 10],
    ["stallPwm", bag.stallPwm, 2, 1], ["stallCurrent", bag.stallCurrent, 2, 1], ["torqueEnable", bag.torque, 1, 1]
  ];
  for (const [id, bytes, width, scale] of plain) {
    if (bytes && bytes.length >= width) put(id, readAt(bytes, 0, width, false) / scale);
  }
  if (bag.voltageLimit && bag.voltageLimit.length >= 4) {
    put("voltageLow", readAt(bag.voltageLimit, 0, 2, false) / 10);
    put("voltageHigh", readAt(bag.voltageLimit, 2, 2, false) / 10);
  }
  if (bag.currentProtect && bag.currentProtect.length >= 4) {
    put("currentProtect", readAt(bag.currentProtect, 0, 2, false));
    put("currentProtectTime", readAt(bag.currentProtect, 2, 2, false) / 10);
  }
  if (bag.tempProtect && bag.tempProtect.length >= 2) put("temperatureProtectionThreshold", readAt(bag.tempProtect, 0, 2, true) / 10);
  if (bag.mode && bag.mode.length >= 1) put("moveMode", bag.mode[0]);
  if (bag.mode && bag.mode.length >= 2) put("holdTime", bag.mode[1] / 10);
  if (bag.status && bag.status.length >= 1) put("status", bag.status[0]);
  if (bag.position && bag.position.length >= 4) put("position", readAt(bag.position, 0, 4, true) / 10);
  else if (bag.position && bag.position.length >= 2) put("position", readAt(bag.position, 0, 2, true) / 10);
  if (bag.speed && bag.speed.length >= 2) put("speed", readAt(bag.speed, 0, 2, true));
  if (bag.current && bag.current.length >= 2) put("current", readAt(bag.current, 0, 2, true));
  if (bag.voltage && bag.voltage.length >= 2) put("voltage", readAt(bag.voltage, 0, 2, true) / 10);
  if (bag.temperature && bag.temperature.length >= 2) put("temperature", readAt(bag.temperature, 0, 2, true) / 10);
  if (bag.motorTemperature && bag.motorTemperature.length >= 2) put("motorTemperature", readAt(bag.motorTemperature, 0, 2, true) / 10);
  return rows;
}

function samplesFrom(params) {
  if (!params || params.length < 12) return [];
  return [
    { id: "position", value: readAt(params, 0, 2, true) / 10 },
    { id: "speed", value: readAt(params, 2, 2, true) },
    { id: "current", value: readAt(params, 4, 2, true) },
    { id: "voltage", value: readAt(params, 6, 2, true) / 10 },
    { id: "temperature", value: readAt(params, 8, 2, true) / 10 }
  ];
}

function textOf(bytes) {
  let text = "";
  for (const byte of bytes) {
    if (byte === 0) break;
    text += String.fromCharCode(byte);
  }
  return text;
}

function fail(code) {
  throw Object.assign(new Error(code), { code, params: {} });
}
