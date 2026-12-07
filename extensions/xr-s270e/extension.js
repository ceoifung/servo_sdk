// 由 spec.js 与 codecs/memory.js 生成。改型号请编辑 spec.js，然后运行 node extensions/build-catalog.mjs。
// 型号声明。组帧在 codecs/memory.js。发布用的 extension.js 由目录脚本拼出，不要手改。
const SPEC = {
  "id": "xr-s270e",
  "name": "XR-S270E",
  "description": "S270E总线舵机，磁编码舵机，主要用于机器狗系列。可设置中值，改 ID、波特率和扭矩。中值重新上电后生效。",
  "version": "2.0.0",
  "cover": "cover.png",
  "baudrates": [
    9600,
    19200,
    38400,
    57600,
    115200,
    230400,
    460800,
    500000,
    1000000
  ],
  "defaultBaud": 115200,
  "scan": {
    "from": 0,
    "to": 253
  },
  "broadcastId": 254,
  "protocol": {
    "family": "v1",
    "txHeader": [
      249,
      255
    ],
    "rxHeader": [
      249,
      245
    ],
    "endian": "little"
  },
  "motion": {
    "min": -1350,
    "max": 1350,
    "center": 0
  },
  "operations": {
    "move": {
      "address": 101,
      "fields": [
        {
          "field": "position",
          "size": 4,
          "signed": true
        }
      ]
    },
    "torqueOn": {
      "address": 100,
      "data": [
        2
      ]
    },
    "torqueOff": {
      "address": 100,
      "data": [
        0
      ]
    },
    "setCenter": {
      "address": 24,
      "data": [
        0
      ]
    },
    "setId": {
      "address": 15,
      "size": 1
    },
    "setBaud": {
      "address": 16,
      "size": 2,
      "encode": "div100",
      "apply": "reboot"
    },
    "factoryReset": {
      "address": 3,
      "data": [
        2
      ],
      "id": "broadcast"
    }
  },
  "buttons": [
    {
      "id": "move",
      "group": "motion",
      "label": "转到",
      "key": "btn.move"
    },
    {
      "id": "torqueOn",
      "group": "motion",
      "label": "使能扭矩",
      "key": "btn.torqueOn"
    },
    {
      "id": "torqueOff",
      "group": "motion",
      "label": "释放扭矩",
      "key": "btn.torqueOff"
    },
    {
      "id": "setCenter",
      "group": "config",
      "label": "设置中值",
      "key": "btn.setCenter"
    },
    {
      "id": "setId",
      "group": "config",
      "label": "修改 ID",
      "key": "btn.setId",
      "input": "id"
    },
    {
      "id": "setBaud",
      "group": "config",
      "label": "修改波特率",
      "key": "btn.setBaud",
      "input": "baud"
    },
    {
      "id": "factoryReset",
      "group": "config",
      "label": "恢复出厂",
      "key": "btn.factoryReset"
    }
  ],
  "extraActions": [],
  "resources": [
    {
      "name": "通信协议",
      "key": "res.protocol",
      "url": "https://ceoifung.github.io/servo_sdk/docs/%E5%B0%8FR%E7%A7%91%E6%8A%80XR%20S270%E4%B8%B2%E5%8F%A3%E6%80%BB%E7%BA%BF%E8%88%B5%E6%9C%BA%E9%80%9A%E4%BF%A1%E5%8D%8F%E8%AE%AE.pdf"
    }
  ],
  "rows": [
    {
      "id": "id",
      "name": "ID",
      "access": "rw",
      "unit": "",
      "role": "id"
    },
    {
      "id": "baud",
      "name": "波特率",
      "access": "rw",
      "unit": "",
      "role": "baud"
    },
    {
      "id": "systemConfig",
      "name": "系统配置参数",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "replyDelay",
      "name": "应答延迟时间",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "maxOutputTorque",
      "name": "最大输出扭矩",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "maxOutputCurrent",
      "name": "最大输出电流",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "maxSpeed",
      "name": "最大转动速度",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "zeroOffsetPrimary",
      "name": "一级零位偏移",
      "access": "r",
      "unit": ""
    },
    {
      "id": "zeroOffsetSecondary",
      "name": "二级零位偏移",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "minAngleLimit",
      "name": "最小角度限制",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "maxAngleLimit",
      "name": "最大角度限制",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "lockedMaxTorque",
      "name": "锁舵时最大输出扭矩",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "protectionEnable",
      "name": "异常保护使能开关",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "protectionReleaseMode",
      "name": "异常保护解除方式",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "protectionStatus",
      "name": "异常保护时舵机状态",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "voltageThreshold",
      "name": "电压异常阈值(V)",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "temperatureThreshold",
      "name": "温度异常阈值",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "currentThreshold",
      "name": "电流异常阈值(mA)",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "stallThreshold",
      "name": "堵转/过载异常阈值",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "position",
      "name": "当前位置",
      "access": "rw",
      "unit": "",
      "role": "position",
      "chart": true
    },
    {
      "id": "speed",
      "name": "当前速度",
      "access": "r",
      "unit": "",
      "role": "speed",
      "chart": true
    },
    {
      "id": "current",
      "name": "当前电流",
      "access": "r",
      "unit": "",
      "role": "current",
      "chart": true,
      "chartDefault": false,
      "gauge": {
        "min": 0,
        "max": 20
      }
    },
    {
      "id": "torque",
      "name": "当前扭矩(PWM)",
      "access": "r",
      "unit": "",
      "role": "torque",
      "chart": true
    },
    {
      "id": "temperature",
      "name": "当前温度",
      "access": "r",
      "unit": "℃",
      "role": "temperature",
      "chart": true,
      "chartDefault": false,
      "gauge": {
        "min": 0,
        "max": 100
      }
    },
    {
      "id": "voltage",
      "name": "当前电压",
      "access": "r",
      "unit": "V",
      "role": "voltage",
      "chart": true,
      "chartDefault": false,
      "gauge": {
        "min": 0,
        "max": 12
      }
    },
    {
      "id": "positionDeviation",
      "name": "当前位置偏差",
      "access": "r",
      "unit": ""
    },
    {
      "id": "currentRunTime",
      "name": "当前转动时间",
      "access": "r",
      "unit": ""
    },
    {
      "id": "controlMode",
      "name": "控制模式",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "currentTorqueLimit",
      "name": "当前扭矩限制",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "currentCurrentLimit",
      "name": "当前电流限制",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "currentSpeedLimit",
      "name": "当前速度限制",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "torqueEnable",
      "name": "扭矩开关",
      "access": "rw",
      "unit": ""
    }
  ],
  "fields": [
    {
      "id": "id",
      "address": 15,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "id",
      "chart": false,
      "gauge": false
    },
    {
      "id": "baud",
      "address": 16,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "baud",
      "chart": false,
      "gauge": false
    },
    {
      "id": "systemConfig",
      "address": 17,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "replyDelay",
      "address": 18,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "maxOutputTorque",
      "address": 19,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "maxOutputCurrent",
      "address": 20,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "maxSpeed",
      "address": 21,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "zeroOffsetPrimary",
      "address": 22,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "zeroOffsetSecondary",
      "address": 23,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "minAngleLimit",
      "address": 25,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "maxAngleLimit",
      "address": 26,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "lockedMaxTorque",
      "address": 28,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "protectionEnable",
      "address": 50,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "protectionReleaseMode",
      "address": 51,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "protectionStatus",
      "address": 52,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "voltageThreshold",
      "address": 60,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "temperatureThreshold",
      "address": 61,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "currentThreshold",
      "address": 62,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "stallThreshold",
      "address": 63,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "position",
      "address": 70,
      "size": 4,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "position",
      "chart": true,
      "gauge": false
    },
    {
      "id": "speed",
      "address": 71,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "speed",
      "chart": true,
      "gauge": false
    },
    {
      "id": "current",
      "address": 72,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 0.01,
      "access": "r",
      "role": "current",
      "chart": true,
      "gauge": true
    },
    {
      "id": "torque",
      "address": 73,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "torque",
      "chart": true,
      "gauge": false
    },
    {
      "id": "temperature",
      "address": 74,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "temperature",
      "chart": true,
      "gauge": true
    },
    {
      "id": "voltage",
      "address": 75,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 0.001,
      "access": "r",
      "role": "voltage",
      "chart": true,
      "gauge": true
    },
    {
      "id": "positionDeviation",
      "address": 76,
      "size": 4,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "currentRunTime",
      "address": 77,
      "size": 4,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "controlMode",
      "address": 90,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "currentTorqueLimit",
      "address": 91,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "currentCurrentLimit",
      "address": 92,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "currentSpeedLimit",
      "address": 93,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "torqueEnable",
      "address": 100,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    }
  ]
};

// 内存表舵机共用的组帧。型号差异只写在各目录的 spec.js。
globalThis.Extension = class Extension {
  constructor() {
    this.values = {};
  }

  getInfo() {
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
      operations: SPEC.operations,
      buttons: SPEC.buttons,
      extraActions: SPEC.extraActions,
      resources: SPEC.resources,
      registers: [],
      rows: SPEC.rows
    };
  }

  plan(request) {
    const args = request.args || {};
    const op = request.operation;
    if (op === "readParameters") {
      this.values = {};
      return SPEC.fields.map((field, index) => readStep(args.id, field, index === SPEC.fields.length - 1, "rows"));
    }
    if (op === "poll") {
      this.values = {};
      const live = SPEC.fields.filter((field) => field.chart || field.gauge || liveRole(field.role));
      return live.map((field, index) => readStep(args.id, field, index === live.length - 1, "samples"));
    }
    if (op === "writeParameter") {
      const field = SPEC.fields.find((item) => item.id === args.row);
      if (!field || !field.access.includes("w")) fail("errors.unsupportedOperation");
      return [writeStep(args.id, field.address, encodeNumber(args.value, field.size, field.signed, endian(), field.scale))];
    }
    if (op === "setId") return setId(args);
    if (op === "setBaud") return setBaud(args);
    if (op === "unlockEprom" || op === "lockEprom" || op === "factoryReset" || op === "setCenter" || op === "torqueOn" || op === "torqueOff") {
      const write = namedWrite(op);
      if (!write) return null;
      return expand(args.id, write, args);
    }
    if (op.startsWith("extra:")) {
      const action = (SPEC.extraActions || []).find((item) => item.id === op.slice(6));
      if (!action) return null;
      return action.writes.flatMap((write) => expand(args.id, write, args));
    }
    return null;
  }

  encode(request) {
    const args = request.args || {};
    if (request.operation === "mem") return mem(args);
    if (request.operation === "ping") return instruction(args.id, 1, [], { kind: "ping" }, true);
    if (request.operation === "move") return instruction(args.id, 3, writeParams(SPEC.operations.move.address, moveBytes(args)), {}, true);
    fail("errors.unsupportedOperation");
  }

  decode(input) {
    const family = SPEC.protocol.family;
    const found = family === "v2" ? takeV2(input.buffer || []) : takeV1(input.buffer || []);
    if (found.status !== "frame") return found;
    const ctx = input.context || {};
    if (found.error) {
      const value = ctx.final ? collected(ctx.collect) : null;
      return { status: "frame", consumed: found.consumed, matched: true, value };
    }
    if (ctx.kind === "ping") return { status: "frame", consumed: found.consumed, matched: true, value: true };
    if (ctx.kind === "field" && found.params.length >= ctx.size) {
      this.values[ctx.field] = shown(decodeNumber(found.params.slice(0, ctx.size), ctx.signed, ctx.signBit, endian(), ctx.scale), ctx.scale);
    }
    return { status: "frame", consumed: found.consumed, matched: true, value: ctx.final ? collected(ctx.collect) : null };
  }
};

function liveRole(role) {
  return role === "position" || role === "speed" || role === "torque" || role === "voltage" || role === "temperature" || role === "current";
}

function collected(kind) {
  if (kind === "samples") {
    return { samples: Object.keys(thisValues()).map((id) => ({ id, value: thisValues()[id] })) };
  }
  return { rows: SPEC.fields.filter((field) => thisValues()[field.id] != null).map((field) => ({ id: field.id, value: thisValues()[field.id] })) };
}

function thisValues() {
  return globalThis.__xrExt ? globalThis.__xrExt.values : {};
}

function readStep(id, field, final, collect) {
  const params = SPEC.protocol.family === "v2"
    ? [field.address & 255, (field.address >> 8) & 255, field.size & 255, 0]
    : [field.address & 255, field.size & 255];
  return { kind: "request", request: { operation: "mem", args: { id, instruction: 2, params, expect: true, context: { kind: "field", field: field.id, size: field.size, signed: field.signed, signBit: field.signBit, scale: field.scale, collect, final } } } };
}

function writeStep(id, address, data) {
  return { kind: "request", request: { operation: "mem", args: { id, instruction: 3, params: writeParams(address, data), expect: (id & 255) !== SPEC.broadcastId, context: {} } } };
}

function mem(args) {
  return instruction(args.id, args.instruction, args.params, args.context || {}, args.expect !== false);
}

function namedWrite(op) {
  const ops = SPEC.operations;
  if (op === "torqueOn") return ops.torqueOn;
  if (op === "torqueOff") return ops.torqueOff;
  if (op === "setCenter") return ops.setCenter;
  if (op === "unlockEprom") return ops.unlockEprom;
  if (op === "lockEprom") return ops.lockEprom;
  if (op === "factoryReset") return ops.factoryReset;
  return null;
}

function expand(currentId, write, args) {
  const steps = [writeStep(targetOf(currentId, write, args), write.address, write.data || [])];
  for (const follow of write.follow || []) steps.push(...expand(currentId, follow, args));
  return steps;
}

function targetOf(currentId, write, args) {
  if (write.id === "broadcast") return SPEC.broadcastId;
  if (write.id === "new") return args.newId;
  if (write.id && /^\d+$/.test(String(write.id))) return Number(write.id);
  return currentId;
}

function setId(args) {
  const op = SPEC.operations.setId;
  const steps = [];
  if (op.unlock && SPEC.operations.unlockEprom) steps.push(...expand(args.id, SPEC.operations.unlockEprom, args));
  steps.push(writeStep(args.id, op.address, encodeNumber(args.newId, op.size, false, endian(), 1)));
  for (const follow of op.follow || []) steps.push(...expand(args.id, follow, args));
  if ((op.relock === "new" || op.relock === "same") && SPEC.operations.lockEprom) {
    const lockId = op.relock === "new" ? args.newId : args.id;
    steps.push(...expand(lockId, SPEC.operations.lockEprom, args));
  }
  return steps;
}

function setBaud(args) {
  const op = SPEC.operations.setBaud;
  const steps = [];
  if (op.unlock && SPEC.operations.unlockEprom) steps.push(...expand(args.id, SPEC.operations.unlockEprom, args));
  steps.push(writeStep(args.id, op.address, encodeNumber(baudRaw(op, args.baud), op.size, false, endian(), 1)));
  if (op.apply === "switch") steps.push({ kind: "baud", baud: args.baud });
  for (const follow of op.follow || []) steps.push(...expand(args.id, follow, args));
  if (op.unlock && SPEC.operations.lockEprom) steps.push(...expand(args.id, SPEC.operations.lockEprom, args));
  return steps;
}

function baudRaw(op, baud) {
  if (op.encode === "div100") return Math.floor(baud / 100);
  if (op.encode === "raw") return baud;
  if (op.encode === "index") {
    const index = SPEC.baudrates.indexOf(baud);
    if (index < 0) fail("errors.invalidBaud");
    return index + (op.indexBase || 0);
  }
  if (op.encode === "map") {
    const value = op.map[String(baud)];
    if (value == null) fail("errors.invalidBaud");
    return value;
  }
  fail("errors.invalidBaud");
}

function moveBytes(args) {
  const out = [];
  for (const field of SPEC.operations.move.fields) {
    if (field.const && field.const.length) {
      out.push(...field.const);
      continue;
    }
    const value = field.field === "position" ? args.position : field.field === "speed" ? args.speed : args.accel;
    out.push(...encodeNumber(value || 0, field.size, !!field.signed, endian(), 1));
  }
  return out;
}

function endian() {
  return SPEC.protocol.endian || "little";
}

function instruction(id, code, params, context, expect) {
  const tx = SPEC.protocol.family === "v2" ? buildV2(id, code, params) : buildV1(id, code, params);
  return { tx, expectResponse: !!expect && (id & 255) !== SPEC.broadcastId, timeoutMs: 120, context: context || {} };
}

function buildV1(id, code, params) {
  const header = SPEC.protocol.txHeader && SPEC.protocol.txHeader.length >= 2 ? SPEC.protocol.txHeader : [255, 255];
  const body = [header[0], header[1], id & 255, (params.length + 2) & 255, code & 255, ...params];
  let sum = 0;
  for (let i = 2; i < body.length; i++) sum += body[i];
  body.push((~sum) & 255);
  return body;
}

function buildV2(id, code, params) {
  const length = params.length + 3;
  const packet = [0xFF, 0xFF, 0xFD, 0x00, id & 255, length & 255, (length >> 8) & 255, code & 255, ...params, 0, 0];
  return stuff(packet);
}

const CRC = [0,32773,32783,10,32795,30,20,32785,32819,54,60,32825,40,32813,32807,34,32867,102,108,32873,120,32893,32887,114,80,32853,32863,90,32843,78,68,32833,32963,198,204,32969,216,32989,32983,210,240,33013,33023,250,33003,238,228,32993,160,32933,32943,170,32955,190,180,32945,32915,150,156,32921,136,32909,32903,130,33155,390,396,33161,408,33181,33175,402,432,33205,33215,442,33195,430,420,33185,480,33253,33263,490,33275,510,500,33265,33235,470,476,33241,456,33229,33223,450,320,33093,33103,330,33115,350,340,33105,33139,374,380,33145,360,33133,33127,354,33059,294,300,33065,312,33085,33079,306,272,33045,33055,282,33035,270,260,33025,33539,774,780,33545,792,33565,33559,786,816,33589,33599,826,33579,814,804,33569,864,33637,33647,874,33659,894,884,33649,33619,854,860,33625,840,33613,33607,834,960,33733,33743,970,33755,990,980,33745,33779,1014,1020,33785,1000,33773,33767,994,33699,934,940,33705,952,33725,33719,946,912,33685,33695,922,33675,910,900,33665,640,33413,33423,650,33435,670,660,33425,33459,694,700,33465,680,33453,33447,674,33507,742,748,33513,760,33533,33527,754,720,33493,33503,730,33483,718,708,33473,33347,582,588,33353,600,33373,33367,594,624,33397,33407,634,33387,622,612,33377,544,33317,33327,554,33339,574,564,33329,33299,534,540,33305,520,33293,33287,514];

function crc16(data) {
  let crc = 0;
  for (const byte of data) {
    const index = ((crc >> 8) ^ byte) & 255;
    crc = ((crc << 8) ^ CRC[index]) & 0xFFFF;
  }
  return crc;
}

function stuff(packet) {
  if (packet.length < 8) return packet.slice();
  const out = packet.slice(0, 7);
  const bodyEnd = packet.length - 2;
  for (let i = 7; i < bodyEnd; i++) {
    out.push(packet[i]);
    if (i >= 2 && packet[i] === 0xFD && packet[i - 1] === 0xFF && packet[i - 2] === 0xFF) out.push(0xFD);
  }
  if (out.length !== packet.length - 2) {
    const len = out.length - 7 + 2;
    out[5] = len & 255;
    out[6] = (len >> 8) & 255;
  }
  const crc = crc16(out);
  out.push(crc & 255, (crc >> 8) & 255);
  return out;
}

function writeParams(address, data) {
  const head = SPEC.protocol.family === "v2" ? [address & 255, (address >> 8) & 255] : [address & 255];
  return head.concat(data);
}

function encodeNumber(value, size, signed, order, scale) {
  let raw = Math.round(value / (scale || 1));
  if (signed && raw < 0) raw += 2 ** (size * 8);
  if (raw < 0) raw = 0;
  const bytes = [];
  for (let i = 0; i < size; i++) {
    bytes.push(raw % 256);
    raw = Math.floor(raw / 256);
  }
  return order === "big" ? bytes.reverse() : bytes;
}

function decodeNumber(bytes, signed, signBit, order, scale) {
  const raw = order === "big" ? bytes.slice().reverse() : bytes.slice();
  let n = 0;
  for (let i = 0; i < raw.length; i++) n += raw[i] * (2 ** (8 * i));
  if (signed && raw.length && (raw[raw.length - 1] & 0x80)) n -= 2 ** (raw.length * 8);
  if (signBit != null) {
    const sign = 2 ** signBit;
    if (Math.floor(n / sign) % 2 === 1) n = -(n - sign);
  }
  return n * (scale || 1);
}

function shown(n, scale) {
  if (!scale || scale === 1) return n;
  return Math.round(n * 1e6) / 1e6;
}

function takeV1(buf) {
  const header = SPEC.protocol.rxHeader && SPEC.protocol.rxHeader.length >= 2 ? SPEC.protocol.rxHeader : [255, 255];
  if (!buf.length) return { status: "needMore", consumed: 0 };
  if (buf[0] !== header[0]) return { status: "discard", consumed: 1 };
  if (buf.length < 2) return { status: "needMore", consumed: 0 };
  if (buf[1] !== header[1]) return { status: "discard", consumed: 1 };
  if (buf.length < 6) return { status: "needMore", consumed: 0 };
  const len = buf[3];
  const total = len + 4;
  if (len < 2 || total > 250) return { status: "discard", consumed: 1 };
  if (buf.length < total) return { status: "needMore", consumed: 0 };
  let sum = 0;
  for (let i = 2; i < total - 1; i++) sum += buf[i];
  if (buf[total - 1] !== ((~sum) & 255)) return { status: "discard", consumed: 1 };
  const params = buf.slice(5, 3 + len);
  return { status: "frame", consumed: total, params, error: buf[4] !== 0 };
}

function takeV2(buf) {
  if (!buf.length) return { status: "needMore", consumed: 0 };
  if (buf[0] !== 0xFF) return { status: "discard", consumed: 1 };
  if (buf.length < 4) return { status: "needMore", consumed: 0 };
  if (!(buf[1] === 0xFF && buf[2] === 0xFD && buf[3] !== 0xFD)) return { status: "discard", consumed: 1 };
  if (buf.length < 11) return { status: "needMore", consumed: 0 };
  const len = buf[5] + buf[6] * 256;
  const total = len + 7;
  if (len < 3 || total > 512) return { status: "discard", consumed: 1 };
  if (buf.length < total) return { status: "needMore", consumed: 0 };
  const frame = buf.slice(0, total);
  const crc = frame[frame.length - 2] + frame[frame.length - 1] * 256;
  if (crc16(frame.slice(0, frame.length - 2)) !== crc) return { status: "discard", consumed: 1 };
  const clean = unstuff(frame);
  const cleanLen = clean[5] + clean[6] * 256;
  const params = cleanLen > 4 ? clean.slice(9, 7 + cleanLen - 2) : [];
  return { status: "frame", consumed: total, params, error: clean[8] !== 0 };
}

function unstuff(frame) {
  if (frame.length < 10) return frame.slice();
  const len = frame[5] + frame[6] * 256;
  const body = [];
  let i = 7;
  const end = 7 + Math.max(0, len - 2);
  while (i < end && i < frame.length) {
    body.push(frame[i]);
    if (frame[i] === 0xFD && frame[i + 1] === 0xFD && frame[i - 1] === 0xFF && frame[i - 2] === 0xFF) i += 1;
    i += 1;
  }
  const crc = frame.slice(frame.length - 2);
  const rebuilt = frame.slice(0, 5);
  const newLen = body.length + 2;
  rebuilt.push(newLen & 255, (newLen >> 8) & 255, ...body, ...crc);
  return rebuilt;
}

function fail(code) {
  throw Object.assign(new Error(code), { code, params: {} });
}
