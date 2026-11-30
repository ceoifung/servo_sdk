# 小R 舵机扩展

这里是调试终端的官方舵机驱动。个人学习、修改和向官方提交新型号都可以。按 [PolyForm Noncommercial 1.0.0](LICENSE) 授权，不能用于商业用途。

## 提交驱动

1. Fork 这个仓库，在 `extensions/` 下新增一个型号目录，放入 `extension.js` 和封面。
2. 把界面文字补进 `extensions/locale-source.mjs`。
3. 运行 `node extensions/build-catalog.mjs`，确认 `extensions/catalog.json` 和 `extensions/locales/` 已更新。
4. 发起 Pull Request。官方审核后合并，订阅目录会随 GitHub Pages 更新。
