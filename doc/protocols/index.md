# 舵机协议

每个型号一份。帧格式、字节序和这台舵机在软件里的读写方式都写在对应页面上。推送到 main 后，由本仓库的 GitHub Pages 发布。

| 型号 | 协议 | 字节序 |
| --- | --- | --- |
| [XR-S270](xr-s270.md) | 德晟 DS v5.4.1 | 小端 |
| [XR-S270E](xr-s270e.md) | 德晟 DS v5.4.1 | 小端 |
| [XR-3230](xr-3230.md) | Robotis 协议 1.0 | 小端 |
| [XR-D029](xr-d029.md) | Robotis 协议 1.0 | 大端 |
| [XR-SY15A](xr-sy15a.md) | Robotis 协议 1.0 | 大端 |
| [XR-S270G](xr-s270g.md) | Robotis 协议 2.0 | 小端 |
| [XR-S270GAB](xr-s270gab.md) | 高德诚 V2.4 | 小端 |
| [XR-GDCM](xr-gdcm.md) | 高德诚 V2.4 | 小端 |

串口都是 8 数据位、1 停止位、无校验。字段含义以各协议原文为准，帧头和字节序以该型号扩展里的 `protocol` 为准。
