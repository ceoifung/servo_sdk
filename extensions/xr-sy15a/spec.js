// 型号声明。组帧在 codecs/memory.js。发布用的 extension.js 由目录脚本拼出，不要手改。
const SPEC = {
  "id": "xr-sy15a",
  "name": "XR-SY15A",
  "description": "SY15A总线舵机，主要用于人形机器人设备。可改 ID、波特率和扭矩，参数表可读写，监控含电流。",
  "version": "2.0.0",
  "cover": "cover.png",
  "baudrates": [
    9600,
    38400,
    57600,
    76800,
    115200,
    128000,
    250000,
    500000,
    1000000
  ],
  "defaultBaud": 115200,
  "scan": {
    "from": 0,
    "to": 253
  },
  "broadcastId": 254,
  "protocol": {
    "family": "v1",
    "txHeader": [
      255,
      255
    ],
    "rxHeader": [
      255,
      245
    ],
    "endian": "big"
  },
  "motion": {
    "min": 0,
    "max": 4096,
    "center": 2048
  },
  "operations": {
    "move": {
      "address": 42,
      "fields": [
        {
          "field": "position",
          "size": 2
        }
      ]
    },
    "torqueOn": {
      "address": 40,
      "data": [
        1
      ]
    },
    "torqueOff": {
      "address": 40,
      "data": [
        0
      ]
    },
    "setId": {
      "address": 5,
      "size": 1
    },
    "setBaud": {
      "address": 30,
      "size": 1,
      "encode": "map",
      "map": {
        "9600": 1,
        "38400": 2,
        "57600": 3,
        "76800": 4,
        "115200": 5,
        "128000": 6,
        "250000": 7,
        "500000": 8,
        "1000000": 9
      },
      "apply": "reboot"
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
    }
  ],
  "extraActions": [],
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
      "id": "stallProtectionTime",
      "name": "堵转保护时间",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "minAngleLimit",
      "name": "最小角度限制",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "maxAngleLimit",
      "name": "最大角度限制",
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
      "id": "minVoltage",
      "name": "最低输入电压",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "maxVoltage",
      "name": "最高输入电压",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "maxTorque",
      "name": "最大扭矩",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "unloadCondition",
      "name": "卸载条件",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "centerAdjust",
      "name": "中位调整",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "baud",
      "name": "波特率",
      "access": "rw",
      "unit": "",
      "role": "baud"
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
      "id": "runTime",
      "name": "运行时间",
      "access": "rw",
      "unit": ""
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
        "max": 5
      }
    },
    {
      "id": "lock",
      "name": "锁标志",
      "access": "r",
      "unit": ""
    },
    {
      "id": "position",
      "name": "当前位置",
      "access": "r",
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
      "address": 5,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "id",
      "chart": false,
      "gauge": false
    },
    {
      "id": "stallProtectionTime",
      "address": 6,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "minAngleLimit",
      "address": 9,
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
      "id": "maxAngleLimit",
      "address": 11,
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
      "id": "temperatureProtectionThreshold",
      "address": 13,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "minVoltage",
      "address": 14,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "maxVoltage",
      "address": 15,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "maxTorque",
      "address": 16,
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
      "id": "unloadCondition",
      "address": 19,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "centerAdjust",
      "address": 20,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "baud",
      "address": 30,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "baud",
      "chart": false,
      "gauge": false
    },
    {
      "id": "torqueEnable",
      "address": 40,
      "size": 1,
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
      "address": 42,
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
      "id": "runTime",
      "address": 44,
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
      "id": "current",
      "address": 46,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "current",
      "chart": true,
      "gauge": true
    },
    {
      "id": "lock",
      "address": 48,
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
      "address": 56,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "position",
      "chart": true,
      "gauge": false
    },
    {
      "id": "speed",
      "address": 58,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "speed",
      "chart": true,
      "gauge": false
    },
    {
      "id": "voltage",
      "address": 62,
      "size": 1,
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
      "address": 63,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "temperature",
      "chart": true,
      "gauge": true
    }
  ]
};
