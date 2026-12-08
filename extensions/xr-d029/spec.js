// 型号声明。组帧在 codecs/memory.js。发布用的 extension.js 由目录脚本拼出，不要手改。
const SPEC = {
  "id": "xr-d029",
  "name": "XR-D029",
  "description": "D029总线舵机(用于Corgi Dog)。参数可读写，监控有位置、速度、负载、电压和温度。",
  "version": "2.0.1",
  "cover": "cover.png",
  "baudrates": [
    500000,
    250000,
    128000,
    115200,
    76800,
    57600,
    38400
  ],
  "defaultBaud": 500000,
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
      255
    ],
    "endian": "big"
  },
  "motion": {
    "min": 0,
    "max": 1023,
    "center": 511,
    "speed": 1000,
    "accel": 1000
  },
  "operations": {
    "move": {
      "address": 42,
      "fields": [
        {
          "field": "position",
          "size": 2
        },
        {
          "field": "time",
          "size": 2
        },
        {
          "field": "speed",
          "size": 2
        }
      ]
    },
    "torqueOff": {
      "address": 40,
      "data": [
        0
      ]
    },
    "setCenter": {
      "address": 40,
      "data": [
        128
      ]
    },
    "unlockEprom": {
      "address": 48,
      "data": [
        0
      ]
    },
    "lockEprom": {
      "address": 48,
      "data": [
        1
      ]
    },
    "setId": {
      "address": 5,
      "size": 1,
      "unlock": true,
      "relock": "new"
    },
    "setBaud": {
      "address": 6,
      "size": 1,
      "encode": "index",
      "indexBase": 1,
      "unlock": true,
      "apply": "switch"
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
    }
  ],
  "extraActions": [],
  "resources": [
    {
      "name": "使用说明",
      "key": "res.userGuide",
      "url": "https://xiaorgeek.yuque.com/mrht1w/nzrivm/fc1mdisogqae7rq2"
    },
    {
      "name": "Arduino示例",
      "key": "res.arduinoExample",
      "url": "https://xiaorgeek.yuque.com/mrht1w/nzrivm/ex9oe8lcgnfz8bl4"
    },
    {
      "name": "STM32示例",
      "key": "res.stm32Example",
      "url": "https://xiaorgeek.yuque.com/mrht1w/nzrivm/kgdsxx5rufadgi8s"
    },
    {
      "name": "树莓派示例",
      "key": "res.raspberryExample",
      "url": "https://xiaorgeek.yuque.com/mrht1w/nzrivm/ba0ysdlo5lvl6xfk"
    },
    {
      "name": "通讯协议手册",
      "key": "res.protocolManual",
      "url": "https://xiaorgeek.yuque.com/mrht1w/nzrivm/amkcgrdaxs2gn298"
    },
    {
      "name": "内存表解析",
      "key": "res.memoryTable",
      "url": "https://xiaorgeek.yuque.com/mrht1w/nzrivm/osma4xd5gaaoac9p"
    },
    {
      "name": "Arduino SDK",
      "key": "res.arduinoSDK",
      "url": "https://ceoifung.github.io/servo_sdk/scservo/Servo_Arduino-main.zip"
    },
    {
      "name": "Python SDK",
      "key": "res.pythonSDK",
      "url": "https://ceoifung.github.io/servo_sdk/scservo/Servo_Python-main.zip"
    }
  ],
  "rows": [
    {
      "id": "firmwareMajor",
      "name": "固件主版本号",
      "access": "r",
      "unit": ""
    },
    {
      "id": "firmwareMinor",
      "name": "固件次版本号",
      "access": "r",
      "unit": ""
    },
    {
      "id": "modelMajor",
      "name": "舵机主版本号",
      "access": "r",
      "unit": ""
    },
    {
      "id": "modelMinor",
      "name": "舵机次版本号",
      "access": "r",
      "unit": ""
    },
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
      "id": "reserved",
      "name": "预留地址",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "replyLevel",
      "name": "应答状态级别",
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
      "id": "maxTemperature",
      "name": "最高温度上限",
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
      "id": "minVoltage",
      "name": "最低输入电压",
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
      "id": "phase",
      "name": "相位",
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
      "id": "ledAlarmCondition",
      "name": "LED报警条件",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "pGain",
      "name": "P比例系数",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "dGain",
      "name": "D微分系数",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "minStartForce",
      "name": "最小启动力",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "deadbandCW",
      "name": "顺时针不灵敏区",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "deadbandCCW",
      "name": "逆时针不灵敏区",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "protectionTorque",
      "name": "保护扭矩",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "protectionTime",
      "name": "保护时间",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "overloadTorque",
      "name": "过载扭矩",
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
      "id": "runTime",
      "name": "运行时间",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "runSpeed",
      "name": "运行速度",
      "access": "rw",
      "unit": ""
    },
    {
      "id": "lock",
      "name": "锁标志",
      "access": "rw",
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
      "id": "load",
      "name": "当前负载",
      "access": "r",
      "unit": "",
      "role": "torque",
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
        "max": 150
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
    },
    {
      "id": "asyncWriteFlag",
      "name": "异步写标志",
      "access": "r",
      "unit": ""
    },
    {
      "id": "servoStatus",
      "name": "舵机状态",
      "access": "r",
      "unit": ""
    },
    {
      "id": "moveFlag",
      "name": "移动标志",
      "access": "r",
      "unit": ""
    },
    {
      "id": "pwmMaxStep",
      "name": "PWM模式最大步进",
      "access": "r",
      "unit": ""
    },
    {
      "id": "sampleTime",
      "name": "DTs(ms)",
      "access": "r",
      "unit": ""
    },
    {
      "id": "minSpeedLimit",
      "name": "最小速度限制",
      "access": "r",
      "unit": ""
    },
    {
      "id": "maxSpeedLimit",
      "name": "最大速度限制",
      "access": "r",
      "unit": ""
    },
    {
      "id": "accel",
      "name": "加速度",
      "access": "r",
      "unit": ""
    }
  ],
  "fields": [
    {
      "id": "firmwareMajor",
      "address": 0,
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
      "id": "firmwareMinor",
      "address": 1,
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
      "id": "modelMajor",
      "address": 3,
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
      "id": "modelMinor",
      "address": 4,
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
      "id": "baud",
      "address": 6,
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
      "id": "reserved",
      "address": 7,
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
      "id": "replyLevel",
      "address": 8,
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
      "id": "maxTemperature",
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
      "id": "maxVoltage",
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
      "id": "minVoltage",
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
      "id": "phase",
      "address": 18,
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
      "id": "ledAlarmCondition",
      "address": 20,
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
      "id": "pGain",
      "address": 21,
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
      "id": "dGain",
      "address": 22,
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
      "id": "minStartForce",
      "address": 24,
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
      "id": "deadbandCW",
      "address": 26,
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
      "id": "deadbandCCW",
      "address": 27,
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
      "id": "protectionTorque",
      "address": 37,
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
      "id": "protectionTime",
      "address": 38,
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
      "id": "overloadTorque",
      "address": 39,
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
      "id": "runSpeed",
      "address": 46,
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
      "id": "lock",
      "address": 48,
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
      "signBit": 15,
      "scale": 1,
      "access": "r",
      "role": "speed",
      "chart": true,
      "gauge": false
    },
    {
      "id": "load",
      "address": 60,
      "size": 2,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "torque",
      "chart": true,
      "gauge": false
    },
    {
      "id": "voltage",
      "address": 62,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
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
    },
    {
      "id": "asyncWriteFlag",
      "address": 64,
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
      "id": "servoStatus",
      "address": 65,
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
      "id": "moveFlag",
      "address": 66,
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
      "id": "pwmMaxStep",
      "address": 78,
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
      "id": "sampleTime",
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
      "id": "minSpeedLimit",
      "address": 81,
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
      "id": "maxSpeedLimit",
      "address": 82,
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
      "id": "accel",
      "address": 83,
      "size": 1,
      "signed": false,
      "signBit": null,
      "scale": 1,
      "access": "r",
      "role": "",
      "chart": false,
      "gauge": false
    }
  ]
};
