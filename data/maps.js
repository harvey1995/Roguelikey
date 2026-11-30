/* 地图、节点、连线与事件数据。编号删除后不复用。 */
window.DEMO_MAPS = [
  {
    "id": "LV-1",
    "title": "潮痕海岸",
    "subtitle": "雾后的灯塔，仍在等待一位访客。",
    "english": "THE FORSAKEN COAST",
    "start": "MP-1-1",
    "nodes": [
      {
        "id": "MP-1-1",
        "x": 8,
        "y": 49,
        "type": "elite",
        "title": "潮声初起",
        "description": "沿着废弃的堤岸，第一批海嗣已经逼近。",
        "links": [
          "MP-1-2",
          "MP-1-3"
        ],
        "battle": 0,
        "serial": 1,
        "identifier": "COMBAT"
      },
      {
        "id": "MP-1-2",
        "x": 26,
        "y": 24,
        "type": "event",
        "title": "瓶中的来信",
        "description": "一只密封的玻璃瓶，被潮水推到你的脚边。",
        "body": "纸页上没有署名，只有一行被海水浸淡的字：\n“如果你还能看见灯光，请替我带一朵花回去。”\n瓶底压着几枚硬币，与一张褪色的地图。",
        "choices": [
          {
            "label": "收好信件与硬币",
            "detail": "源石锭 +6",
            "effects": {
              "ingots": 6
            }
          },
          {
            "label": "循着地图寻找补给",
            "detail": "希望 +2，目标生命 -1",
            "effects": {
              "hope": 2,
              "life": -1
            }
          }
        ],
        "links": [
          "MP-1-4",
          "MP-1-5"
        ],
        "serial": 2,
        "identifier": "ENCOUNTER"
      },
      {
        "id": "MP-1-3",
        "x": 26,
        "y": 76,
        "type": "elite",
        "title": "盐风中的影子",
        "description": "废船之间，有什么正缓缓移动。",
        "links": [
          "MP-1-5",
          "MP-1-6"
        ],
        "battle": 0,
        "serial": 3,
        "identifier": "COMBAT"
      },
      {
        "id": "MP-1-4",
        "x": 45,
        "y": 17,
        "type": "shop",
        "title": "漂流商队",
        "description": "即使在这里，也有人做着生意。",
        "links": [
          "MP-1-7"
        ],
        "serial": 4,
        "identifier": "TRADER"
      },
      {
        "id": "MP-1-5",
        "x": 45,
        "y": 49,
        "type": "recruit",
        "title": "不期而遇",
        "description": "无线电里，传来了熟悉的呼号。",
        "links": [
          "MP-1-7",
          "MP-1-8"
        ],
        "serial": 5,
        "identifier": "RECRUITMENT"
      },
      {
        "id": "MP-1-6",
        "x": 45,
        "y": 83,
        "type": "event",
        "title": "静默的祈祷",
        "description": "小小的石龛里，一盏灯仍未熄灭。",
        "body": "潮湿的石壁上刻着一些无法辨认的名字。\n最后一行是新的。你在石龛旁停了一会儿，直到通讯器再次响起。",
        "choices": [
          {
            "label": "留下一些物资",
            "detail": "源石锭 -3，目标生命 +4",
            "cost": {
              "ingots": 3
            },
            "effects": {
              "ingots": -3,
              "life": 4
            }
          },
          {
            "label": "带走一盏灯",
            "detail": "获得收藏品「不熄的灯」：全队攻击 +15%",
            "relic": "lamp",
            "effects": {}
          }
        ],
        "links": [
          "MP-1-8"
        ],
        "serial": 6,
        "identifier": "ENCOUNTER"
      },
      {
        "id": "MP-1-7",
        "x": 64,
        "y": 28,
        "type": "elite",
        "title": "防波堤",
        "description": "浪潮拍打着混凝土，防线却不能后退。",
        "links": [
          "MP-1-9",
          "MP-1-10"
        ],
        "battle": 1,
        "serial": 7,
        "identifier": "COMBAT"
      },
      {
        "id": "MP-1-8",
        "x": 64,
        "y": 70,
        "type": "rest",
        "title": "避风的屋檐",
        "description": "一个短暂的、安全的夜晚。",
        "links": [
          "MP-1-10"
        ],
        "serial": 8,
        "identifier": "SAFE HOUSE"
      },
      {
        "id": "MP-1-9",
        "x": 81,
        "y": 20,
        "type": "event",
        "title": "远处的灯火",
        "description": "浓雾中，似乎有人在向你挥手。",
        "body": "灯塔的方向隐约传来钟声。\n你在搁浅的小船中找到最后一份干燥的补给。",
        "choices": [
          {
            "label": "补充物资",
            "detail": "源石锭 +5",
            "effects": {
              "ingots": 5
            }
          },
          {
            "label": "重新整理装备",
            "detail": "希望 +2",
            "effects": {
              "hope": 2
            }
          }
        ],
        "links": [
          "MP-1-11"
        ],
        "serial": 9,
        "identifier": "ENCOUNTER"
      },
      {
        "id": "MP-1-10",
        "x": 81,
        "y": 70,
        "type": "elite",
        "title": "失落航标",
        "description": "守住信标。那些来自深海的身影不会轻易离开。",
        "links": [
          "MP-1-11"
        ],
        "battle": 2,
        "serial": 10,
        "identifier": "COMBAT"
      },
      {
        "id": "MP-1-11",
        "x": 94,
        "y": 45,
        "type": "boss",
        "title": "潮汐守望",
        "description": "踏过这片潮水，便再无回头路。",
        "links": [],
        "battle": 2,
        "serial": 11,
        "identifier": "DREADFUL FOE"
      }
    ],
    "serial": 1,
    "nextNodeSerial": 12
  },
  {
    "id": "LV-2",
    "title": "沉默灯塔",
    "subtitle": "越过深海的凝视，点亮最后一束微光。",
    "english": "THE SILENT LIGHTHOUSE",
    "start": "MP-2-1",
    "nodes": [
      {
        "id": "MP-2-1",
        "x": 8,
        "y": 49,
        "type": "rest",
        "title": "雾中泊地",
        "description": "灯塔近在咫尺。让队伍稍作休整。",
        "links": [
          "MP-2-2",
          "MP-2-3"
        ],
        "serial": 1,
        "identifier": "SAFE HOUSE"
      },
      {
        "id": "MP-2-2",
        "x": 27,
        "y": 23,
        "type": "elite",
        "title": "沉船长廊",
        "description": "被遗忘的航船，已经有了新的主人。",
        "links": [
          "MP-2-4",
          "MP-2-5"
        ],
        "battle": 2,
        "serial": 2,
        "identifier": "COMBAT"
      },
      {
        "id": "MP-2-3",
        "x": 27,
        "y": 76,
        "type": "event",
        "title": "最后的守灯人",
        "description": "一个老人坐在门前，手里握着一把生锈的钥匙。",
        "body": "“他们说灯已经没有用了。”老人看向灰蓝色的海。\n“可只要还有人没有回来，我就得让它亮着。”\n他把钥匙交到你手里。",
        "choices": [
          {
            "label": "接过钥匙，许下承诺",
            "detail": "获得收藏品「守灯人的钥匙」：初始部署费用 +8",
            "relic": "key",
            "effects": {}
          },
          {
            "label": "留下补给，祝他平安",
            "detail": "源石锭 -4，目标生命 +6",
            "cost": {
              "ingots": 4
            },
            "effects": {
              "ingots": -4,
              "life": 6
            }
          }
        ],
        "links": [
          "MP-2-5"
        ],
        "serial": 3,
        "identifier": "ENCOUNTER"
      },
      {
        "id": "MP-2-4",
        "x": 47,
        "y": 17,
        "type": "shop",
        "title": "潮间集市",
        "description": "最后一次补给的机会。",
        "links": [
          "MP-2-6"
        ],
        "serial": 4,
        "identifier": "TRADER"
      },
      {
        "id": "MP-2-5",
        "x": 47,
        "y": 62,
        "type": "recruit",
        "title": "信号接通",
        "description": "这里是罗德岛。我们听到了你的呼叫。",
        "links": [
          "MP-2-6",
          "MP-2-7"
        ],
        "serial": 5,
        "identifier": "RECRUITMENT"
      },
      {
        "id": "MP-2-6",
        "x": 67,
        "y": 28,
        "type": "elite",
        "title": "螺旋阶梯",
        "description": "钟声从上方传来，脚步从下方逼近。",
        "links": [
          "MP-2-8"
        ],
        "battle": 2,
        "serial": 6,
        "identifier": "COMBAT"
      },
      {
        "id": "MP-2-7",
        "x": 67,
        "y": 78,
        "type": "rest",
        "title": "破晓前夕",
        "description": "透过破损的玻璃，能看见微微泛白的天空。",
        "links": [
          "MP-2-8"
        ],
        "serial": 7,
        "identifier": "SAFE HOUSE"
      },
      {
        "id": "MP-2-8",
        "x": 91,
        "y": 48,
        "type": "boss",
        "title": "深蓝的回响",
        "description": "海洋从未沉默。现在，轮到你给出回答。",
        "links": [],
        "battle": 3,
        "serial": 8,
        "identifier": "DREADFUL FOE"
      }
    ],
    "serial": 2,
    "nextNodeSerial": 9
  }
];
