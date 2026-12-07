// 型号声明。组帧在 codecs/memory.js。发布用的 extension.js 由目录脚本拼出，不要手改。
const SPEC = {
  "id": "xr-s270g",
  "name": "XR-S270G",
  "description": "S270G舵机(已停产)。可改 ID、波特率、扭矩和中值，修改后会保存参数。监控含电流。",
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
    500000
  ],
  "defaultBaud": 500000,
  "scan": {
    "from": 0,
    "to": 253
  },
  "broadcastId": 254,
  "protocol": {
    "family": "v2",
    "endian": "little"
  },
  "motion": {
    "min": -1350,
    "max": 1350,
    "center": 0
  },
  "operations": {
    "move": {
      "address": 65,
      "fields": [
        {
          "field": "position",
          "size": 4,
          "signed": true
        }
      ]
    },
    "torqueOn": {
      "address": 64,
      "data": [
        3
      ]
    },
    "torqueOff": {
      "address": 64,
      "data": [
        0
      ]
    },
    "setCenter": {
      "address": 22,
      "data": [
        165,
        165
      ]
    },
    "setId": {
      "address": 16,
      "size": 2,
      "follow": [
        {
          "address": 46,
          "data": [
            241,
            242,
            243,
            244
          ],
          "id": "new"
        }
      ]
    },
    "setBaud": {
      "address": 17,
      "size": 2,
      "encode": "div100",
      "apply": "reboot",
      "follow": [
        {
          "address": 46,
          "data": [
            241,
            242,
            243,
            244
          ]
        }
      ]
    },
    "factoryReset": {
      "address": 47,
      "data": [
        241,
        242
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
    },
    {
      "id": "extra:silenceResponse",
      "group": "config",
      "label": "关闭写应答",
      "key": "btn.silenceResponse"
    }
  ],
  "extraActions": [
    {
      "id": "silenceResponse",
      "label": "关闭写应答",
      "key": "btn.silenceResponse",
      "writes": [
        {
          "address": 18,
          "data": [
            48,
            0,
            0,
            0
          ]
        },
        {
          "address": 46,
          "data": [
            241,
            242,
            243,
            244
          ]
        }
      ]
    }
  ],
  "resources": [],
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
      "id": "angleLimit",
      "name": "角度限制",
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
      "id": "maxSpeed",
      "name": "最大转动速度",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "maxOperatingCurrent",
      "name": "最大工作电流",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "maxPwmOutput",
      "name": "最大PWM输出",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "controlResolution",
      "name": "控制精度(0.1°)",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "stallProtectionWindow",
      "name": "堵转保护检测时间(0.1s)",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "voltageProtectionThreshold",
      "name": "电压保护阈值",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "currentProtectionThreshold",
      "name": "电流保护阈值(0.1A)",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "temperatureProtectionThreshold",
      "name": "温度保护阈值",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "torqueEnable",
      "name": "扭矩开关",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "targetPosition",
      "name": "目标位置",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "status",
      "name": "当前状态",
      "access": "r",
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
    }
  ],
  "fields": [
    {
      "id": "id",
      "address": 16,
      "size": 2,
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
      "address": 17,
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
      "id": "angleLimit",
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
      "id": "replyDelay",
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
      "id": "maxSpeed",
      "address": 22,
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
      "id": "maxOperatingCurrent",
      "address": 23,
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
      "id": "maxPwmOutput",
      "address": 24,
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
      "id": "controlResolution",
      "address": 25,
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
      "id": "stallProtectionWindow",
      "address": 48,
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
      "id": "voltageProtectionThreshold",
      "address": 49,
      "size": 4,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "currentProtectionThreshold",
      "address": 50,
      "size": 4,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "temperatureProtectionThreshold",
      "address": 51,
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
      "address": 64,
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
      "id": "targetPosition",
      "address": 65,
      "size": 4,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "status",
      "address": 80,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "position",
      "address": 81,
      "size": 2,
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
      "address": 82,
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
      "address": 83,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 0.1,
      "access": "r",
      "role": "current",
      "chart": true,
      "gauge": true
    },
    {
      "id": "voltage",
      "address": 84,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 0.1,
      "access": "r",
      "role": "voltage",
      "chart": true,
      "gauge": true
    },
    {
      "id": "temperature",
      "address": 85,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 0.1,
      "access": "r",
      "role": "temperature",
      "chart": true,
      "gauge": true
    }
  ]
};
