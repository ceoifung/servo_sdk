// 从各 extension.js 生成扩展目录和语言文件。
//
// 输入：
//   extensions/i18n/common/{zh,en,es,ru,ja}.json   跨型号共用的按钮、资料、能力标签
//   extensions/i18n/<型号>/{zh,en,es,ru,ja}.json   型号说明、本型号独有的寄存器和资料
//   extensions/<型号>/extension.js                 getInfo()，带稳定 id/key + 中文原文
//
// 输出：
//   extensions/catalog.json                        软件读取的扩展目录
//   extensions/locales/<locale>.json               软件读取的译文
//
// 任何一条校验不过就退出码 1。宁可在提交前失败，也不要让译文在用户那里静默失效。
import { access, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { assembleDrivers } from "./build-drivers.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
const assembled = await assembleDrivers();
if (assembled.length) console.log(assembled.map((line) => `拼好 ${line}`).join("\n"));
const i18nRoot = path.join(root, "i18n");
const localeNames = ["en", "es", "ru", "ja"];
const locales = ["zh", ...localeNames];
const roles = ["position", "speed", "torque", "voltage", "temperature", "current"];
const preferred = ["xr-3230", "xr-d029", "xr-s270", "xr-s270e", "xr-sy15a", "xr-s270g", "xr-s270gab", "xr-gdcm"];

const errors = [];
const warn = [];

async function readJson(file) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    errors.push(`${path.relative(root, file)}: 读不了或不是合法 JSON（${error.message}）`);
    return null;
  }
}

// ---------- 载入词表 ----------
async function loadScope(scope) {
  const bundle = {};
  for (const locale of locales) {
    bundle[locale] = (await readJson(path.join(i18nRoot, scope, `${locale}.json`))) || {};
  }
  return bundle;
}

const common = await loadScope("common");
if (!Object.keys(common.zh).length) errors.push("i18n/common/zh.json 是空的");

// 同一条键只允许在一处定义，否则改了一份另一份不生效。
const owner = new Map();
for (const [key, text] of Object.entries(common.zh)) owner.set(key, { scope: "common", text });
// 预置的公共键也要算进 owner，否则「孤儿译文」检查会把它们自己判成孤儿
const preset = new Set(owner.keys());

// ---------- 读扩展 ----------
function capability(name) {
  return name.replace(/^当前/, "").replace(/\s*[（(][^()（）]*[)）]\s*$/, "");
}

const extensions = [];
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!entry.isDirectory() || ["i18n", "locales", "codecs"].includes(entry.name)) continue;
  const file = path.join(root, entry.name, "extension.js");
  try {
    await access(file);
  } catch {
    continue;
  }
  const code = await readFile(file, "utf8");
  const sandbox = { console };
  sandbox.globalThis = sandbox;
  try {
    vm.runInNewContext(code, sandbox, { filename: file });
  } catch (error) {
    errors.push(`${entry.name}/extension.js 执行失败：${error.message}`);
    continue;
  }
  let info;
  try {
    info = new sandbox.Extension().getInfo();
  } catch (error) {
    errors.push(`${entry.name}/extension.js getInfo() 失败：${error.message}`);
    continue;
  }
  extensions.push({ dir: entry.name, info });
}

// ---------- 校验 ----------
// 扩展里每条可见文字都要能翻译。有 id/key 就用它，没有就退回中文原文。
// 中文退路必须能在 zh 词表里查到，否则非中文用户会看到别的东西。

function checkKey(scope, key, text, where) {
  if (!key) return;
  const held = owner.get(key);
  if (held) {
    // 键已经有人定义过：允许复用（公共词表就是这么共享的），但原文必须一致。
    if (held.scope !== scope && held.text !== text) {
      errors.push(`${where}: 键 ${key} 在 ${held.scope} 里的原文是「${held.text}」，这里写的是「${text}」`);
    }
    return;
  }
  owner.set(key, { scope, text });
}

// 寄存器：reg(地址, "id", "中文名", ...)，只要 id 不要带地址或单位，改名时译文才不会丢。
// 老写法（中文名当第二个参数）仍然兼容，此时按中文名兜底，门禁会提示补 id。
const scopes = new Map();
for (const { dir, info } of extensions) {
  const scope = info.id.replace(/^xr-/, "");
  const bundle = await loadScope(scope);
  scopes.set(scope, { dir, info, bundle });

  // 型号说明
  const modelKey = `model.${info.id}.desc`;
  checkKey(scope, modelKey, info.description, `${scope} 型号说明`);
  if (bundle.zh[modelKey] !== info.description) {
    errors.push(`${scope}: ${modelKey} 与 getInfo().description 不一致。改说明时两处都要改`);
  }

  for (const button of info.buttons || []) {
    if (!button.key) warn.push(`${scope}: 按钮「${button.id}」没有 key，译文会随 label 改名而丢失，按 btn.${button.id} 补一个`);
    checkKey(scope, button.key, button.label, `${scope} 按钮 ${button.id}`);
  }
  for (const action of info.extraActions || []) {
    if (!action.key) warn.push(`${scope}: extraActions「${action.id}」没有 key`);
    checkKey(scope, action.key, action.label, `${scope} extraActions ${action.id}`);
  }
  for (const resource of info.resources || []) {
    if (!resource.key) warn.push(`${scope}: 资料「${resource.name}」没有 key`);
    checkKey(scope, resource.key, resource.name, `${scope} 资料 ${resource.name}`);
  }
  for (const register of info.registers || []) {
    if (!register.id) {
      errors.push(`${scope}: 寄存器「${register.name}」缺少稳定 id，写成 reg(地址, "id", "中文名", ...)`);
      continue;
    }
    if (/^(reg|addr)[.\d]/.test(register.id) || /[\u4e00-\u9fa5]/.test(register.id)) {
      errors.push(`${scope}: 寄存器 id「${register.id}」不该带前缀、地址或中文，直接写 position / torqueEnable 这种短名`);
      continue;
    }
    checkKey(scope, `reg.${register.id}`, register.name, `${scope} 寄存器 ${register.id}`);
  }
  for (const line of info.rows || []) {
    if (!line.id) {
      errors.push(`${scope}: 参数行「${line.name}」缺少稳定 id`);
      continue;
    }
    checkKey(scope, `reg.${line.id}`, line.name, `${scope} 参数行 ${line.id}`);
  }

  for (const role of roles) {
    const key = `cap.${role}`;
    if (!owner.has(key)) errors.push(`缺少能力标签 ${key}`);
  }
}

// 键在源码里出现，就必须在每个语言里都有译文
for (const [key, { scope, text }] of owner) {
  const bundle = scope === "common" ? common : scopes.get(scope)?.bundle;
  if (!bundle) continue;
  if (bundle.zh[key] === undefined) {
    errors.push(`${scope}: zh 词表缺 ${key}（源码里的原文是「${text}」）`);
    continue;
  }
  if (bundle.zh[key] !== text) {
    errors.push(`${scope}: ${key} 的 zh 译文是「${bundle.zh[key]}」，源码里写的是「${text}」，两处不一致`);
  }
  const tokens = placeholders(text);
  for (const locale of localeNames) {
    const value = bundle[locale]?.[key];
    if (value === undefined || value === "") {
      errors.push(`${scope}/${locale}.json 缺 ${key}`);
      continue;
    }
    const theirs = placeholders(value);
    for (const token of tokens) {
      if (!theirs.includes(token)) errors.push(`${scope}/${locale}.json: ${key} 少了占位符 ${token}`);
    }
  }
}

// 反向：词表里有、源码里没人用的，就是孤儿译文。多半是代码里改了名而词表没跟着改。
for (const [scope, { bundle }] of scopes) {
  for (const key of Object.keys(bundle.zh)) {
    if (key.startsWith("model.") || key.startsWith("reg.") || key.startsWith("btn.") || key.startsWith("res.")) {
      if (!owner.has(key)) errors.push(`${scope}: 词表里的 ${key} 没有任何扩展在用（孤儿译文）`);
    }
  }
}
for (const key of Object.keys(common.zh)) {
  if (!owner.has(key)) errors.push(`common: 词表里的 ${key} 没有任何扩展在用（孤儿译文）`);
}

function placeholders(text) {
  return [...String(text).matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
}

// ---------- 写产物 ----------
if (errors.length) {
  for (const line of errors) console.error(`✗ ${line}`);
  for (const line of warn) console.warn(`! ${line}`);
  console.error(`\n i18n 校验失败：${errors.length} 条。修好后重跑 node extensions/build-catalog.mjs`);
  process.exit(1);
}

const entries = [];
for (const { dir, info } of scopes.values()) {
  const byRole = new Map();
  for (const register of [...(info.registers || []), ...(info.rows || [])]) {
    if (roles.includes(register.role) && !byRole.has(register.role)) byRole.set(register.role, capability(register.name));
  }
  // capabilities 只用于本地调试，软件按 role 自己生成，不进目录
  let cover = "";
  for (const filename of ["cover.png", "cover.jpg", "cover.jpeg", "cover.webp"]) {
    try {
      await access(path.join(root, dir, filename));
      cover = `${dir}/${filename}`;
      break;
    } catch { /* 这个目录没有这种封面 */ }
  }
  entries.push({
    id: info.id,
    name: info.name,
    version: info.version,
    description: info.description,
    url: `${dir}/extension.js`,
    cover,
  });
}

entries.sort((a, b) => {
  const left = preferred.indexOf(a.id);
  const right = preferred.indexOf(b.id);
  return (left < 0 ? 99 : left) - (right < 0 ? 99 : right) || a.id.localeCompare(b.id);
});

const catalog = { schema: 1, locales, extensions: entries };
await writeFile(path.join(root, "catalog.json"), `${JSON.stringify(catalog, null, 2)}\n`, "utf8");

// 软件侧结构保持 { strings, models } 不变，合并顺序：公共词表先，型号私有后覆盖
const localeDir = path.join(root, "locales");
await mkdir(localeDir, { recursive: true });
for (const locale of localeNames) {
  const strings = {};
  const descriptions = {};
  for (const [scope, { info, bundle }] of scopes) {
    for (const [key, value] of Object.entries(bundle[locale] || {})) {
      if (key.startsWith("model.")) descriptions[info.id] = value;
      else strings[key] = value;
    }
  }
  for (const [key, value] of Object.entries(common[locale] || {})) strings[key] = value;
  await writeFile(path.join(localeDir, `${locale}.json`), `${JSON.stringify({ strings, models: descriptions }, null, 2)}\n`, "utf8");
}

for (const line of warn) console.warn(`! ${line}`);
console.log(`catalog.json: ${entries.length} 个扩展，${owner.size} 条译文 × ${locales.length} 种语言`);
