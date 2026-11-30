// Rebuild extensions/catalog.json from each extension.js.
// Display text stays in getInfo(); translations live in locales/*.json.
import { access, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { models, strings } from "./locale-source.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
const roles = ["position", "speed", "torque", "voltage", "temperature", "current"];
const preferred = ["xr-3230", "xr-d029", "xr-s270", "xr-s270e", "xr-sy15a", "xr-s270g", "xr-s270gab"];

function capability(name) {
  return name.replace(/^当前/, "").replace(/\s*[（(][^()（）]*[)）]\s*$/, "");
}

const entries = [];
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name === "locales") continue;
  const file = path.join(root, entry.name, "extension.js");
  try {
    await access(file);
  } catch {
    continue;
  }
  const code = await readFile(file, "utf8");
  const sandbox = { console };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(code, sandbox, { filename: file });
  const info = new sandbox.Extension().getInfo();
  const byRole = new Map();
  for (const register of info.registers || []) {
    if (roles.includes(register.role) && !byRole.has(register.role)) byRole.set(register.role, capability(register.name));
  }
  const capabilities = roles.map((role) => byRole.get(role)).filter(Boolean);
  if (info.operations?.setCenter) capabilities.push("中值");
  let cover = "";
  for (const filename of ["cover.png", "cover.jpg", "cover.jpeg", "cover.webp"]) {
    try {
      await access(path.join(root, entry.name, filename));
      cover = `${entry.name}/${filename}`;
      break;
    } catch { /* This folder has no cover with that extension. */ }
  }
  entries.push({
    id: info.id,
    name: info.name,
    version: info.version,
    description: info.description,
    url: `${entry.name}/extension.js`,
    cover,
    capabilities,
  });
}

entries.sort((a, b) => {
  const left = preferred.indexOf(a.id);
  const right = preferred.indexOf(b.id);
  return (left < 0 ? 99 : left) - (right < 0 ? 99 : right) || a.id.localeCompare(b.id);
});

const catalog = { schema: 1, locales: ["zh", "en", "es", "ru", "ja"], extensions: entries };
await writeFile(path.join(root, "catalog.json"), `${JSON.stringify(catalog, null, 2)}\n`, "utf8");

const localeDir = path.join(root, "locales");
await mkdir(localeDir, { recursive: true });
const localeNames = ["en", "es", "ru", "ja"];
for (const [index, locale] of localeNames.entries()) {
  const translated = {};
  for (const [source, values] of Object.entries(strings)) translated[source] = values[index];
  const descriptions = {};
  for (const [id, text] of Object.entries(models[locale])) descriptions[id] = { description: text };
  await writeFile(path.join(localeDir, `${locale}.json`), `${JSON.stringify({ strings: translated, models: descriptions }, null, 2)}\n`, "utf8");
}

const seen = new Set();
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!entry.isDirectory() || entry.name === "locales") continue;
  const file = path.join(root, entry.name, "extension.js");
  try { await access(file); } catch { continue; }
  const code = await readFile(file, "utf8");
  const sandbox = { console };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(code, sandbox, { filename: file });
  const info = new sandbox.Extension().getInfo();
  for (const text of [
    ...(info.buttons || []).map((item) => item.label),
    ...(info.resources || []).map((item) => item.name),
    ...(info.registers || []).map((item) => item.name),
    ...(info.extraActions || []).map((item) => item.label),
    ...capabilitiesOf(info),
  ]) seen.add(text);
}
function capabilitiesOf(info) {
  const byRole = new Map();
  for (const register of info.registers || []) {
    if (roles.includes(register.role) && !byRole.has(register.role)) byRole.set(register.role, capability(register.name));
  }
  const list = roles.map((role) => byRole.get(role)).filter(Boolean);
  if (info.operations?.setCenter) list.push("中值");
  return list;
}
const missing = [];
for (const text of seen) {
  if (/[\u4e00-\u9fff]/.test(text) && !strings[text]) missing.push(text);
}
for (const item of entries) {
  for (const locale of localeNames) {
    if (!models[locale]?.[item.id]) missing.push(`${locale} model ${item.id}`);
  }
}
if (missing.length) {
  console.warn(missing.join("\n"));
  process.exitCode = 1;
}
console.log(`catalog.json: ${entries.length} extensions`);
