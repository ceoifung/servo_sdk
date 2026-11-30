# 小R 舵机扩展

调试终端的官方舵机驱动。软件从这里加载型号：

<https://ceoifung.github.io/servo_sdk/extensions/catalog.json>

按 [PolyForm Noncommercial 1.0.0](LICENSE) 授权。可以学习、修改，也可以把新型号提交给官方合并。不能用于商业用途。

## 仓库里改什么

| 路径 | 作用 |
| --- | --- |
| `extensions/<目录>/extension.js` | 型号驱动。说明、按钮和寄存器名使用中文。字段怎么被软件执行，见 [舵机扩展开发说明](doc/extension.md)。 |
| `extensions/<目录>/cover.png` | 封面。也接受 `cover.jpg`、`cover.jpeg`、`cover.webp`。 |
| `extensions/locale-source.mjs` | 英文、西班牙文、俄文、日文。同一句中文只写一次。 |
| `extensions/catalog.json`、`extensions/locales/` | 脚本生成，不要手改。 |

目录名可以和 `getInfo().id` 不同。发布地址使用目录名。

## 提交新型号

1. Fork 本仓库，复制一个相近型号的目录，例如 `extensions/xr-3230`。
2. 修改 `extension.js` 里的 `getInfo()`：`id`、`name`、`description`、`version`、波特率、运动范围、`operations`、`buttons` 和 `registers`。`chart: true` 的寄存器会进入曲线。
3. 换上该型号的封面。
4. 在 `extensions/locale-source.mjs` 为这个 `id` 补上四种语言的型号说明。新的按钮名和寄存器名也加进 `strings`，已有的中文不要重复写。顺序是英文、西班牙文、俄文、日文。
5. 运行 `node extensions/build-catalog.mjs`。它会重写目录和语言文件；有中文显示文字没有译文时会失败。
6. 发起 Pull Request。官方合并后，GitHub Pages 会发布新的订阅目录。
