import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "zh-CN",
  // GitHub Pages 项目站在 /servo_sdk/ 下，资源必须带这个前缀。
  base: "/servo_sdk/",
  title: "小R 舵机扩展",
  description: "官方舵机驱动的扩展写法和各型号协议。",
  themeConfig: {
    siteTitle: "小R 舵机扩展",
    outline: { level: [2, 3], label: "本页目录" },
    docFooter: { prev: "上一页", next: "下一页" },
    darkModeSwitchLabel: "外观",
    sidebarMenuLabel: "目录",
    returnToTopLabel: "回到顶部",
    socialLinks: [],
    search: {
      provider: "local",
      options: {
        translations: {
          button: { buttonText: "搜索文档", buttonAriaLabel: "搜索文档" },
          modal: {
            noResultsText: "没有找到结果",
            resetButtonTitle: "清空关键词",
            footer: { selectText: "选择", navigateText: "切换", closeText: "关闭" },
          },
        },
      },
    },
    nav: [
      { text: "扩展说明", link: "/extension" },
      { text: "型号协议", link: "/protocols/" },
      { text: "订阅目录", link: "https://ceoifung.github.io/servo_sdk/extensions/catalog.json" },
    ],
    sidebar: [
      {
        text: "扩展",
        items: [
          { text: "首页", link: "/" },
          { text: "扩展开发说明", link: "/extension" },
        ],
      },
      {
        text: "型号协议",
        items: [
          { text: "协议目录", link: "/protocols/" },
          {
            text: "德晟 DS v5.4.1",
            collapsed: false,
            items: [
              { text: "XR-S270", link: "/protocols/xr-s270" },
              { text: "XR-S270E", link: "/protocols/xr-s270e" },
            ],
          },
          {
            text: "Robotis 协议 1.0",
            collapsed: false,
            items: [
              { text: "XR-3230", link: "/protocols/xr-3230" },
              { text: "XR-D029", link: "/protocols/xr-d029" },
              { text: "XR-SY15A", link: "/protocols/xr-sy15a" },
            ],
          },
          {
            text: "Robotis 协议 2.0",
            collapsed: false,
            items: [{ text: "XR-S270G", link: "/protocols/xr-s270g" }],
          },
          {
            text: "高德诚 V2.4",
            collapsed: false,
            items: [
              { text: "XR-S270GAB", link: "/protocols/xr-s270gab" },
              { text: "XR-GDCM", link: "/protocols/xr-gdcm" },
            ],
          },
        ],
      },
    ],
  },
});
