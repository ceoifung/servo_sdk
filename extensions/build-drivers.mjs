// 把每个型号的 spec.js 和共用组帧拼成软件实际加载的 extension.js。
// 软件和 Pages 仍然只认这一个文件，因为运行环境没有模块导入。
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)));

export async function assembleDrivers() {
  const codecs = {
    memory: await readFile(path.join(root, "codecs", "memory.js"), "utf8"),
    ruicheng: await readFile(path.join(root, "codecs", "ruicheng.js"), "utf8")
  };
  const written = [];
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (!entry.isDirectory() || ["i18n", "locales", "codecs"].includes(entry.name)) continue;
    const specPath = path.join(root, entry.name, "spec.js");
    let spec;
    try {
      spec = await readFile(specPath, "utf8");
    } catch {
      continue;
    }
    const family = spec.match(/family"?\s*:\s*"([^"]+)"/);
    if (!family) throw new Error(`${entry.name}/spec.js 没有 protocol.family`);
    const codecName = family[1] === "rc" ? "ruicheng" : "memory";
    const codec = codecs[codecName];
    if (!codec) throw new Error(`${entry.name} 的协议族 ${family[1]} 没有共用组帧`);
    const banner = `// 由 spec.js 与 codecs/${codecName}.js 生成。改型号请编辑 spec.js，然后运行 node extensions/build-catalog.mjs。\n`;
    await writeFile(path.join(root, entry.name, "extension.js"), `${banner}${spec.trimEnd()}\n\n${codec.trimStart()}`, "utf8");
    written.push(`${entry.name} → ${codecName}`);
  }
  return written;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const written = await assembleDrivers();
  console.log(written.join("\n"));
}
