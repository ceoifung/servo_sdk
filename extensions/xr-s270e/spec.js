// 型号声明。组帧在 codecs/memory.js。发布用的 extension.js 由目录脚本拼出，不要手改。
const SPEC = {
  "id": "xr-s270e",
  "name": "XR-S270E",
  "description": "S270E总线舵机，磁编码舵机，主要用于机器狗系列。可设置中值，改 ID、波特率和扭矩。中值重新上电后生效。",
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
      249,
      255
    ],
    "rxHeader": [
      249,
      245
    ],
    "endian": "little"
  },
  "motion": {
    "min": -1350,
    "max": 1350,
    "center": 0
  },
  "operations": {
    "move": {
      "address": 101,
      "fields": [
        {
          "field": "position",
          "size": 4,
          "signed": true
        }
      ]
    },
    "torqueOn": {
      "address": 100,
      "data": [
        2
      ]
    },
    "torqueOff": {
      "address": 100,
      "data": [
        0
      ]
    },
    "setCenter": {
      "address": 24,
      "data": [
        0
      ]
    },
    "setId": {
      "address": 15,
      "size": 1
    },
    "setBaud": {
      "address": 16,
      "size": 2,
      "encode": "div100",
      "apply": "reboot"
    },
    "factoryReset": {
      "address": 3,
      "data": [
        2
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
    }
  ],
  "extraActions": [],
  "resources": [
    {
      "name": "通信协议",
      "key": "res.protocol",
      "url": "https://ceoifung.github.io/servo_sdk/docs/%E5%B0%8FR%E7%A7%91%E6%8A%80XR%20S270%E4%B8%B2%E5%8F%A3%E6%80%BB%E7%BA%BF%E8%88%B5%E6%9C%BA%E9%80%9A%E4%BF%A1%E5%8D%8F%E8%AE%AE.pdf"
    }
  ],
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
      "id": "systemConfig",
      "name": "系统配置参数",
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
      "id": "maxOutputTorque",
      "name": "最大输出扭矩",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "maxOutputCurrent",
      "name": "最大输出电流",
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
      "id": "zeroOffsetPrimary",
      "name": "一级零位偏移",
      "access": "r",
      "unit": ""
    },
    {
      "id": "zeroOffsetSecondary",
      "name": "二级零位偏移",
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
      "id": "lockedMaxTorque",
      "name": "锁舵时最大输出扭矩",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "protectionEnable",
      "name": "异常保护使能开关",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "protectionReleaseMode",
      "name": "异常保护解除方式",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "protectionStatus",
      "name": "异常保护时舵机状态",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "voltageThreshold",
      "name": "电压异常阈值(V)",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "temperatureThreshold",
      "name": "温度异常阈值",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "currentThreshold",
      "name": "电流异常阈值(mA)",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "stallThreshold",
      "name": "堵转/过载异常阈值",
      "access": "rw",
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
      "id": "torque",
      "name": "当前扭矩(PWM)",
      "access": "r",
      "unit": "",
      "role": "torque",
      "chart": true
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
      "id": "positionDeviation",
      "name": "当前位置偏差",
      "access": "r",
      "unit": ""
    },
    {
      "id": "currentRunTime",
      "name": "当前转动时间",
      "access": "r",
      "unit": ""
    },
    {
      "id": "controlMode",
      "name": "控制模式",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "currentTorqueLimit",
      "name": "当前扭矩限制",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "currentCurrentLimit",
      "name": "当前电流限制",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "currentSpeedLimit",
      "name": "当前速度限制",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "torqueEnable",
      "name": "扭矩开关",
      "access": "rw",
      "unit": ""
    }
  ],
  "fields": [
    {
      "id": "id",
      "address": 15,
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
      "id": "baud",
      "address": 16,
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
      "id": "systemConfig",
      "address": 17,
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
      "id": "replyDelay",
      "address": 18,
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
      "id": "maxOutputTorque",
      "address": 19,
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
      "id": "maxOutputCurrent",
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
      "id": "maxSpeed",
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
      "id": "zeroOffsetPrimary",
      "address": 22,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "zeroOffsetSecondary",
      "address": 23,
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
      "id": "minAngleLimit",
      "address": 25,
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
      "id": "maxAngleLimit",
      "address": 26,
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
      "id": "lockedMaxTorque",
      "address": 28,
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
      "id": "protectionEnable",
      "address": 50,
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
      "id": "protectionReleaseMode",
      "address": 51,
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
      "id": "protectionStatus",
      "address": 52,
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
      "id": "voltageThreshold",
      "address": 60,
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
      "id": "temperatureThreshold",
      "address": 61,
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
      "id": "currentThreshold",
      "address": 62,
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
      "id": "stallThreshold",
      "address": 63,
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
      "id": "position",
      "address": 70,
      "size": 4,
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
      "address": 71,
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
      "address": 72,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 0.01,
      "access": "r",
      "role": "current",
      "chart": true,
      "gauge": true
    },
    {
      "id": "torque",
      "address": 73,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "torque",
      "chart": true,
      "gauge": false
    },
    {
      "id": "temperature",
      "address": 74,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "temperature",
      "chart": true,
      "gauge": true
    },
    {
      "id": "voltage",
      "address": 75,
      "size": 2,
      "signed": true,
      "signBit": null,
      "scale": 0.001,
      "access": "r",
      "role": "voltage",
      "chart": true,
      "gauge": true
    },
    {
      "id": "positionDeviation",
      "address": 76,
      "size": 4,
      "signed": true,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "currentRunTime",
      "address": 77,
      "size": 4,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "",
      "chart": false,
      "gauge": false
    },
    {
      "id": "controlMode",
      "address": 90,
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
      "id": "currentTorqueLimit",
      "address": 91,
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
      "id": "currentCurrentLimit",
      "address": 92,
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
      "id": "currentSpeedLimit",
      "address": 93,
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
      "address": 100,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "rw",
      "role": "",
      "chart": false,
      "gauge": false
    }
  ]
};
