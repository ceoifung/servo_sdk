# 小R 舵机扩展

调试终端的官方舵机驱动。软件从这里加载型号：

<https://ceoifung.github.io/servo_sdk/extensions/catalog.json>

按 [PolyForm Noncommercial 1.0.0](LICENSE) 授权。可以学习、修改，也可以把新型号提交给官方合并。不能用于商业用途。

## 仓库里改什么

| 路径 | 作用 |
| --- | --- |
| `extensions/<目录>/spec.js` | 这个型号的声明：名称、波特率、广播号、按钮、参数行。组帧不写在这里。 |
| `extensions/codecs/` | 共用组帧。`memory.js` 是内存表，`command.js` 是按命令号组帧的型号。 |
| `extensions/<目录>/extension.js` | 由 `spec.js` 和对应组帧拼成，软件加载这个文件。不提交到 git，发布和本地测试时生成。字段怎么被执行，见 [舵机扩展开发说明](doc/extension.md)。 |
| `extensions/<目录>/cover.png` | 封面。也接受 `cover.jpg`、`cover.jpeg`、`cover.webp`。 |
| `extensions/i18n/common/*.json` | 跨型号共用的按钮、资料、能力标签译文。 |
| `extensions/i18n/<型号>/*.json` | 这个型号的说明和独有寄存器的译文。`<型号>` 是 `id` 去掉 `xr-`。 |
| `extensions/catalog.json`、`extensions/locales/` | 脚本生成，不要手改。 |
| `doc/` | 文档站。扩展说明和型号协议都在这里，推送到 main 后用 VitePress 发布。 |

目录名可以和 `getInfo().id` 不同。发布地址使用目录名。

## 用 AI 生成新型号

安装 [servo-dev-skill](https://github.com/ceoifung/servo-dev-skill)，然后让 AI 生成扩展。克隆该仓库后，Windows 运行 `scripts/install.ps1`，macOS 和 Linux 运行 `scripts/install.sh`。脚本会把技能挂到 Cursor、Claude Code、Codex 等 agent 的技能目录。

在对话里说「帮我加一个舵机型号」。AI 会询问协议、波特率和参数表，生成扩展，并检查脚本能否加载。通过之后再说「帮我提起 Pull Request」。AI 会 fork 本仓库，把 `spec.js` 和词表推到你的分支上，向 `main` 打开 Pull Request。技能自带的 `servo_sdk` 副本只用来读组帧，不要在那份副本里改规格。两种组帧都对不上时，得到的是独立的 `extension.js`，在调试软件里用「导入扩展包」打开，不进 Pull Request。

## 提交新型号

1. Fork 本仓库，复制一个相近型号的目录，例如 `extensions/xr-3230`。
2. 修改 `spec.js`：`id`、`name`、`description`、`version`、波特率、运动范围、`operations`、`buttons` 和 `rows`。`chart: true` 的行会进入曲线。`protocol.family` 为 `rc` 时走 `command.js`，其余走内存表组帧。
3. 换上该型号的封面。
4. 新建 `extensions/i18n/<型号>/` 五个文件（`zh`、`en`、`es`、`ru`、`ja`），放这个型号的说明和独有寄存器。按钮和公共资料复用 `common/` 里的键，不用重写。起键名和改译文的规则见 [译文](doc/extension.md#译文)。
5. 运行 `node extensions/build-catalog.mjs`。它会重写目录和语言文件；缺译文、键对不上、孤儿译文都会让它失败并列出原因。
6. 发起 Pull Request。官方合并后，GitHub Pages 会发布新的订阅目录。

改一句已有的中文不会丢译文：键没变，译文不用动。只有换 `id` 或 `key` 时，才需要在 `i18n/` 里跟着改。
