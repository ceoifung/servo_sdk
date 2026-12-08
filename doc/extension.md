# 舵机扩展开发说明

一个型号是一个目录，里面有 `spec.js` 和封面。型号差异写在 `spec.js`：名称、波特率、广播号、按钮、参数行和读写规则。组帧分两份共用代码，`extensions/codecs/memory.js` 给内存表舵机，`extensions/codecs/command.js` 给按命令号组帧、`family` 为 `rc` 的型号。`node extensions/build-catalog.mjs` 会把 `spec.js` 和对应的组帧拼成 `extension.js`。这个文件不进 git。软件没有模块导入，所以发布和本地测试加载的仍是生成出来的这一个文件，不要手改它。

`apiVersion` 缺省是 1：软件只调用 `getInfo()`，自己组帧。`apiVersion: 2` 时，扩展自己实现 `encode`、`decode` 和 `plan`，校验、字节序和一条命令里的多个数都由扩展解释。参数页如果声明了 `rows`，就按这些行显示，数值来自 `plan("readParameters")` 最后一帧 `decode` 返回的 `{ rows: [{ id, value }] }`，文本用 `text`。写入走 `plan("writeParameter")`，参数是 `{ id, row, value }`。没有 `rows` 的型号仍按寄存器地址读写。

扩展不负责串口循环，也不要在声明里写界面或翻译表。中文是显示文字的原文，译文放在 `extensions/i18n/`，详见下面的「译文」。`extensions/catalog.json`、`extensions/locales/` 和各目录的 `extension.js` 由 `node extensions/build-catalog.mjs` 生成，不提交，不要手改。

## 软件会自动做的事

这些行为不是扩展函数里一步步发出来的。扩展用字段声明「要不要做、写到哪里、写成什么」，软件看到字段后按固定顺序执行。

| 用户在界面上做什么 | 扩展里靠什么声明 | 软件实际做什么 |
| --- | --- | --- |
| 打开参数页 | 提供 `operations.unlockEprom` | 先发解锁，再读参数。没有这个字段就不解锁。 |
| 离开参数页 | 提供 `operations.lockEprom` | 离开时发上锁。 |
| 在参数页写入一个寄存器 | 寄存器 `access` 为 `rw` | 只写这个地址。不会再次解锁，也不会自动补保存。能写进 EEPROM，是因为进入页面时已经解锁。 |
| 修改 ID | `operations.setId` | 按下面的改 ID 顺序发送。 |
| 修改波特率 | `operations.setBaud` | 按下面的改波特率顺序发送。 |
| 点一个额外按钮 | `extraActions` 里同名的 `writes` | 按数组顺序把这些写指令发出去。 |

参数页在广播状态下不会解锁。解锁和上锁都发给当前选中的那只舵机。

## 目录和版本

目录名可以和 `getInfo().id` 不同。发布后的脚本地址用目录名，例如 `extensions/xr-gdc/extension.js` 的 `id` 是 `xr-s270g`。

`version` 是字符串。订阅检查只比较这个字符串是否和本地不同，不比较脚本内容，也不要求新号必须更大。行为、寄存器或资料有变化时要改版本号，否则用户点检查更新看不到这个型号。

`defaultBaud` 是电脑打开串口时用的波特率，不是寄存器里的编码值。它应当和该型号出厂时的通信波特率一致。

## getInfo()

```js
globalThis.Extension = class Extension {
  getInfo() {
    return {
      id: "xr-example",
      name: "XR-Example",
      description: "用中文写这个型号能做什么。",
      version: "1.0.0",
      cover: "cover.png",
      baudrates: [115200, 500000, 1000000],
      defaultBaud: 115200,
      scan: { from: 0, to: 253 },
      broadcastId: 254,
      protocol: { family: "v1", txHeader: [255, 255], rxHeader: [255, 255], endian: "little" },
      motion: { min: 0, max: 4095, center: 2048, speed: 1000, accel: 50 },
      operations: {},
      buttons: [],
      resources: [],
      registers: []
    };
  }
};
```

`baudrates` 是连接和修改波特率时的下拉列表。`scan` 是扫描 ID 的闭区间。`broadcastId` 是广播地址，保存或恢复出厂要把目标写成 `"broadcast"` 时会用它。

`motion` 决定位置滑块的最小、最大和中位。`speed`、`accel` 是滑块旁边输入框的初值。运动指令里的 `time` 字段也使用这个加速度输入框，界面文字会显示成「时间」。

`resources` 出现在型号的「资料」页。`name` 用中文，并给一个 `key`（公共资料用 `res.userGuide` 这类固定键，本型号独有的自己起）。压缩包链接显示为下载，其他链接显示为打开。

```js
resources: [
  { name: "通信协议", url: "https://example.com/protocol.pdf" }
]
```

## 协议族

`protocol.family` 决定帧格式。

| family | 含义 | 还要提供 |
| --- | --- | --- |
| `v1` | 内存表帧。长度和校验由软件计算。 | `txHeader`、`rxHeader` 各两个字节，`endian` 为 `little` 或 `big`。 |
| `v2` | 协议 2。地址是两字节，数据按小端，软件计算 CRC。 | `endian`。XR-S270G 使用这一族。 |
| `rc` | 瑞晟帧，帧头 `0xAB`。这里的地址就是命令字，数据原样跟在后面。 | `endian`。XR-S270GAB 使用这一族。 |
| `custom` | 软件不组帧。扩展需要自己实现读写。 | 一般不用于现有型号。 |

多字节整数按 `endian` 拆开。寄存器还可以用 `scale` 把显示值换算成原始整数，例如电压显示值除以 `0.1` 后写入。`signed: true` 按有符号整数处理。`signBit` 用于最高位是符号、其余位是绝对值的读数。

## 寄存器

```js
reg(56, "position", "当前位置", "SRAM", "r", 2, { role: "position", chart: true })
//   ↑地址  ↑id       ↑中文名
```

| 字段 | 作用 |
| --- | --- |
| 地址 | 读写的起始地址。参数页按这个地址读、写。 |
| 名称 | 界面上显示的中文名。前面那个短名是翻译键，改中文不用改它。 |
| 区域 | 目前只作为说明，例如 `EPROM` 或 `SRAM`。软件不会因为区域是 EPROM 就自动解锁。 |
| 读写 | `r` 只读，`rw` 可在参数页写入。 |
| 长度 | 字节数，1 到 8。 |
| `signed` | 有符号。 |
| `scale` | 显示值 = 原始整数 × scale。缺省是 1。 |
| `unit` | 显示在名称后面，例如 `V`。 |
| `role` | `position`、`speed`、`torque`、`voltage`、`temperature`、`current` 之一。首页能力标签按角色生成，监控也按角色取值。 |
| `chart` | 为 true 时进入实时曲线。 |
| `chartDefault` | 缺省 true。设为 false 时曲线里默认不勾选。 |
| `gauge` | `{ min, max }`，给电压、温度这一类读数一个仪表范围。 |

有 `operations.setCenter` 时，首页能力标签会多一个「中值」。这只说明型号提供设置中值，不表示中值已经生效。

## 写指令

`torqueOn`、`torqueOff`、`setCenter`、`unlockEprom`、`lockEprom`、`factoryReset`，以及 `follow` 和 `extraActions.writes`，都是同一类写指令：

```js
{ address: 55, data: [0], id: "broadcast", follow: [] }
```

| 字段 | 作用 |
| --- | --- |
| `address` | 写入地址。`rc` 协议里它是命令字。 |
| `data` | 原样发送的字节。 |
| `from` | 设为 `"position"` 时，不使用 `data`，而把当前滑块位置按 `size` 和 `signed` 组成字节。 |
| `id` | 省略或 `"same"` 发给当前舵机。`"new"` 发给刚刚写入的新 ID。`"broadcast"` 发给 `broadcastId`。也可以写十进制 ID，例如 `"253"`。 |
| `follow` | 这条写完后继续发送的写指令。 |

广播地址不要求应答。发给具体 ID 时，软件会等应答；超时仍视为这一步完成，避免没有回包的舵机把整段操作中断。

## 运动

`operations.move.fields` 按顺序拼成一条写到 `address` 的数据。

| field | 取界面上的哪个值 |
| --- | --- |
| `position` | 位置滑块 |
| `speed` | 速度 |
| `accel` | 加速度 |
| `time` | 同一个加速度输入框，标签显示为「时间」 |
| `const` | 不取界面值，把数组里的字节原样插入 |

```js
move: {
  address: 42,
  fields: [
    { field: "position", size: 2 },
    { const: [0, 0] },
    { field: "speed", size: 2 }
  ]
}
```

## 修改 ID

`operations.setId`：

```js
setId: { address: 5, size: 1, unlock: true, relock: "new", follow: [] }
```

软件按这个顺序发送：

1. `unlock` 为 true 时，先发 `unlockEprom`。
2. 把新 ID 写到 `address`，长度是 `size`。
3. 按顺序发 `follow`。这时如果某条 `follow` 的 `id` 是 `"new"`，就发给新 ID，否则发给原来的 ID。
4. `relock` 为 `"new"` 时，用新 ID 发 `lockEprom`。为 `"same"` 时，用原来的 ID 上锁。

XR-3230、XR-D029 使用 `unlock: true` 和 `relock: "new"`。改完 ID 后，上锁必须发给新 ID，否则锁指令还在找旧地址。

## 修改波特率

`operations.setBaud`：

```js
setBaud: {
  address: 6,
  size: 1,
  encode: "index",
  indexBase: 0,
  unlock: true,
  apply: "switch",
  follow: []
}
```

`encode` 把界面上的波特率变成寄存器里的数：

| encode | 写入的数 |
| --- | --- |
| `raw` | 波特率本身 |
| `div100` | 波特率除以 100。115200 写成 1152。 |
| `index` | 该波特率在 `baudrates` 里的序号，再加 `indexBase`。 |
| `map` | 查 `map`。键是波特率字符串，值是要写入的数。 |

软件按这个顺序发送：

1. `unlock` 为 true 时先解锁。
2. 把编码后的波特率写到 `address`。
3. `apply` 为 `"switch"` 时，立刻把电脑串口改成新波特率。
4. 发送 `follow`。如果上一步已经切换串口，这些后续指令走新波特率。
5. 这次操作解锁过，就再发 `lockEprom`。上锁也走切换后的波特率。
6. 提示结果。

`apply` 的意义：

| 值 | 软件做什么 | 用户还要做什么 |
| --- | --- | --- |
| `switch` | 舵机立即改波特率，软件把串口一起改掉。 | 不用断电。 |
| `reboot` | 只把数值写进舵机，串口保持原波特率。控制页显示「修改波特率后需要重新上电」，完成后提示「波特率已写入，重新上电后生效」。 | 给舵机重新上电，再用新波特率连接。 |
| 省略 | 只写入，不改串口，也不提示上电。 | 按该型号手册确认什么时候生效。 |

重新上电不能由软件完成。`reboot` 只负责提示，不会切断舵机电源。

## 解开 EEPROM 和保存

这是两件不同的事。

解开 EEPROM 只存在于声明了 `unlockEprom` 和 `lockEprom` 的型号。现在是 XR-3230 和 XR-D029：

| 型号 | 解锁 | 上锁 |
| --- | --- | --- |
| XR-3230 | 地址 55 写 0 | 地址 55 写 1 |
| XR-D029 | 地址 48 写 0 | 地址 48 写 1 |

进入参数页解锁，离开参数页上锁。改 ID、改波特率时由 `unlock` 和 `relock` 包住那一次写入。软件没有单独的「解开 EEPROM」按钮。

保存是另一条写指令，放在 `follow` 里。协议 2 的 Python 驱动把保存实现为：向这只舵机的地址 `0x2E` 写入 `0xF4F3F2F1`。小端字节就是 `F1 F2 F3 F4`，也就是 `[241, 242, 243, 244]`。改 ID 后用新 ID 保存，改波特率后用原来的 ID 保存。

XR-S270G 按这个约定声明：

```js
const save = { address: 46, data: [241, 242, 243, 244] };
setId: { address: 16, size: 2, follow: [{ ...save, id: "new" }] }
setBaud: { address: 17, size: 2, encode: "div100", apply: "reboot", follow: [save] }
```

XR-S270GAB 也带了同样四个字节，但 `id` 写成了 `"broadcast"`，而且协议族是 `rc`。它和协议 2 那条发给具体舵机的保存不是同一帧。参数页修改寄存器后，软件不会自动追加保存；Python 里也没有在每次写表格时保存，保存发生在改 ID、改波特率和关闭写应答之后。

## 按钮

`buttons` 决定控制页上出现哪些按钮。`group` 用 `motion` 或 `config`。需要输入时，`input` 用 `id` 或 `baud`。`id` 要和操作名一致，例如 `setId`、`setBaud`、`factoryReset`。

额外动作的按钮 `id` 写成 `extra:` 加上动作编号。软件找到 `extraActions` 里相同的 `id`，按 `writes` 顺序发送，不走改 ID 或改波特率那套流程。

```js
extraActions: [
  {
    id: "silenceResponse",
    label: "关闭写应答",
    writes: [
      { address: 18, data: [48, 0, 0, 0] },
      { address: 46, data: [241, 242, 243, 244] }
    ]
  }
]
buttons: [
  { id: "extra:silenceResponse", group: "config", label: "关闭写应答" }
]
```

不写 `buttons` 时，软件会按已有操作补一批默认按钮。新型号应当自己列出按钮，避免出现这个型号不该提供的操作。

## 现有型号对照

| 型号 | id | 协议 | EEPROM | 改波特率 | 保存 |
| --- | --- | --- | --- | --- | --- |
| XR-3230 | `xr-3230` | `v1`，小端，帧头 `FF FF` | 地址 55 | `index`，`indexBase` 0，`switch` | 无 |
| XR-D029 | `xr-d029` | `v1`，大端，帧头 `FF FF` | 地址 48 | `index`，`indexBase` 1，`switch` | 无 |
| XR-S270 | `xr-s270` | `v1`，小端，发送 `F9 FF`，接收 `F9 F5` | 无 | `div100`，`reboot` | 无 |
| XR-S270E | `xr-s270e` | 与 XR-S270 相同 | 无 | `div100`，`reboot` | 无。说明里的中值在重新上电后生效，驱动只发送设置中值。 |
| XR-SY15A | `xr-sy15a` | `v1`，大端，发送 `FF FF`，接收 `FF F5` | 无 | `map`，`reboot` | 无 |
| XR-S270G | `xr-s270g` | `v2`，小端 | 无 | `div100`，`reboot`，随后保存 | 地址 46 写 `F1 F2 F3 F4`。改 ID 后发给新 ID。 |
| XR-S270GAB | `xr-s270gab` | `rc`，小端 | 无 | `div100`，不切换、不提示上电，随后保存 | 同样四个字节，但发给广播，帧是瑞晟命令。 |
| XR-GDCM | `xr-gdcm` | 与 XR-S270GAB 相同 | 无 | 与 XR-S270GAB 相同 | 发给 `0xFD`，命令 `0x2E` 写 `F1 F2 F3 F4`。设置中值是命令 `0x13` 写 `A5 A5`，随后保存。 |

## 译文

界面文字写两段：**前面的短名是稳定的翻译键，后面的中文是原文**。

```js
reg(56, "position", "当前位置", "SRAM", "r", 2, { role: "position", chart: true })
//       ↑ id         ↑ 中文原文，也就是 zh 的取值
{ id: "move", group: "motion", label: "转到", key: "btn.move" }
//                                          ↑ 可复用键
```

译文的键分四种，前缀决定去哪个文件找：

| 前缀 | 用在哪 | 例子 |
| --- | --- | --- |
| `reg.` | 寄存器 | `reg.position`、`reg.torqueEnable` |
| `btn.` | 按钮、`extraActions` | `btn.move`、`btn.factoryReset` |
| `res.` | 资料 | `res.userGuide`、`res.protocol` |
| `model.` | 型号说明 | `model.xr-3230.desc` |
| `cap.` | 首页能力标签 | `cap.position`、`cap.center`，由软件按 `role` 生成 |

### 怎么起 id

id 只描述“这是什么”，**不要带地址、单位、型号**。地址和单位会变，id 变了译文就断。

| 好 | 差 | 原因 |
| --- | --- | --- |
| `position` | `addr56` | 地址一改就断 |
| `temperature` | `temperatureCelsius` | 单位交给 `unit` 字段显示 |
| `minAngleLimit` | `minAngleLimit01deg` | 同上 |

### 译文放哪

```text
extensions/i18n/common/{zh,en,es,ru,ja}.json   跨型号共用的按钮、资料、能力标签
extensions/i18n/<型号>/{zh,en,es,ru,ja}.json   型号说明、本型号独有的寄存器
```

`<型号>` 是 `getInfo().id` 去掉 `xr-` 前缀。中文原文和 `spec.js` 里写的必须一字不差，脚本会核对。

改一句中文的写法时，两处一起改：`spec.js` 里的原文，和 `i18n/*/zh.json` 里的值。**只改中文不会丢译文**，因为键没变。

### 生成

```text
node extensions/build-catalog.mjs
```

产物是 `catalog.json` 和 `locales/<locale>.json`，不要手改。

下面任何一条不满足，脚本会列出问题并以退出码 1 结束：

- 寄存器没写 id，或 id 里带地址、单位、中文
- 某个 `key` / `id` 在公开词表里查不到对应的键
- 任一语言缺译文
- 某条译文的占位符（`{name}`）和原文对不上
- **孤儿译文**：词表里有、但没有任何扩展在用。多半是代码里改了 id 而词表没跟着改
- 同一个 id 在两个型号里对应不同的中文（措辞必须统一）
- `i18n/<型号>/zh.json` 里的原文和 `spec.js` 里写的不一致

这些检查跑在生成目录之前，所以提交一个对不上的改动，CI 会直接失败，不会让译文在用户那里静默失效。


## 提交

1. Fork 本仓库，复制一个协议相同的型号目录。
2. 改 `spec.js`。`protocol.family` 为 `rc` 时用 `command.js`，其余用内存表组帧。封面放在同一目录，文件名用 `cover.png`、`cover.jpg`、`cover.jpeg` 或 `cover.webp`。
3. 补译文，运行上面的目录脚本。
4. 发起 Pull Request。合并后，GitHub Pages 会发布新的订阅目录。

协议 PDF 和其他二进制资料放在 `docs/`。给开发者看的说明放在 `doc/`，推送到 main 后由 VitePress 发布成文档站。
