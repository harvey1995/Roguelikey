/* Independent complete theme packages, including UI palettes. */
window.DEMO_THEME_PACKS = {
  "volcano": {
    "id": "volcano",
    "name": "其一 · 火山假日",
    "short": "火山假日",
    "background": "assets/backgrounds/volcano.jpg",
    "colors": {
      "gold": "#edc2b7",
      "cyan": "#a1d7e3",
      "ink": "#faece8",
      "muted": "#c5aeb9",
      "dark": "#1f1620",
      "panel": "rgba(46,30,43,.96)",
      "line": "rgba(221,184,196,.2)",
      "ui-ground-rgb": "31,22,32",
      "ui-panel-rgb": "46,30,43",
      "ui-surface-rgb": "62,39,55",
      "ui-raised-rgb": "82,52,68",
      "ui-field-rgb": "35,23,34",
      "ui-border-rgb": "221,184,196",
      "ui-route-rgb": "214,170,187",
      "ui-muted-rgb": "197,174,185",
      "ui-accent-rgb": "237,194,183",
      "ui-cyan-rgb": "161,215,227",
      "ui-text-rgb": "250,236,232",
      "ui-on-accent": "#35212b"
    },
    "copy": {
      "brand": "火山假日",
      "brandIdentifier": "STEAM & DAYDREAMS",
      "expeditionTitle": "云间小憩",
      "expeditionSubtitle": "让蒸汽带走尚未说出口的梦。",
      "sideQuote": "山巅有云，街角有歌。\n假期足够容纳一次远行。",
      "mapHint": "选择亮起的节点，继续你的探索。",
      "mapStart": "假日入口",
      "mapStartIdentifier": "CHECK IN",
      "mapEnd": "云上远方",
      "mapEndIdentifier": "ABOVE THE CLOUDS",
      "mapWatermark": "LET DREAMS DRIFT.",
      "enterBattle": "进入作战",
      "enterEvent": "进入节点",
      "resumeNode": "继续进入",
      "unavailable": "尚未抵达",
      "blocked": "无法进入",
      "completed": "已完成探索",
      "victoryTitle": "晨雾暂时散去",
      "victoryBody": "街角再次传来轻松的钟声。整理好行装，下一处风景正在等待。",
      "endingTitle": "晨雾散去以后",
      "endingBody": "你在温泉小镇的清晨醒来，窗外的云已经越过山顶。\n这一场假日，终于有了轻盈的结尾。",
      "failureTitle": "未完的假日",
      "failureBody": "这次行程暂时结束。山顶的云仍在，下一次再一起去看看。",
      "layerTitle": "晨雾散去，假日继续",
      "layerBody": "{floor}的回忆已收入行囊。\n下一站是{next}，云上的假日还在等你。"
    },
    "maps": [
      {
        "id": "LV-1",
        "serial": 1,
        "title": "温泉风情街",
        "english": "STEAM AND DAYLIGHT",
        "subtitle": "穿过晨雾，沿着小镇风铃开始这场假日。",
        "start": "MP-1-1",
        "nextNodeSerial": 12,
        "nodes": [
          {
            "id": "MP-1-1",
            "serial": 1,
            "type": "rest",
            "title": "假日接待处",
            "x": 8,
            "y": 49,
            "identifier": "SAFE HOUSE",
            "description": "歇一歇，重新整理行装。",
            "links": [
              "MP-1-2",
              "MP-1-3"
            ]
          },
          {
            "id": "MP-1-2",
            "serial": 2,
            "type": "event",
            "title": "热泉邀请函",
            "x": 26,
            "y": 20,
            "identifier": "ENCOUNTER",
            "description": "沿途的一次相遇，等待你的回答。",
            "links": [
              "MP-1-4",
              "MP-1-5"
            ],
            "body": "温热的水汽托起一封邀请函。\n旅馆主人替你在背面标出了风情街的小店，以及一处安静的露台。",
            "choices": [
              {
                "label": "沿风情街收集补给",
                "detail": "源石锭 +5",
                "effects": {
                  "ingots": 5
                }
              },
              {
                "label": "与同行者分享假日计划",
                "detail": "希望 +2",
                "effects": {
                  "hope": 2
                }
              }
            ]
          },
          {
            "id": "MP-1-3",
            "serial": 3,
            "type": "elite",
            "title": "街角的访客",
            "x": 26,
            "y": 77,
            "identifier": "COMBAT",
            "description": "旅途中出现了一段需要共同越过的阻碍。",
            "links": [
              "MP-1-5",
              "MP-1-6"
            ],
            "battle": 0
          },
          {
            "id": "MP-1-4",
            "serial": 4,
            "type": "shop",
            "title": "温泉小铺",
            "x": 45,
            "y": 14,
            "identifier": "TRADER",
            "description": "补充物资，让下一段旅程更从容。",
            "links": [
              "MP-1-7"
            ]
          },
          {
            "id": "MP-1-5",
            "serial": 5,
            "type": "recruit",
            "title": "假日联络站",
            "x": 45,
            "y": 49,
            "identifier": "RECRUITMENT",
            "description": "通讯接通，一位旅伴正等待加入。",
            "links": [
              "MP-1-7",
              "MP-1-8"
            ]
          },
          {
            "id": "MP-1-6",
            "serial": 6,
            "type": "event",
            "title": "许愿池畔",
            "x": 45,
            "y": 85,
            "identifier": "ENCOUNTER",
            "description": "沿途的一次相遇，等待你的回答。",
            "links": [
              "MP-1-8"
            ],
            "body": "池水映着晨光，远处的火山安静地披着白云。\n有人把祝福留在池边，也为后来者留了一盏不熄的灯。",
            "choices": [
              {
                "label": "把灯带到下一段旅程",
                "detail": "获得不熄的灯",
                "effects": {},
                "relic": "lamp"
              },
              {
                "label": "留下小小的心愿",
                "detail": "源石锭 -3，生命 +4",
                "effects": {
                  "ingots": -3,
                  "life": 4
                },
                "cost": {
                  "ingots": 3
                }
              }
            ]
          },
          {
            "id": "MP-1-7",
            "serial": 7,
            "type": "elite",
            "title": "雾桥守望",
            "x": 64,
            "y": 25,
            "identifier": "COMBAT",
            "description": "旅途中出现了一段需要共同越过的阻碍。",
            "links": [
              "MP-1-9",
              "MP-1-10"
            ],
            "battle": 1
          },
          {
            "id": "MP-1-8",
            "serial": 8,
            "type": "rest",
            "title": "暖灯屋檐",
            "x": 64,
            "y": 76,
            "identifier": "SAFE HOUSE",
            "description": "歇一歇，重新整理行装。",
            "links": [
              "MP-1-10"
            ]
          },
          {
            "id": "MP-1-9",
            "serial": 9,
            "type": "event",
            "title": "山风里的铃声",
            "x": 81,
            "y": 18,
            "identifier": "ENCOUNTER",
            "description": "沿途的一次相遇，等待你的回答。",
            "links": [
              "MP-1-11"
            ],
            "body": "风铃响了三次，像是在提醒你抬头看看云。\n你在露台找到了一份干燥的补给和手写的登山建议。",
            "choices": [
              {
                "label": "准备登山补给",
                "detail": "源石锭 +5",
                "effects": {
                  "ingots": 5
                }
              },
              {
                "label": "重新分配队伍任务",
                "detail": "希望 +2",
                "effects": {
                  "hope": 2
                }
              }
            ]
          },
          {
            "id": "MP-1-10",
            "serial": 10,
            "type": "shop",
            "title": "蒸汽集市",
            "x": 81,
            "y": 77,
            "identifier": "TRADER",
            "description": "补充物资，让下一段旅程更从容。",
            "links": [
              "MP-1-11"
            ]
          },
          {
            "id": "MP-1-11",
            "serial": 11,
            "type": "boss",
            "title": "越过晨雾",
            "x": 94,
            "y": 47,
            "identifier": "DREADFUL FOE",
            "description": "守住最后一段道路，目的地已在眼前。",
            "links": [],
            "battle": 2
          }
        ]
      },
      {
        "id": "LV-2",
        "serial": 2,
        "title": "云顶假日",
        "english": "A DREAM ABOVE",
        "subtitle": "循着山路，在云海上方收下清晨的回声。",
        "start": "MP-2-1",
        "nextNodeSerial": 9,
        "nodes": [
          {
            "id": "MP-2-1",
            "serial": 1,
            "type": "elite",
            "title": "向阳阶梯",
            "x": 8,
            "y": 49,
            "identifier": "COMBAT",
            "description": "旅途中出现了一段需要共同越过的阻碍。",
            "links": [
              "MP-2-2",
              "MP-2-3"
            ],
            "battle": 1
          },
          {
            "id": "MP-2-2",
            "serial": 2,
            "type": "rest",
            "title": "山腰驿所",
            "x": 28,
            "y": 22,
            "identifier": "SAFE HOUSE",
            "description": "歇一歇，重新整理行装。",
            "links": [
              "MP-2-4"
            ]
          },
          {
            "id": "MP-2-3",
            "serial": 3,
            "type": "event",
            "title": "守望云海的人",
            "x": 28,
            "y": 77,
            "identifier": "ENCOUNTER",
            "description": "沿途的一次相遇，等待你的回答。",
            "links": [
              "MP-2-5"
            ],
            "body": "老人坐在长椅上，等云从山顶慢慢散开。\n他把一份温泉旅馆的通行信物交给你，祝你在山上找到一个好梦。",
            "choices": [
              {
                "label": "接过信物",
                "detail": "获得守灯人的钥匙",
                "effects": {},
                "relic": "key"
              },
              {
                "label": "请同行者一起休息",
                "detail": "源石锭 -4，生命 +6",
                "effects": {
                  "ingots": -4,
                  "life": 6
                },
                "cost": {
                  "ingots": 4
                }
              }
            ]
          },
          {
            "id": "MP-2-4",
            "serial": 4,
            "type": "recruit",
            "title": "山顶信号",
            "x": 51,
            "y": 18,
            "identifier": "RECRUITMENT",
            "description": "通讯接通，一位旅伴正等待加入。",
            "links": [
              "MP-2-6"
            ]
          },
          {
            "id": "MP-2-5",
            "serial": 5,
            "type": "shop",
            "title": "云间补给站",
            "x": 51,
            "y": 76,
            "identifier": "TRADER",
            "description": "补充物资，让下一段旅程更从容。",
            "links": [
              "MP-2-6",
              "MP-2-7"
            ]
          },
          {
            "id": "MP-2-6",
            "serial": 6,
            "type": "elite",
            "title": "蒸汽长廊",
            "x": 72,
            "y": 26,
            "identifier": "COMBAT",
            "description": "旅途中出现了一段需要共同越过的阻碍。",
            "links": [
              "MP-2-8"
            ],
            "battle": 2
          },
          {
            "id": "MP-2-7",
            "serial": 7,
            "type": "rest",
            "title": "清晨小憩",
            "x": 72,
            "y": 77,
            "identifier": "SAFE HOUSE",
            "description": "歇一歇，重新整理行装。",
            "links": [
              "MP-2-8"
            ]
          },
          {
            "id": "MP-2-8",
            "serial": 8,
            "type": "boss",
            "title": "云海的回声",
            "x": 94,
            "y": 48,
            "identifier": "DREADFUL FOE",
            "description": "守住最后一段道路，目的地已在眼前。",
            "links": [],
            "battle": 3
          }
        ]
      }
    ],
    "nextFloorSerial": 3,
    "themePackVersion": 3
  },
  "lime": {
    "id": "lime",
    "name": "其二 · 酸橙行旅",
    "short": "酸橙行旅",
    "background": "assets/backgrounds/lime.jpg",
    "colors": {
      "gold": "#e4cb7e",
      "cyan": "#b6d8a2",
      "ink": "#f3f0df",
      "muted": "#b8b99e",
      "dark": "#141810",
      "panel": "rgba(31,37,24,.96)",
      "line": "rgba(198,206,157,.2)",
      "ui-ground-rgb": "20,24,16",
      "ui-panel-rgb": "31,37,24",
      "ui-surface-rgb": "43,50,31",
      "ui-raised-rgb": "64,72,42",
      "ui-field-rgb": "23,28,17",
      "ui-border-rgb": "198,206,157",
      "ui-route-rgb": "181,190,148",
      "ui-muted-rgb": "184,185,158",
      "ui-accent-rgb": "228,203,126",
      "ui-cyan-rgb": "182,216,162",
      "ui-text-rgb": "243,240,223",
      "ui-on-accent": "#242915"
    },
    "copy": {
      "brand": "酸橙行旅",
      "brandIdentifier": "ROADS & POSTCARDS",
      "expeditionTitle": "沿风而行",
      "expeditionSubtitle": "把下一站写在明信片背面。",
      "sideQuote": "道路将名字连成故事。\n阳光会替你收好每一页。",
      "mapHint": "选择亮起的节点，继续你的探索。",
      "mapStart": "启程处",
      "mapStartIdentifier": "DEPARTURE",
      "mapEnd": "下一站",
      "mapEndIdentifier": "FURTHER AFIELD",
      "mapWatermark": "THE ROAD GOES ON.",
      "enterBattle": "进入作战",
      "enterEvent": "进入节点",
      "resumeNode": "继续进入",
      "unavailable": "尚未抵达",
      "blocked": "无法进入",
      "completed": "已完成探索",
      "victoryTitle": "道路已经畅通",
      "victoryBody": "风从新的路口吹来。带上补给，旅伴们准备继续前进。",
      "endingTitle": "寄往明天的信",
      "endingBody": "最后一张明信片留给了自己。\n越过山脊，公路在朝阳中继续延伸。",
      "failureTitle": "暂停在这段旅程",
      "failureBody": "路途在这里暂时停下。收好行装，下一次再循着风出发。",
      "layerTitle": "下一站，仍有好风景",
      "layerBody": "收好{floor}的风与明信片。\n前往{next}，把未寄出的故事继续写完。"
    },
    "maps": [
      {
        "id": "LV-1",
        "serial": 1,
        "title": "风起原野",
        "english": "THE OPEN ROAD",
        "subtitle": "穿过原野与公路，把下一站写进旅途。",
        "start": "MP-1-1",
        "nextNodeSerial": 10,
        "nodes": [
          {
            "id": "MP-1-1",
            "serial": 1,
            "type": "elite",
            "title": "路旁的回声",
            "x": 8,
            "y": 49,
            "identifier": "COMBAT",
            "description": "旅途中出现了一段需要共同越过的阻碍。",
            "links": [
              "MP-1-2",
              "MP-1-3"
            ],
            "battle": 0
          },
          {
            "id": "MP-1-2",
            "serial": 2,
            "type": "event",
            "title": "一封未寄出的信",
            "x": 29,
            "y": 22,
            "identifier": "ENCOUNTER",
            "description": "沿途的一次相遇，等待你的回答。",
            "links": [
              "MP-1-4",
              "MP-1-5"
            ],
            "body": "车站的长椅上，压着一封没有写完的信。\n信纸背面画着一条通往海边的路，还标出了沿途补给的位置。",
            "choices": [
              {
                "label": "带上信纸，收集沿途物资",
                "detail": "源石锭 +6",
                "effects": {
                  "ingots": 6
                }
              },
              {
                "label": "给旅伴读出这段路",
                "detail": "希望 +2",
                "effects": {
                  "hope": 2
                }
              }
            ]
          },
          {
            "id": "MP-1-3",
            "serial": 3,
            "type": "shop",
            "title": "公路商站",
            "x": 29,
            "y": 76,
            "identifier": "TRADER",
            "description": "补充物资，让下一段旅程更从容。",
            "links": [
              "MP-1-5",
              "MP-1-6"
            ]
          },
          {
            "id": "MP-1-4",
            "serial": 4,
            "type": "rest",
            "title": "午后的树荫",
            "x": 51,
            "y": 16,
            "identifier": "SAFE HOUSE",
            "description": "歇一歇，重新整理行装。",
            "links": [
              "MP-1-7"
            ]
          },
          {
            "id": "MP-1-5",
            "serial": 5,
            "type": "recruit",
            "title": "陌生频率",
            "x": 51,
            "y": 49,
            "identifier": "RECRUITMENT",
            "description": "通讯接通，一位旅伴正等待加入。",
            "links": [
              "MP-1-7",
              "MP-1-8"
            ]
          },
          {
            "id": "MP-1-6",
            "serial": 6,
            "type": "event",
            "title": "风中的路牌",
            "x": 51,
            "y": 83,
            "identifier": "ENCOUNTER",
            "description": "沿途的一次相遇，等待你的回答。",
            "links": [
              "MP-1-8"
            ],
            "body": "路牌上的箭头已经褪色，树梢却仍指向晴朗的方向。\n一位骑行者留下了路况和一小包补给。",
            "choices": [
              {
                "label": "交换旅途见闻",
                "detail": "希望 +2",
                "effects": {
                  "hope": 2
                }
              },
              {
                "label": "接受留给后来者的补给",
                "detail": "源石锭 +4",
                "effects": {
                  "ingots": 4
                }
              }
            ]
          },
          {
            "id": "MP-1-7",
            "serial": 7,
            "type": "elite",
            "title": "旧桥巡行",
            "x": 73,
            "y": 25,
            "identifier": "COMBAT",
            "description": "旅途中出现了一段需要共同越过的阻碍。",
            "links": [
              "MP-1-9"
            ],
            "battle": 1
          },
          {
            "id": "MP-1-8",
            "serial": 8,
            "type": "rest",
            "title": "沿途歇脚处",
            "x": 73,
            "y": 74,
            "identifier": "SAFE HOUSE",
            "description": "歇一歇，重新整理行装。",
            "links": [
              "MP-1-9"
            ]
          },
          {
            "id": "MP-1-9",
            "serial": 9,
            "type": "event",
            "title": "最后一张明信片",
            "x": 91,
            "y": 49,
            "identifier": "ENCOUNTER",
            "description": "沿途的一次相遇，等待你的回答。",
            "links": [],
            "body": "海风翻动明信片的边角。\n你写下今天见过的云，决定把它寄往尚未抵达的明天。",
            "choices": [
              {
                "label": "写下新的约定",
                "detail": "希望 +2",
                "effects": {
                  "hope": 2
                }
              },
              {
                "label": "收好准备启程的补给",
                "detail": "源石锭 +5",
                "effects": {
                  "ingots": 5
                }
              }
            ]
          }
        ]
      },
      {
        "id": "LV-2",
        "serial": 2,
        "title": "远方驿站",
        "english": "THE LAST POSTCARD",
        "subtitle": "越过山脊，在下一次日落前寄出故事。",
        "start": "MP-2-1",
        "nextNodeSerial": 7,
        "nodes": [
          {
            "id": "MP-2-1",
            "serial": 1,
            "type": "rest",
            "title": "清晨营地",
            "x": 8,
            "y": 49,
            "identifier": "SAFE HOUSE",
            "description": "歇一歇，重新整理行装。",
            "links": [
              "MP-2-2",
              "MP-2-3"
            ]
          },
          {
            "id": "MP-2-2",
            "serial": 2,
            "type": "elite",
            "title": "逆风山口",
            "x": 31,
            "y": 23,
            "identifier": "COMBAT",
            "description": "旅途中出现了一段需要共同越过的阻碍。",
            "links": [
              "MP-2-4",
              "MP-2-5"
            ],
            "battle": 2
          },
          {
            "id": "MP-2-3",
            "serial": 3,
            "type": "event",
            "title": "旅行者的约定",
            "x": 31,
            "y": 76,
            "identifier": "ENCOUNTER",
            "description": "沿途的一次相遇，等待你的回答。",
            "links": [
              "MP-2-5"
            ],
            "body": "旅伴说，每一条路都会留下值得记住的名字。\n他把一把驿站钥匙交给你：那里总有人等候一封远方来信。",
            "choices": [
              {
                "label": "接过钥匙，继续前行",
                "detail": "获得守灯人的钥匙",
                "effects": {},
                "relic": "key"
              },
              {
                "label": "留下物资，分享旅途",
                "detail": "源石锭 -3，目标生命 +5",
                "effects": {
                  "ingots": -3,
                  "life": 5
                },
                "cost": {
                  "ingots": 3
                }
              }
            ]
          },
          {
            "id": "MP-2-4",
            "serial": 4,
            "type": "shop",
            "title": "山间补给所",
            "x": 56,
            "y": 18,
            "identifier": "TRADER",
            "description": "补充物资，让下一段旅程更从容。",
            "links": [
              "MP-2-6"
            ]
          },
          {
            "id": "MP-2-5",
            "serial": 5,
            "type": "recruit",
            "title": "归途的来电",
            "x": 56,
            "y": 70,
            "identifier": "RECRUITMENT",
            "description": "通讯接通，一位旅伴正等待加入。",
            "links": [
              "MP-2-6"
            ]
          },
          {
            "id": "MP-2-6",
            "serial": 6,
            "type": "boss",
            "title": "写给明天",
            "x": 88,
            "y": 47,
            "identifier": "DREADFUL FOE",
            "description": "穿过最后一段逆风路，新的地平线正在等待。",
            "links": [],
            "battle": 3
          }
        ]
      }
    ],
    "nextFloorSerial": 3,
    "themePackVersion": 3
  },
  "blue": {
    "id": "blue",
    "name": "其三 · 深蓝回响",
    "short": "深蓝回响",
    "background": "assets/backgrounds/coast.jpg",
    "colors": {
      "gold": "#d9c4a0",
      "cyan": "#87d4cf",
      "ink": "#e8edeb",
      "muted": "#91a6aa",
      "dark": "#0c191f",
      "panel": "rgba(11,26,32,.96)",
      "line": "rgba(173,205,207,.17)",
      "ui-ground-rgb": "7,19,23",
      "ui-panel-rgb": "11,26,32",
      "ui-surface-rgb": "19,44,50",
      "ui-raised-rgb": "36,63,72",
      "ui-field-rgb": "7,27,35",
      "ui-border-rgb": "173,205,207",
      "ui-route-rgb": "155,181,178",
      "ui-muted-rgb": "145,166,170",
      "ui-accent-rgb": "217,196,160",
      "ui-cyan-rgb": "135,212,207",
      "ui-text-rgb": "232,237,235",
      "ui-on-accent": "#16292b"
    },
    "copy": {
      "brand": "深蓝回响",
      "brandIdentifier": "INTEGRATED STRATEGIES",
      "expeditionTitle": "向深蓝处",
      "expeditionSubtitle": "在潮汐吞没名字之前。",
      "sideQuote": "海洋记得每一个归来的人。\n也记得每一个没有归来的人。",
      "mapHint": "选择亮起的节点，继续你的探索。",
      "mapStart": "登陆点",
      "mapStartIdentifier": "LANDING POINT",
      "mapEnd": "深入未知",
      "mapEndIdentifier": "INTO THE DEPTHS",
      "mapWatermark": "THE SEA REMEMBERS.",
      "enterBattle": "进入作战",
      "enterEvent": "进入节点",
      "resumeNode": "继续进入",
      "unavailable": "尚未抵达",
      "blocked": "无法进入",
      "completed": "已完成探索",
      "victoryTitle": "作战结束",
      "victoryBody": "潮声暂息。带上补给，前方还有未尽的旅途。",
      "endingTitle": "灯火，终于抵达",
      "endingBody": "你将信标放在灯塔顶端。深海之中，另一束微光回应了你。\n这并不是故事的终点，但至少今夜，有人能循着灯光回家。",
      "failureTitle": "被潮声带走的名字",
      "failureBody": "这次旅程已结束。海岸依旧在那里，等待下一次启程。",
      "layerTitle": "潮声暂远，灯火未熄",
      "layerBody": "{floor}的探索已告一段落。\n带上沿途收集的回忆，前往{next}。"
    },
    "maps": [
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
    ],
    "nextFloorSerial": 3,
    "themePackVersion": 3
  }
};
window.DEMO_THEME_MIGRATION = {
  "lime": {
    "mapsHash": "f17fe297",
    "copy": {
      "brand": "酸橙行旅",
      "brandIdentifier": "INTEGRATED STRATEGIES",
      "expeditionTitle": "沿风而行",
      "expeditionSubtitle": "把下一站写在明信片背面。",
      "sideQuote": "道路将名字连成故事。\n阳光会替你收好每一页。",
      "footerStatus": "通讯连接正常",
      "mapHint": "选择亮起的节点，继续你的探索。",
      "mapStart": "启程处",
      "mapStartIdentifier": "DEPARTURE",
      "mapEnd": "下一站",
      "mapEndIdentifier": "FURTHER AFIELD",
      "mapWatermark": "THE ROAD\nGOES ON.",
      "enterBattle": "进入作战",
      "enterEvent": "进入节点",
      "resumeNode": "继续进入",
      "unavailable": "尚未抵达",
      "blocked": "无法进入",
      "completed": "已完成探索",
      "victoryTitle": "作战结束",
      "victoryBody": "潮声暂息。带上补给，前方还有未尽的旅途。",
      "endingTitle": "寄往明天的信",
      "endingBody": "最后一张明信片留给了自己。\n越过山脊，公路在朝阳中继续延伸。",
      "failureTitle": "被潮声带走的名字",
      "failureBody": "这次旅程已结束。海岸依旧在那里，等待下一次启程。"
    }
  },
  "volcano": {
    "mapsHash": "df3165ff",
    "copy": {
      "brand": "火山假日",
      "brandIdentifier": "INTEGRATED STRATEGIES",
      "expeditionTitle": "云间小憩",
      "expeditionSubtitle": "让蒸汽带走尚未说出口的梦。",
      "sideQuote": "山巅有云，街角有歌。\n假期足够容纳一次远行。",
      "footerStatus": "通讯连接正常",
      "mapHint": "选择亮起的节点，继续你的探索。",
      "mapStart": "假日入口",
      "mapStartIdentifier": "CHECK IN",
      "mapEnd": "云上远方",
      "mapEndIdentifier": "ABOVE THE CLOUDS",
      "mapWatermark": "LET DREAMS\nDRIFT.",
      "enterBattle": "进入作战",
      "enterEvent": "进入节点",
      "resumeNode": "继续进入",
      "unavailable": "尚未抵达",
      "blocked": "无法进入",
      "completed": "已完成探索",
      "victoryTitle": "作战结束",
      "victoryBody": "潮声暂息。带上补给，前方还有未尽的旅途。",
      "endingTitle": "晨雾散去以后",
      "endingBody": "你在温泉小镇的清晨醒来，窗外的云已经越过山顶。\n这一场假日，终于有了轻盈的结尾。",
      "failureTitle": "被潮声带走的名字",
      "failureBody": "这次旅程已结束。海岸依旧在那里，等待下一次启程。"
    }
  },
  "blue": {
    "mapsHash": "9aada495",
    "copy": {
      "brand": "深蓝回响",
      "brandIdentifier": "INTEGRATED STRATEGIES",
      "expeditionTitle": "向深蓝处",
      "expeditionSubtitle": "在潮汐吞没名字之前。",
      "sideQuote": "海洋记得每一个归来的人。\n也记得每一个没有归来的人。",
      "footerStatus": "通讯连接正常",
      "mapHint": "选择亮起的节点，继续你的探索。",
      "mapStart": "登陆点",
      "mapStartIdentifier": "LANDING POINT",
      "mapEnd": "深入未知",
      "mapEndIdentifier": "INTO THE DEPTHS",
      "mapWatermark": "THE SEA\nREMEMBERS.",
      "enterBattle": "进入作战",
      "enterEvent": "进入节点",
      "resumeNode": "继续进入",
      "unavailable": "尚未抵达",
      "blocked": "无法进入",
      "completed": "已完成探索",
      "victoryTitle": "作战结束",
      "victoryBody": "潮声暂息。带上补给，前方还有未尽的旅途。",
      "endingTitle": "灯火，终于抵达",
      "endingBody": "你将信标放在灯塔顶端。深海之中，另一束微光回应了你。\n这并不是故事的终点，但至少今夜，有人能循着灯光回家。",
      "failureTitle": "被潮声带走的名字",
      "failureBody": "这次旅程已结束。海岸依旧在那里，等待下一次启程。"
    }
  }
};
