// STATIC DREAD MONSTER RIG PLAYER v4.2 (30 FPS, S-ВОЛНА, ЦЕПОЧКИ РОДИТЕЛЕЙ, ДИНАМИЧЕСКИЙ СВЕТ, БЕЗ BASE64)

(function() {

const STAGE_W = 640, STAGE_H = 920;

const mutFxBuffers = {};

const state = { eyeStates: {}, dripPools: {}, sporePools: {}, particles: [] };

window.MONSTER_DATABASE = {
  "version": "4.2-monster",
  "updatedAt": "2026-12-13T07:21:08.907Z",
  "characters": {
    "slot_1796800517022": {
      "id": "slot_1796800517022",
      "name": "9. Монстр 9",
      "fileHint": "Противогаз 1.png",
      "assignedDoorId": "door_23",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "leftArm",
        "x": 475,
        "y": 744,
        "glowRadius": 155,
        "bgLightRadius": 520,
        "intensity": 110,
        "dustRadius": 58,
        "dustCount": 18,
        "flickerSpeed": 100
      },
      "placements": {
        "rig_editor": {
          "offsetX": 0,
          "offsetY": 0,
          "scale": 1,
          "flipX": true,
          "shadowDepth": 0,
          "customBgHint": ""
        },
        "peephole": {
          "offsetX": 0,
          "offsetY": 60,
          "scale": 1.08,
          "flipX": false,
          "shadowDepth": 35,
          "customBgHint": "события/глазок 2.jpg"
        },
        "door_peek": {
          "offsetX": 0,
          "offsetY": 45,
          "scale": 0.92,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "hallway": {
          "offsetX": -201,
          "offsetY": 75,
          "scale": 1.01,
          "flipX": false,
          "shadowDepth": 25,
          "customBgHint": "глазок 2.jpg"
        },
        "apartment": {
          "offsetX": 0,
          "offsetY": 35,
          "scale": 0.9,
          "flipX": false,
          "shadowDepth": 20,
          "customBgHint": "вход.jpg"
        }
      },
      "doorPlacementsByDoorId": {
        "door_23": {
          "offsetX": 0,
          "offsetY": 45,
          "scale": 0.92,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        }
      },
      "doorPlacement": {
        "offsetX": 0,
        "offsetY": 45,
        "scale": 0.92,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      },
      "views": {
        "front": {
          "fileHint": "Противогаз 1.png",
          "crops": {
            "head": {
              "x1": 0.11,
              "y1": 0.03,
              "x2": 0.298,
              "y2": 0.355
            },
            "head_happy": {
              "x1": 0.281,
              "y1": 0.526,
              "x2": 0.438,
              "y2": 0.851
            },
            "head_angry": {
              "x1": 0.285,
              "y1": 0.06,
              "x2": 0.442,
              "y2": 0.38
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.681,
              "y2": 0.504
            },
            "rightArm": {
              "x1": 0.092,
              "y1": 0.39,
              "x2": 0.22,
              "y2": 0.79
            },
            "leftArm": {
              "x1": 0.708,
              "y1": 0.115,
              "x2": 0.825,
              "y2": 0.887
            },
            "legs": {
              "x1": 0.466,
              "y1": 0.492,
              "x2": 0.678,
              "y2": 0.981
            },
            "prop": {
              "x1": 0.837,
              "y1": 0.139,
              "x2": 0.977,
              "y2": 0.747
            }
          },
          "parts": {
            "head": {
              "x": 340,
              "y": 233,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 340,
              "y": 233,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 340,
              "y": 240,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "torso": {
              "x": 335,
              "y": 467,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.85
            },
            "rightArm": {
              "x": 255,
              "y": 263,
              "rot": 12,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 447,
              "y": 313,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 338,
              "y": 862,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 593,
              "y": 432,
              "rot": 118,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "mutations": [],
          "usePropLayer": true,
          "propPendulumSwing": false,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": true,
          "propBehindTorso": true,
          "rightArmInFrontOfTorso": true,
          "useThreeEmotions": true,
          "altViewMode": "segmented_sheet"
        },
        "side": {
          "fileHint": "",
          "crops": {
            "head": {
              "x1": 0.11,
              "y1": 0.03,
              "x2": 0.298,
              "y2": 0.355
            },
            "head_happy": {
              "x1": 0.298,
              "y1": 0.03,
              "x2": 0.455,
              "y2": 0.355
            },
            "head_angry": {
              "x1": 0.298,
              "y1": 0.36,
              "x2": 0.455,
              "y2": 0.68
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.622,
              "y2": 0.482
            },
            "rightArm": {
              "x1": 0.092,
              "y1": 0.39,
              "x2": 0.22,
              "y2": 0.79
            },
            "leftArm": {
              "x1": 0.722,
              "y1": 0.115,
              "x2": 0.825,
              "y2": 0.562
            },
            "legs": {
              "x1": 0.412,
              "y1": 0.492,
              "x2": 0.59,
              "y2": 0.975
            },
            "prop": {
              "x1": 0.695,
              "y1": 0.535,
              "x2": 0.848,
              "y2": 0.89
            }
          },
          "parts": {
            "head": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "torso": {
              "x": 329,
              "y": 456,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.85
            },
            "rightArm": {
              "x": 265,
              "y": 252,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 433,
              "y": 262,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 338,
              "y": 862,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 449,
              "y": 567,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "mutations": [],
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": true,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        },
        "back": {
          "fileHint": "",
          "crops": {
            "head": {
              "x1": 0.11,
              "y1": 0.03,
              "x2": 0.298,
              "y2": 0.355
            },
            "head_happy": {
              "x1": 0.298,
              "y1": 0.03,
              "x2": 0.455,
              "y2": 0.355
            },
            "head_angry": {
              "x1": 0.298,
              "y1": 0.36,
              "x2": 0.455,
              "y2": 0.68
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.622,
              "y2": 0.482
            },
            "rightArm": {
              "x1": 0.092,
              "y1": 0.39,
              "x2": 0.22,
              "y2": 0.79
            },
            "leftArm": {
              "x1": 0.722,
              "y1": 0.115,
              "x2": 0.825,
              "y2": 0.562
            },
            "legs": {
              "x1": 0.412,
              "y1": 0.492,
              "x2": 0.59,
              "y2": 0.975
            },
            "prop": {
              "x1": 0.695,
              "y1": 0.535,
              "x2": 0.848,
              "y2": 0.89
            }
          },
          "parts": {
            "head": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "torso": {
              "x": 329,
              "y": 456,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.85
            },
            "rightArm": {
              "x": 265,
              "y": 252,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 433,
              "y": 262,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 338,
              "y": 862,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 449,
              "y": 567,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "mutations": [],
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      },
      "members": [
        {
          "id": "slot_1796800517022",
          "name": "Монстр 9",
          "visible": true,
          "sceneOffset": {
            "x": 280,
            "y": 220,
            "scale": 1.44,
            "zOrder": 10,
            "flipX": true
          },
          "config": {
            "presetType": "lantern6",
            "bgMode": "auto",
            "bgThreshold": 32,
            "showLightGizmo": true,
            "views": {
              "front": {
                "fileHint": "Противогаз 1.png",
                "crops": {
                  "head": {
                    "x1": 0.11,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.355
                  },
                  "head_happy": {
                    "x1": 0.281,
                    "y1": 0.526,
                    "x2": 0.438,
                    "y2": 0.851
                  },
                  "head_angry": {
                    "x1": 0.285,
                    "y1": 0.06,
                    "x2": 0.442,
                    "y2": 0.38
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.681,
                    "y2": 0.504
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.708,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.887
                  },
                  "legs": {
                    "x1": 0.466,
                    "y1": 0.492,
                    "x2": 0.678,
                    "y2": 0.981
                  },
                  "prop": {
                    "x1": 0.837,
                    "y1": 0.139,
                    "x2": 0.977,
                    "y2": 0.747
                  }
                },
                "parts": {
                  "head": {
                    "x": 340,
                    "y": 233,
                    "rot": 0,
                    "scale": 0.88,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 340,
                    "y": 233,
                    "rot": 0,
                    "scale": 0.88,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 340,
                    "y": 240,
                    "rot": 0,
                    "scale": 0.88,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 335,
                    "y": 467,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 255,
                    "y": 263,
                    "rot": 12,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 447,
                    "y": 313,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 338,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 593,
                    "y": 432,
                    "rot": 118,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": false,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "propBehindTorso": true,
                "rightArmInFrontOfTorso": true,
                "useThreeEmotions": true,
                "altViewMode": "segmented_sheet"
              },
              "side": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.11,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.355
                  },
                  "head_happy": {
                    "x1": 0.298,
                    "y1": 0.03,
                    "x2": 0.455,
                    "y2": 0.355
                  },
                  "head_angry": {
                    "x1": 0.298,
                    "y1": 0.36,
                    "x2": 0.455,
                    "y2": 0.68
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.622,
                    "y2": 0.482
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.722,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.562
                  },
                  "legs": {
                    "x1": 0.412,
                    "y1": 0.492,
                    "x2": 0.59,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.695,
                    "y1": 0.535,
                    "x2": 0.848,
                    "y2": 0.89
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 265,
                    "y": 252,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 433,
                    "y": 262,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 338,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 449,
                    "y": 567,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": true,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              },
              "back": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.11,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.355
                  },
                  "head_happy": {
                    "x1": 0.298,
                    "y1": 0.03,
                    "x2": 0.455,
                    "y2": 0.355
                  },
                  "head_angry": {
                    "x1": 0.298,
                    "y1": 0.36,
                    "x2": 0.455,
                    "y2": 0.68
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.622,
                    "y2": 0.482
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.722,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.562
                  },
                  "legs": {
                    "x1": 0.412,
                    "y1": 0.492,
                    "x2": 0.59,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.695,
                    "y1": 0.535,
                    "x2": 0.848,
                    "y2": 0.89
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 265,
                    "y": 252,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 433,
                    "y": 262,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 338,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 449,
                    "y": 567,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": true,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": false,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              }
            },
            "crops": {
              "head": {
                "x1": 0.11,
                "y1": 0.03,
                "x2": 0.298,
                "y2": 0.355
              },
              "head_happy": {
                "x1": 0.281,
                "y1": 0.526,
                "x2": 0.438,
                "y2": 0.851
              },
              "head_angry": {
                "x1": 0.285,
                "y1": 0.06,
                "x2": 0.442,
                "y2": 0.38
              },
              "torso": {
                "x1": 0.462,
                "y1": 0.04,
                "x2": 0.681,
                "y2": 0.504
              },
              "rightArm": {
                "x1": 0.092,
                "y1": 0.39,
                "x2": 0.22,
                "y2": 0.79
              },
              "leftArm": {
                "x1": 0.708,
                "y1": 0.115,
                "x2": 0.825,
                "y2": 0.887
              },
              "legs": {
                "x1": 0.466,
                "y1": 0.492,
                "x2": 0.678,
                "y2": 0.981
              },
              "prop": {
                "x1": 0.837,
                "y1": 0.139,
                "x2": 0.977,
                "y2": 0.747
              }
            },
            "parts": {
              "head": {
                "x": 340,
                "y": 233,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_happy": {
                "x": 340,
                "y": 233,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_angry": {
                "x": 340,
                "y": 240,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "torso": {
                "x": 335,
                "y": 467,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.85
              },
              "rightArm": {
                "x": 255,
                "y": 263,
                "rot": 12,
                "scale": 1,
                "pivotX": 0.55,
                "pivotY": 0.1
              },
              "leftArm": {
                "x": 447,
                "y": 313,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.45,
                "pivotY": 0.1
              },
              "legs": {
                "x": 338,
                "y": 862,
                "rot": 0,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.92
              },
              "prop": {
                "x": 593,
                "y": 432,
                "rot": 118,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.06
              }
            },
            "usePropLayer": true,
            "propPendulumSwing": true,
            "leftArmInFrontOfTorso": true,
            "rightArmInFrontOfTorso": true,
            "useThreeEmotions": true,
            "altViewMode": "segmented_sheet",
            "light": {
              "attachTo": "leftArm",
              "x": 475,
              "y": 744,
              "glowRadius": 155,
              "bgLightRadius": 520,
              "intensity": 110,
              "dustRadius": 58,
              "dustCount": 18,
              "flickerSpeed": 100
            },
            "assignedDoorId": "door_23",
            "placements": {
              "rig_editor": {
                "offsetX": 0,
                "offsetY": 0,
                "scale": 1,
                "flipX": true,
                "shadowDepth": 0,
                "customBgHint": ""
              },
              "peephole": {
                "offsetX": 0,
                "offsetY": 60,
                "scale": 1.08,
                "flipX": false,
                "shadowDepth": 35,
                "customBgHint": "события/глазок 2.jpg"
              },
              "door_peek": {
                "offsetX": 0,
                "offsetY": 45,
                "scale": 0.92,
                "flipX": true,
                "shadowDepth": 65,
                "customBgHint": ""
              },
              "hallway": {
                "offsetX": -201,
                "offsetY": 75,
                "scale": 1.01,
                "flipX": false,
                "shadowDepth": 25,
                "customBgHint": "глазок 2.jpg"
              },
              "apartment": {
                "offsetX": 0,
                "offsetY": 35,
                "scale": 0.9,
                "flipX": false,
                "shadowDepth": 20,
                "customBgHint": "вход.jpg"
              }
            },
            "doorPlacement": {
              "offsetX": 0,
              "offsetY": 45,
              "scale": 0.92,
              "flipX": true,
              "shadowDepth": 65,
              "customBgHint": ""
            },
            "fileHint": "Противогаз 1.png",
            "doorPlacementsByDoorId": {
              "door_23": {
                "offsetX": 0,
                "offsetY": 45,
                "scale": 0.92,
                "flipX": true,
                "shadowDepth": 65,
                "customBgHint": ""
              }
            }
          },
          "sceneOffsetsByContext": {
            "rig_editor": {
              "x": 280,
              "y": 220,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            },
            "hallway": {
              "x": 800,
              "y": 291,
              "scale": 1.46,
              "zOrder": 10,
              "flipX": true
            },
            "apartment": {
              "x": 245,
              "y": 224,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            },
            "peephole": {
              "x": 280,
              "y": 220,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            }
          },
          "sceneOffsetsByDoorId": {
            "door_23": {
              "x": 280,
              "y": 220,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            }
          },
          "animMode": "talk",
          "emotion": "angry"
        },
        {
          "id": "mem_ztjse_iuc",
          "name": "Напарник 2",
          "visible": true,
          "sceneOffset": {
            "x": 134,
            "y": -4,
            "scale": 1.14,
            "zOrder": 6,
            "flipX": false
          },
          "config": {
            "presetType": "lantern6",
            "bgMode": "none",
            "bgThreshold": 34,
            "showLightGizmo": true,
            "views": {
              "front": {
                "fileHint": "Противогаз 2.png",
                "crops": {
                  "head": {
                    "x1": 0.158,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.384
                  },
                  "head_happy": {
                    "x1": 0.271,
                    "y1": 0.526,
                    "x2": 0.411,
                    "y2": 0.851
                  },
                  "head_angry": {
                    "x1": 0.306,
                    "y1": 0.052,
                    "x2": 0.463,
                    "y2": 0.389
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.649,
                    "y2": 0.494
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.722,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.562
                  },
                  "legs": {
                    "x1": 0.412,
                    "y1": 0.492,
                    "x2": 0.59,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.695,
                    "y1": 0.535,
                    "x2": 0.848,
                    "y2": 0.89
                  }
                },
                "parts": {
                  "head": {
                    "x": -86,
                    "y": 310,
                    "rot": 0,
                    "scale": 0.92,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": -86,
                    "y": 310,
                    "rot": 0,
                    "scale": 0.92,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": -84,
                    "y": 310,
                    "rot": 0,
                    "scale": 0.92,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": -98,
                    "y": 516,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": -176,
                    "y": 323,
                    "rot": 10,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 20,
                    "y": 331,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": -97,
                    "y": 935,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 32,
                    "y": 636,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": true,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "rightArmInFrontOfTorso": true,
                "useThreeEmotions": true,
                "altViewMode": "segmented_sheet"
              },
              "side": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.125,
                    "y1": 0.035,
                    "x2": 0.285,
                    "y2": 0.365
                  },
                  "head_happy": {
                    "x1": 0.288,
                    "y1": 0.035,
                    "x2": 0.445,
                    "y2": 0.365
                  },
                  "head_angry": {
                    "x1": 0.288,
                    "y1": 0.37,
                    "x2": 0.445,
                    "y2": 0.685
                  },
                  "torso": {
                    "x1": 0.45,
                    "y1": 0.04,
                    "x2": 0.625,
                    "y2": 0.49
                  },
                  "rightArm": {
                    "x1": 0.085,
                    "y1": 0.385,
                    "x2": 0.225,
                    "y2": 0.82
                  },
                  "leftArm": {
                    "x1": 0.635,
                    "y1": 0.085,
                    "x2": 0.845,
                    "y2": 0.64
                  },
                  "legs": {
                    "x1": 0.415,
                    "y1": 0.48,
                    "x2": 0.6,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.66,
                    "y1": 0.33,
                    "x2": 0.77,
                    "y2": 0.63
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 258,
                    "y": 252,
                    "rot": -3,
                    "scale": 1,
                    "pivotX": 0.48,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 412,
                    "y": 256,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.68,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 334,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 385,
                    "y": 470,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.5
                  }
                },
                "mutations": [],
                "usePropLayer": false,
                "propPendulumSwing": false,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              },
              "back": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.125,
                    "y1": 0.035,
                    "x2": 0.285,
                    "y2": 0.365
                  },
                  "head_happy": {
                    "x1": 0.288,
                    "y1": 0.035,
                    "x2": 0.445,
                    "y2": 0.365
                  },
                  "head_angry": {
                    "x1": 0.288,
                    "y1": 0.37,
                    "x2": 0.445,
                    "y2": 0.685
                  },
                  "torso": {
                    "x1": 0.45,
                    "y1": 0.04,
                    "x2": 0.625,
                    "y2": 0.49
                  },
                  "rightArm": {
                    "x1": 0.085,
                    "y1": 0.385,
                    "x2": 0.225,
                    "y2": 0.82
                  },
                  "leftArm": {
                    "x1": 0.635,
                    "y1": 0.085,
                    "x2": 0.845,
                    "y2": 0.64
                  },
                  "legs": {
                    "x1": 0.415,
                    "y1": 0.48,
                    "x2": 0.6,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.66,
                    "y1": 0.33,
                    "x2": 0.77,
                    "y2": 0.63
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 258,
                    "y": 252,
                    "rot": -3,
                    "scale": 1,
                    "pivotX": 0.48,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 412,
                    "y": 256,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.68,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 334,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 385,
                    "y": 470,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.5
                  }
                },
                "mutations": [],
                "usePropLayer": false,
                "propPendulumSwing": false,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": false,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              }
            },
            "crops": {
              "head": {
                "x1": 0.158,
                "y1": 0.03,
                "x2": 0.298,
                "y2": 0.384
              },
              "head_happy": {
                "x1": 0.271,
                "y1": 0.526,
                "x2": 0.411,
                "y2": 0.851
              },
              "head_angry": {
                "x1": 0.306,
                "y1": 0.052,
                "x2": 0.463,
                "y2": 0.389
              },
              "torso": {
                "x1": 0.462,
                "y1": 0.04,
                "x2": 0.649,
                "y2": 0.494
              },
              "rightArm": {
                "x1": 0.092,
                "y1": 0.39,
                "x2": 0.22,
                "y2": 0.79
              },
              "leftArm": {
                "x1": 0.722,
                "y1": 0.115,
                "x2": 0.825,
                "y2": 0.562
              },
              "legs": {
                "x1": 0.412,
                "y1": 0.492,
                "x2": 0.59,
                "y2": 0.975
              },
              "prop": {
                "x1": 0.695,
                "y1": 0.535,
                "x2": 0.848,
                "y2": 0.89
              }
            },
            "parts": {
              "head": {
                "x": -86,
                "y": 310,
                "rot": 0,
                "scale": 0.92,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_happy": {
                "x": -86,
                "y": 310,
                "rot": 0,
                "scale": 0.92,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_angry": {
                "x": -84,
                "y": 310,
                "rot": 0,
                "scale": 0.92,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "torso": {
                "x": -98,
                "y": 516,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.85
              },
              "rightArm": {
                "x": -176,
                "y": 323,
                "rot": 10,
                "scale": 1,
                "pivotX": 0.55,
                "pivotY": 0.1
              },
              "leftArm": {
                "x": 20,
                "y": 331,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.45,
                "pivotY": 0.1
              },
              "legs": {
                "x": -97,
                "y": 935,
                "rot": 0,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.92
              },
              "prop": {
                "x": 32,
                "y": 636,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.06
              }
            },
            "usePropLayer": false,
            "propPendulumSwing": false,
            "leftArmInFrontOfTorso": true,
            "rightArmInFrontOfTorso": true,
            "useThreeEmotions": true,
            "altViewMode": "segmented_sheet",
            "light": {
              "attachTo": "prop",
              "x": 365,
              "y": 723,
              "glowRadius": 155,
              "bgLightRadius": 220,
              "intensity": 0,
              "dustRadius": 58,
              "dustCount": 18,
              "flickerSpeed": 100
            },
            "assignedDoorId": "door_19",
            "placements": {
              "rig_editor": {
                "offsetX": 0,
                "offsetY": 0,
                "scale": 1,
                "flipX": false,
                "shadowDepth": 0,
                "customBgHint": ""
              },
              "peephole": {
                "offsetX": 0,
                "offsetY": 60,
                "scale": 1.08,
                "flipX": false,
                "shadowDepth": 35,
                "customBgHint": "события/глазок 2.jpg"
              },
              "door_peek": {
                "offsetX": 0,
                "offsetY": 45,
                "scale": 0.92,
                "flipX": false,
                "shadowDepth": 65,
                "customBgHint": ""
              },
              "hallway": {
                "offsetX": 0,
                "offsetY": 30,
                "scale": 0.86,
                "flipX": false,
                "shadowDepth": 25,
                "customBgHint": "события/подъезд 1/1.jpg"
              },
              "apartment": {
                "offsetX": 0,
                "offsetY": 35,
                "scale": 0.9,
                "flipX": false,
                "shadowDepth": 20,
                "customBgHint": ""
              }
            },
            "doorPlacement": {
              "offsetX": 0,
              "offsetY": 45,
              "scale": 0.92,
              "flipX": false,
              "shadowDepth": 65
            },
            "fileHint": "Противогаз 2.png",
            "doorPlacementsByDoorId": {}
          },
          "sceneOffsetsByContext": {
            "rig_editor": {
              "x": 134,
              "y": -4,
              "scale": 1.14,
              "zOrder": 6,
              "flipX": false
            },
            "hallway": {
              "x": 743,
              "y": 139,
              "scale": 1.34,
              "zOrder": 6,
              "flipX": false
            },
            "apartment": {
              "x": 97,
              "y": 102,
              "scale": 1.32,
              "zOrder": 6,
              "flipX": false
            },
            "peephole": {
              "x": 134,
              "y": -4,
              "scale": 1.14,
              "zOrder": 6,
              "flipX": false
            }
          },
          "sceneOffsetsByDoorId": {
            "door_23": {
              "x": 134,
              "y": -4,
              "scale": 1.14,
              "zOrder": 6,
              "flipX": false
            }
          },
          "animMode": "talk",
          "emotion": "angry"
        }
      ]
    }
  },
  "scenes": {
    "slot_1796800517022": {
      "id": "slot_1796800517022",
      "name": "9. Монстр 9",
      "fileHint": "Противогаз 1.png",
      "assignedDoorId": "door_23",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "leftArm",
        "x": 475,
        "y": 744,
        "glowRadius": 155,
        "bgLightRadius": 520,
        "intensity": 110,
        "dustRadius": 58,
        "dustCount": 18,
        "flickerSpeed": 100
      },
      "placements": {
        "rig_editor": {
          "offsetX": 0,
          "offsetY": 0,
          "scale": 1,
          "flipX": true,
          "shadowDepth": 0,
          "customBgHint": ""
        },
        "peephole": {
          "offsetX": 0,
          "offsetY": 60,
          "scale": 1.08,
          "flipX": false,
          "shadowDepth": 35,
          "customBgHint": "события/глазок 2.jpg"
        },
        "door_peek": {
          "offsetX": 0,
          "offsetY": 45,
          "scale": 0.92,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "hallway": {
          "offsetX": -201,
          "offsetY": 75,
          "scale": 1.01,
          "flipX": false,
          "shadowDepth": 25,
          "customBgHint": "глазок 2.jpg"
        },
        "apartment": {
          "offsetX": 0,
          "offsetY": 35,
          "scale": 0.9,
          "flipX": false,
          "shadowDepth": 20,
          "customBgHint": "вход.jpg"
        }
      },
      "doorPlacementsByDoorId": {
        "door_23": {
          "offsetX": 0,
          "offsetY": 45,
          "scale": 0.92,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        }
      },
      "doorPlacement": {
        "offsetX": 0,
        "offsetY": 45,
        "scale": 0.92,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      },
      "views": {
        "front": {
          "fileHint": "Противогаз 1.png",
          "crops": {
            "head": {
              "x1": 0.11,
              "y1": 0.03,
              "x2": 0.298,
              "y2": 0.355
            },
            "head_happy": {
              "x1": 0.281,
              "y1": 0.526,
              "x2": 0.438,
              "y2": 0.851
            },
            "head_angry": {
              "x1": 0.285,
              "y1": 0.06,
              "x2": 0.442,
              "y2": 0.38
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.681,
              "y2": 0.504
            },
            "rightArm": {
              "x1": 0.092,
              "y1": 0.39,
              "x2": 0.22,
              "y2": 0.79
            },
            "leftArm": {
              "x1": 0.708,
              "y1": 0.115,
              "x2": 0.825,
              "y2": 0.887
            },
            "legs": {
              "x1": 0.466,
              "y1": 0.492,
              "x2": 0.678,
              "y2": 0.981
            },
            "prop": {
              "x1": 0.837,
              "y1": 0.139,
              "x2": 0.977,
              "y2": 0.747
            }
          },
          "parts": {
            "head": {
              "x": 340,
              "y": 233,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 340,
              "y": 233,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 340,
              "y": 240,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "torso": {
              "x": 335,
              "y": 467,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.85
            },
            "rightArm": {
              "x": 255,
              "y": 263,
              "rot": 12,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 447,
              "y": 313,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 338,
              "y": 862,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 593,
              "y": 432,
              "rot": 118,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "mutations": [],
          "usePropLayer": true,
          "propPendulumSwing": false,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": true,
          "propBehindTorso": true,
          "rightArmInFrontOfTorso": true,
          "useThreeEmotions": true,
          "altViewMode": "segmented_sheet"
        },
        "side": {
          "fileHint": "",
          "crops": {
            "head": {
              "x1": 0.11,
              "y1": 0.03,
              "x2": 0.298,
              "y2": 0.355
            },
            "head_happy": {
              "x1": 0.298,
              "y1": 0.03,
              "x2": 0.455,
              "y2": 0.355
            },
            "head_angry": {
              "x1": 0.298,
              "y1": 0.36,
              "x2": 0.455,
              "y2": 0.68
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.622,
              "y2": 0.482
            },
            "rightArm": {
              "x1": 0.092,
              "y1": 0.39,
              "x2": 0.22,
              "y2": 0.79
            },
            "leftArm": {
              "x1": 0.722,
              "y1": 0.115,
              "x2": 0.825,
              "y2": 0.562
            },
            "legs": {
              "x1": 0.412,
              "y1": 0.492,
              "x2": 0.59,
              "y2": 0.975
            },
            "prop": {
              "x1": 0.695,
              "y1": 0.535,
              "x2": 0.848,
              "y2": 0.89
            }
          },
          "parts": {
            "head": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "torso": {
              "x": 329,
              "y": 456,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.85
            },
            "rightArm": {
              "x": 265,
              "y": 252,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 433,
              "y": 262,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 338,
              "y": 862,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 449,
              "y": 567,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "mutations": [],
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": true,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        },
        "back": {
          "fileHint": "",
          "crops": {
            "head": {
              "x1": 0.11,
              "y1": 0.03,
              "x2": 0.298,
              "y2": 0.355
            },
            "head_happy": {
              "x1": 0.298,
              "y1": 0.03,
              "x2": 0.455,
              "y2": 0.355
            },
            "head_angry": {
              "x1": 0.298,
              "y1": 0.36,
              "x2": 0.455,
              "y2": 0.68
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.622,
              "y2": 0.482
            },
            "rightArm": {
              "x1": 0.092,
              "y1": 0.39,
              "x2": 0.22,
              "y2": 0.79
            },
            "leftArm": {
              "x1": 0.722,
              "y1": 0.115,
              "x2": 0.825,
              "y2": 0.562
            },
            "legs": {
              "x1": 0.412,
              "y1": 0.492,
              "x2": 0.59,
              "y2": 0.975
            },
            "prop": {
              "x1": 0.695,
              "y1": 0.535,
              "x2": 0.848,
              "y2": 0.89
            }
          },
          "parts": {
            "head": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "torso": {
              "x": 329,
              "y": 456,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.85
            },
            "rightArm": {
              "x": 265,
              "y": 252,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 433,
              "y": 262,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 338,
              "y": 862,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 449,
              "y": 567,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "mutations": [],
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      },
      "members": [
        {
          "id": "slot_1796800517022",
          "name": "Монстр 9",
          "visible": true,
          "sceneOffset": {
            "x": 280,
            "y": 220,
            "scale": 1.44,
            "zOrder": 10,
            "flipX": true
          },
          "config": {
            "presetType": "lantern6",
            "bgMode": "auto",
            "bgThreshold": 32,
            "showLightGizmo": true,
            "views": {
              "front": {
                "fileHint": "Противогаз 1.png",
                "crops": {
                  "head": {
                    "x1": 0.11,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.355
                  },
                  "head_happy": {
                    "x1": 0.281,
                    "y1": 0.526,
                    "x2": 0.438,
                    "y2": 0.851
                  },
                  "head_angry": {
                    "x1": 0.285,
                    "y1": 0.06,
                    "x2": 0.442,
                    "y2": 0.38
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.681,
                    "y2": 0.504
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.708,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.887
                  },
                  "legs": {
                    "x1": 0.466,
                    "y1": 0.492,
                    "x2": 0.678,
                    "y2": 0.981
                  },
                  "prop": {
                    "x1": 0.837,
                    "y1": 0.139,
                    "x2": 0.977,
                    "y2": 0.747
                  }
                },
                "parts": {
                  "head": {
                    "x": 340,
                    "y": 233,
                    "rot": 0,
                    "scale": 0.88,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 340,
                    "y": 233,
                    "rot": 0,
                    "scale": 0.88,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 340,
                    "y": 240,
                    "rot": 0,
                    "scale": 0.88,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 335,
                    "y": 467,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 255,
                    "y": 263,
                    "rot": 12,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 447,
                    "y": 313,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 338,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 593,
                    "y": 432,
                    "rot": 118,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": false,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "propBehindTorso": true,
                "rightArmInFrontOfTorso": true,
                "useThreeEmotions": true,
                "altViewMode": "segmented_sheet"
              },
              "side": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.11,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.355
                  },
                  "head_happy": {
                    "x1": 0.298,
                    "y1": 0.03,
                    "x2": 0.455,
                    "y2": 0.355
                  },
                  "head_angry": {
                    "x1": 0.298,
                    "y1": 0.36,
                    "x2": 0.455,
                    "y2": 0.68
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.622,
                    "y2": 0.482
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.722,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.562
                  },
                  "legs": {
                    "x1": 0.412,
                    "y1": 0.492,
                    "x2": 0.59,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.695,
                    "y1": 0.535,
                    "x2": 0.848,
                    "y2": 0.89
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 265,
                    "y": 252,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 433,
                    "y": 262,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 338,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 449,
                    "y": 567,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": true,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              },
              "back": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.11,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.355
                  },
                  "head_happy": {
                    "x1": 0.298,
                    "y1": 0.03,
                    "x2": 0.455,
                    "y2": 0.355
                  },
                  "head_angry": {
                    "x1": 0.298,
                    "y1": 0.36,
                    "x2": 0.455,
                    "y2": 0.68
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.622,
                    "y2": 0.482
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.722,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.562
                  },
                  "legs": {
                    "x1": 0.412,
                    "y1": 0.492,
                    "x2": 0.59,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.695,
                    "y1": 0.535,
                    "x2": 0.848,
                    "y2": 0.89
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 265,
                    "y": 252,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 433,
                    "y": 262,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 338,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 449,
                    "y": 567,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": true,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": false,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              }
            },
            "crops": {
              "head": {
                "x1": 0.11,
                "y1": 0.03,
                "x2": 0.298,
                "y2": 0.355
              },
              "head_happy": {
                "x1": 0.281,
                "y1": 0.526,
                "x2": 0.438,
                "y2": 0.851
              },
              "head_angry": {
                "x1": 0.285,
                "y1": 0.06,
                "x2": 0.442,
                "y2": 0.38
              },
              "torso": {
                "x1": 0.462,
                "y1": 0.04,
                "x2": 0.681,
                "y2": 0.504
              },
              "rightArm": {
                "x1": 0.092,
                "y1": 0.39,
                "x2": 0.22,
                "y2": 0.79
              },
              "leftArm": {
                "x1": 0.708,
                "y1": 0.115,
                "x2": 0.825,
                "y2": 0.887
              },
              "legs": {
                "x1": 0.466,
                "y1": 0.492,
                "x2": 0.678,
                "y2": 0.981
              },
              "prop": {
                "x1": 0.837,
                "y1": 0.139,
                "x2": 0.977,
                "y2": 0.747
              }
            },
            "parts": {
              "head": {
                "x": 340,
                "y": 233,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_happy": {
                "x": 340,
                "y": 233,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_angry": {
                "x": 340,
                "y": 240,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "torso": {
                "x": 335,
                "y": 467,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.85
              },
              "rightArm": {
                "x": 255,
                "y": 263,
                "rot": 12,
                "scale": 1,
                "pivotX": 0.55,
                "pivotY": 0.1
              },
              "leftArm": {
                "x": 447,
                "y": 313,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.45,
                "pivotY": 0.1
              },
              "legs": {
                "x": 338,
                "y": 862,
                "rot": 0,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.92
              },
              "prop": {
                "x": 593,
                "y": 432,
                "rot": 118,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.06
              }
            },
            "usePropLayer": true,
            "propPendulumSwing": true,
            "leftArmInFrontOfTorso": true,
            "rightArmInFrontOfTorso": true,
            "useThreeEmotions": true,
            "altViewMode": "segmented_sheet",
            "light": {
              "attachTo": "leftArm",
              "x": 475,
              "y": 744,
              "glowRadius": 155,
              "bgLightRadius": 520,
              "intensity": 110,
              "dustRadius": 58,
              "dustCount": 18,
              "flickerSpeed": 100
            },
            "assignedDoorId": "door_23",
            "placements": {
              "rig_editor": {
                "offsetX": 0,
                "offsetY": 0,
                "scale": 1,
                "flipX": true,
                "shadowDepth": 0,
                "customBgHint": ""
              },
              "peephole": {
                "offsetX": 0,
                "offsetY": 60,
                "scale": 1.08,
                "flipX": false,
                "shadowDepth": 35,
                "customBgHint": "события/глазок 2.jpg"
              },
              "door_peek": {
                "offsetX": 0,
                "offsetY": 45,
                "scale": 0.92,
                "flipX": true,
                "shadowDepth": 65,
                "customBgHint": ""
              },
              "hallway": {
                "offsetX": -201,
                "offsetY": 75,
                "scale": 1.01,
                "flipX": false,
                "shadowDepth": 25,
                "customBgHint": "глазок 2.jpg"
              },
              "apartment": {
                "offsetX": 0,
                "offsetY": 35,
                "scale": 0.9,
                "flipX": false,
                "shadowDepth": 20,
                "customBgHint": "вход.jpg"
              }
            },
            "doorPlacement": {
              "offsetX": 0,
              "offsetY": 45,
              "scale": 0.92,
              "flipX": true,
              "shadowDepth": 65,
              "customBgHint": ""
            },
            "fileHint": "Противогаз 1.png",
            "doorPlacementsByDoorId": {
              "door_23": {
                "offsetX": 0,
                "offsetY": 45,
                "scale": 0.92,
                "flipX": true,
                "shadowDepth": 65,
                "customBgHint": ""
              }
            }
          },
          "sceneOffsetsByContext": {
            "rig_editor": {
              "x": 280,
              "y": 220,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            },
            "hallway": {
              "x": 800,
              "y": 291,
              "scale": 1.46,
              "zOrder": 10,
              "flipX": true
            },
            "apartment": {
              "x": 245,
              "y": 224,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            },
            "peephole": {
              "x": 280,
              "y": 220,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            }
          },
          "sceneOffsetsByDoorId": {
            "door_23": {
              "x": 280,
              "y": 220,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            }
          },
          "animMode": "talk",
          "emotion": "angry"
        },
        {
          "id": "mem_ztjse_iuc",
          "name": "Напарник 2",
          "visible": true,
          "sceneOffset": {
            "x": 134,
            "y": -4,
            "scale": 1.14,
            "zOrder": 6,
            "flipX": false
          },
          "config": {
            "presetType": "lantern6",
            "bgMode": "none",
            "bgThreshold": 34,
            "showLightGizmo": true,
            "views": {
              "front": {
                "fileHint": "Противогаз 2.png",
                "crops": {
                  "head": {
                    "x1": 0.158,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.384
                  },
                  "head_happy": {
                    "x1": 0.271,
                    "y1": 0.526,
                    "x2": 0.411,
                    "y2": 0.851
                  },
                  "head_angry": {
                    "x1": 0.306,
                    "y1": 0.052,
                    "x2": 0.463,
                    "y2": 0.389
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.649,
                    "y2": 0.494
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.722,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.562
                  },
                  "legs": {
                    "x1": 0.412,
                    "y1": 0.492,
                    "x2": 0.59,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.695,
                    "y1": 0.535,
                    "x2": 0.848,
                    "y2": 0.89
                  }
                },
                "parts": {
                  "head": {
                    "x": -86,
                    "y": 310,
                    "rot": 0,
                    "scale": 0.92,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": -86,
                    "y": 310,
                    "rot": 0,
                    "scale": 0.92,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": -84,
                    "y": 310,
                    "rot": 0,
                    "scale": 0.92,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": -98,
                    "y": 516,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": -176,
                    "y": 323,
                    "rot": 10,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 20,
                    "y": 331,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": -97,
                    "y": 935,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 32,
                    "y": 636,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": true,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "rightArmInFrontOfTorso": true,
                "useThreeEmotions": true,
                "altViewMode": "segmented_sheet"
              },
              "side": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.125,
                    "y1": 0.035,
                    "x2": 0.285,
                    "y2": 0.365
                  },
                  "head_happy": {
                    "x1": 0.288,
                    "y1": 0.035,
                    "x2": 0.445,
                    "y2": 0.365
                  },
                  "head_angry": {
                    "x1": 0.288,
                    "y1": 0.37,
                    "x2": 0.445,
                    "y2": 0.685
                  },
                  "torso": {
                    "x1": 0.45,
                    "y1": 0.04,
                    "x2": 0.625,
                    "y2": 0.49
                  },
                  "rightArm": {
                    "x1": 0.085,
                    "y1": 0.385,
                    "x2": 0.225,
                    "y2": 0.82
                  },
                  "leftArm": {
                    "x1": 0.635,
                    "y1": 0.085,
                    "x2": 0.845,
                    "y2": 0.64
                  },
                  "legs": {
                    "x1": 0.415,
                    "y1": 0.48,
                    "x2": 0.6,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.66,
                    "y1": 0.33,
                    "x2": 0.77,
                    "y2": 0.63
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 258,
                    "y": 252,
                    "rot": -3,
                    "scale": 1,
                    "pivotX": 0.48,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 412,
                    "y": 256,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.68,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 334,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 385,
                    "y": 470,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.5
                  }
                },
                "mutations": [],
                "usePropLayer": false,
                "propPendulumSwing": false,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              },
              "back": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.125,
                    "y1": 0.035,
                    "x2": 0.285,
                    "y2": 0.365
                  },
                  "head_happy": {
                    "x1": 0.288,
                    "y1": 0.035,
                    "x2": 0.445,
                    "y2": 0.365
                  },
                  "head_angry": {
                    "x1": 0.288,
                    "y1": 0.37,
                    "x2": 0.445,
                    "y2": 0.685
                  },
                  "torso": {
                    "x1": 0.45,
                    "y1": 0.04,
                    "x2": 0.625,
                    "y2": 0.49
                  },
                  "rightArm": {
                    "x1": 0.085,
                    "y1": 0.385,
                    "x2": 0.225,
                    "y2": 0.82
                  },
                  "leftArm": {
                    "x1": 0.635,
                    "y1": 0.085,
                    "x2": 0.845,
                    "y2": 0.64
                  },
                  "legs": {
                    "x1": 0.415,
                    "y1": 0.48,
                    "x2": 0.6,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.66,
                    "y1": 0.33,
                    "x2": 0.77,
                    "y2": 0.63
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 258,
                    "y": 252,
                    "rot": -3,
                    "scale": 1,
                    "pivotX": 0.48,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 412,
                    "y": 256,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.68,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 334,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 385,
                    "y": 470,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.5
                  }
                },
                "mutations": [],
                "usePropLayer": false,
                "propPendulumSwing": false,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": false,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              }
            },
            "crops": {
              "head": {
                "x1": 0.158,
                "y1": 0.03,
                "x2": 0.298,
                "y2": 0.384
              },
              "head_happy": {
                "x1": 0.271,
                "y1": 0.526,
                "x2": 0.411,
                "y2": 0.851
              },
              "head_angry": {
                "x1": 0.306,
                "y1": 0.052,
                "x2": 0.463,
                "y2": 0.389
              },
              "torso": {
                "x1": 0.462,
                "y1": 0.04,
                "x2": 0.649,
                "y2": 0.494
              },
              "rightArm": {
                "x1": 0.092,
                "y1": 0.39,
                "x2": 0.22,
                "y2": 0.79
              },
              "leftArm": {
                "x1": 0.722,
                "y1": 0.115,
                "x2": 0.825,
                "y2": 0.562
              },
              "legs": {
                "x1": 0.412,
                "y1": 0.492,
                "x2": 0.59,
                "y2": 0.975
              },
              "prop": {
                "x1": 0.695,
                "y1": 0.535,
                "x2": 0.848,
                "y2": 0.89
              }
            },
            "parts": {
              "head": {
                "x": -86,
                "y": 310,
                "rot": 0,
                "scale": 0.92,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_happy": {
                "x": -86,
                "y": 310,
                "rot": 0,
                "scale": 0.92,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_angry": {
                "x": -84,
                "y": 310,
                "rot": 0,
                "scale": 0.92,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "torso": {
                "x": -98,
                "y": 516,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.85
              },
              "rightArm": {
                "x": -176,
                "y": 323,
                "rot": 10,
                "scale": 1,
                "pivotX": 0.55,
                "pivotY": 0.1
              },
              "leftArm": {
                "x": 20,
                "y": 331,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.45,
                "pivotY": 0.1
              },
              "legs": {
                "x": -97,
                "y": 935,
                "rot": 0,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.92
              },
              "prop": {
                "x": 32,
                "y": 636,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.06
              }
            },
            "usePropLayer": false,
            "propPendulumSwing": false,
            "leftArmInFrontOfTorso": true,
            "rightArmInFrontOfTorso": true,
            "useThreeEmotions": true,
            "altViewMode": "segmented_sheet",
            "light": {
              "attachTo": "prop",
              "x": 365,
              "y": 723,
              "glowRadius": 155,
              "bgLightRadius": 220,
              "intensity": 0,
              "dustRadius": 58,
              "dustCount": 18,
              "flickerSpeed": 100
            },
            "assignedDoorId": "door_19",
            "placements": {
              "rig_editor": {
                "offsetX": 0,
                "offsetY": 0,
                "scale": 1,
                "flipX": false,
                "shadowDepth": 0,
                "customBgHint": ""
              },
              "peephole": {
                "offsetX": 0,
                "offsetY": 60,
                "scale": 1.08,
                "flipX": false,
                "shadowDepth": 35,
                "customBgHint": "события/глазок 2.jpg"
              },
              "door_peek": {
                "offsetX": 0,
                "offsetY": 45,
                "scale": 0.92,
                "flipX": false,
                "shadowDepth": 65,
                "customBgHint": ""
              },
              "hallway": {
                "offsetX": 0,
                "offsetY": 30,
                "scale": 0.86,
                "flipX": false,
                "shadowDepth": 25,
                "customBgHint": "события/подъезд 1/1.jpg"
              },
              "apartment": {
                "offsetX": 0,
                "offsetY": 35,
                "scale": 0.9,
                "flipX": false,
                "shadowDepth": 20,
                "customBgHint": ""
              }
            },
            "doorPlacement": {
              "offsetX": 0,
              "offsetY": 45,
              "scale": 0.92,
              "flipX": false,
              "shadowDepth": 65
            },
            "fileHint": "Противогаз 2.png",
            "doorPlacementsByDoorId": {}
          },
          "sceneOffsetsByContext": {
            "rig_editor": {
              "x": 134,
              "y": -4,
              "scale": 1.14,
              "zOrder": 6,
              "flipX": false
            },
            "hallway": {
              "x": 743,
              "y": 139,
              "scale": 1.34,
              "zOrder": 6,
              "flipX": false
            },
            "apartment": {
              "x": 97,
              "y": 102,
              "scale": 1.32,
              "zOrder": 6,
              "flipX": false
            },
            "peephole": {
              "x": 134,
              "y": -4,
              "scale": 1.14,
              "zOrder": 6,
              "flipX": false
            }
          },
          "sceneOffsetsByDoorId": {
            "door_23": {
              "x": 134,
              "y": -4,
              "scale": 1.14,
              "zOrder": 6,
              "flipX": false
            }
          },
          "animMode": "talk",
          "emotion": "angry"
        }
      ]
    }
  },
  "doorsByApt": {
    "19": {
      "id": "door_19",
      "aptNumber": 19,
      "name": "Кв. 19 (Проём справа)",
      "fileHint": "19 открытая.jpg",
      "box": {
        "x1": 0.552,
        "y1": 0.085,
        "x2": 0.655,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "left",
      "assignedSlotId": null,
      "doorPlacement": {
        "offsetX": 0,
        "offsetY": 45,
        "scale": 0.92,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    "22": {
      "id": "door_22",
      "aptNumber": 22,
      "name": "Кв. 22 (Проём справа)",
      "fileHint": "22 открытая.jpg",
      "box": {
        "x1": 0.568,
        "y1": 0.085,
        "x2": 0.655,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "left",
      "assignedSlotId": "slot_1",
      "doorPlacement": {
        "offsetX": 0,
        "offsetY": 45,
        "scale": 0.92,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    "23": {
      "id": "door_23",
      "aptNumber": 23,
      "name": "Кв. 23 (Проём слева)",
      "fileHint": "23 открытая.jpg",
      "box": {
        "x1": 0.316,
        "y1": 0,
        "x2": 0.519,
        "y2": 1
      },
      "darkThreshold": 26,
      "hingeSide": "right",
      "assignedSlotId": null,
      "doorPlacement": {
        "offsetX": 0,
        "offsetY": 45,
        "scale": 0.92,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      }
    }
  },
  "doors": [
    {
      "id": "door_23",
      "aptNumber": 23,
      "name": "Кв. 23 (Проём слева)",
      "fileHint": "23 открытая.jpg",
      "box": {
        "x1": 0.316,
        "y1": 0,
        "x2": 0.519,
        "y2": 1
      },
      "darkThreshold": 26,
      "hingeSide": "right",
      "assignedSlotId": null,
      "doorPlacement": {
        "offsetX": 0,
        "offsetY": 45,
        "scale": 0.92,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      }
    },
    {
      "id": "door_19",
      "aptNumber": 19,
      "name": "Кв. 19 (Проём справа)",
      "fileHint": "19 открытая.jpg",
      "box": {
        "x1": 0.552,
        "y1": 0.085,
        "x2": 0.655,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "left",
      "assignedSlotId": null,
      "doorPlacement": {
        "offsetX": 0,
        "offsetY": 45,
        "scale": 0.92,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    {
      "id": "door_22",
      "aptNumber": 22,
      "name": "Кв. 22 (Проём справа)",
      "fileHint": "22 открытая.jpg",
      "box": {
        "x1": 0.568,
        "y1": 0.085,
        "x2": 0.655,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "left",
      "assignedSlotId": "slot_1",
      "doorPlacement": {
        "offsetX": 0,
        "offsetY": 45,
        "scale": 0.92,
        "flipX": false,
        "shadowDepth": 65
      }
    }
  ],
  "slots": [
    {
      "id": "slot_1796800517022",
      "name": "9. Монстр 9",
      "config": {
        "presetType": "lantern6",
        "bgMode": "auto",
        "bgThreshold": 32,
        "showLightGizmo": true,
        "views": {
          "front": {
            "fileHint": "Противогаз 1.png",
            "crops": {
              "head": {
                "x1": 0.11,
                "y1": 0.03,
                "x2": 0.298,
                "y2": 0.355
              },
              "head_happy": {
                "x1": 0.281,
                "y1": 0.526,
                "x2": 0.438,
                "y2": 0.851
              },
              "head_angry": {
                "x1": 0.285,
                "y1": 0.06,
                "x2": 0.442,
                "y2": 0.38
              },
              "torso": {
                "x1": 0.462,
                "y1": 0.04,
                "x2": 0.681,
                "y2": 0.504
              },
              "rightArm": {
                "x1": 0.092,
                "y1": 0.39,
                "x2": 0.22,
                "y2": 0.79
              },
              "leftArm": {
                "x1": 0.708,
                "y1": 0.115,
                "x2": 0.825,
                "y2": 0.887
              },
              "legs": {
                "x1": 0.466,
                "y1": 0.492,
                "x2": 0.678,
                "y2": 0.981
              },
              "prop": {
                "x1": 0.837,
                "y1": 0.139,
                "x2": 0.977,
                "y2": 0.747
              }
            },
            "parts": {
              "head": {
                "x": 340,
                "y": 233,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_happy": {
                "x": 340,
                "y": 233,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_angry": {
                "x": 340,
                "y": 240,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "torso": {
                "x": 335,
                "y": 467,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.85
              },
              "rightArm": {
                "x": 255,
                "y": 263,
                "rot": 12,
                "scale": 1,
                "pivotX": 0.55,
                "pivotY": 0.1
              },
              "leftArm": {
                "x": 447,
                "y": 313,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.45,
                "pivotY": 0.1
              },
              "legs": {
                "x": 338,
                "y": 862,
                "rot": 0,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.92
              },
              "prop": {
                "x": 593,
                "y": 432,
                "rot": 118,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.06
              }
            },
            "mutations": [],
            "usePropLayer": true,
            "propPendulumSwing": false,
            "headInFrontOfTorso": true,
            "leftArmInFrontOfTorso": true,
            "propBehindTorso": true,
            "rightArmInFrontOfTorso": true,
            "useThreeEmotions": true,
            "altViewMode": "segmented_sheet"
          },
          "side": {
            "fileHint": "",
            "crops": {
              "head": {
                "x1": 0.11,
                "y1": 0.03,
                "x2": 0.298,
                "y2": 0.355
              },
              "head_happy": {
                "x1": 0.298,
                "y1": 0.03,
                "x2": 0.455,
                "y2": 0.355
              },
              "head_angry": {
                "x1": 0.298,
                "y1": 0.36,
                "x2": 0.455,
                "y2": 0.68
              },
              "torso": {
                "x1": 0.462,
                "y1": 0.04,
                "x2": 0.622,
                "y2": 0.482
              },
              "rightArm": {
                "x1": 0.092,
                "y1": 0.39,
                "x2": 0.22,
                "y2": 0.79
              },
              "leftArm": {
                "x1": 0.722,
                "y1": 0.115,
                "x2": 0.825,
                "y2": 0.562
              },
              "legs": {
                "x1": 0.412,
                "y1": 0.492,
                "x2": 0.59,
                "y2": 0.975
              },
              "prop": {
                "x1": 0.695,
                "y1": 0.535,
                "x2": 0.848,
                "y2": 0.89
              }
            },
            "parts": {
              "head": {
                "x": 326,
                "y": 216,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_happy": {
                "x": 326,
                "y": 216,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_angry": {
                "x": 326,
                "y": 216,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "torso": {
                "x": 329,
                "y": 456,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.85
              },
              "rightArm": {
                "x": 265,
                "y": 252,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.55,
                "pivotY": 0.1
              },
              "leftArm": {
                "x": 433,
                "y": 262,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.45,
                "pivotY": 0.1
              },
              "legs": {
                "x": 338,
                "y": 862,
                "rot": 0,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.92
              },
              "prop": {
                "x": 449,
                "y": 567,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.06
              }
            },
            "mutations": [],
            "usePropLayer": true,
            "propPendulumSwing": true,
            "headInFrontOfTorso": true,
            "leftArmInFrontOfTorso": true,
            "rightArmInFrontOfTorso": false,
            "useThreeEmotions": false,
            "altViewMode": "segmented_sheet"
          },
          "back": {
            "fileHint": "",
            "crops": {
              "head": {
                "x1": 0.11,
                "y1": 0.03,
                "x2": 0.298,
                "y2": 0.355
              },
              "head_happy": {
                "x1": 0.298,
                "y1": 0.03,
                "x2": 0.455,
                "y2": 0.355
              },
              "head_angry": {
                "x1": 0.298,
                "y1": 0.36,
                "x2": 0.455,
                "y2": 0.68
              },
              "torso": {
                "x1": 0.462,
                "y1": 0.04,
                "x2": 0.622,
                "y2": 0.482
              },
              "rightArm": {
                "x1": 0.092,
                "y1": 0.39,
                "x2": 0.22,
                "y2": 0.79
              },
              "leftArm": {
                "x1": 0.722,
                "y1": 0.115,
                "x2": 0.825,
                "y2": 0.562
              },
              "legs": {
                "x1": 0.412,
                "y1": 0.492,
                "x2": 0.59,
                "y2": 0.975
              },
              "prop": {
                "x1": 0.695,
                "y1": 0.535,
                "x2": 0.848,
                "y2": 0.89
              }
            },
            "parts": {
              "head": {
                "x": 326,
                "y": 216,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_happy": {
                "x": 326,
                "y": 216,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_angry": {
                "x": 326,
                "y": 216,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "torso": {
                "x": 329,
                "y": 456,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.85
              },
              "rightArm": {
                "x": 265,
                "y": 252,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.55,
                "pivotY": 0.1
              },
              "leftArm": {
                "x": 433,
                "y": 262,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.45,
                "pivotY": 0.1
              },
              "legs": {
                "x": 338,
                "y": 862,
                "rot": 0,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.92
              },
              "prop": {
                "x": 449,
                "y": 567,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.06
              }
            },
            "mutations": [],
            "usePropLayer": true,
            "propPendulumSwing": true,
            "headInFrontOfTorso": true,
            "leftArmInFrontOfTorso": false,
            "rightArmInFrontOfTorso": false,
            "useThreeEmotions": false,
            "altViewMode": "segmented_sheet"
          }
        },
        "crops": {
          "head": {
            "x1": 0.11,
            "y1": 0.03,
            "x2": 0.298,
            "y2": 0.355
          },
          "head_happy": {
            "x1": 0.281,
            "y1": 0.526,
            "x2": 0.438,
            "y2": 0.851
          },
          "head_angry": {
            "x1": 0.285,
            "y1": 0.06,
            "x2": 0.442,
            "y2": 0.38
          },
          "torso": {
            "x1": 0.462,
            "y1": 0.04,
            "x2": 0.681,
            "y2": 0.504
          },
          "rightArm": {
            "x1": 0.092,
            "y1": 0.39,
            "x2": 0.22,
            "y2": 0.79
          },
          "leftArm": {
            "x1": 0.708,
            "y1": 0.115,
            "x2": 0.825,
            "y2": 0.887
          },
          "legs": {
            "x1": 0.466,
            "y1": 0.492,
            "x2": 0.678,
            "y2": 0.981
          },
          "prop": {
            "x1": 0.837,
            "y1": 0.139,
            "x2": 0.977,
            "y2": 0.747
          }
        },
        "parts": {
          "head": {
            "x": 340,
            "y": 233,
            "rot": 0,
            "scale": 0.88,
            "pivotX": 0.5,
            "pivotY": 0.88
          },
          "head_happy": {
            "x": 340,
            "y": 233,
            "rot": 0,
            "scale": 0.88,
            "pivotX": 0.5,
            "pivotY": 0.88
          },
          "head_angry": {
            "x": 340,
            "y": 240,
            "rot": 0,
            "scale": 0.88,
            "pivotX": 0.5,
            "pivotY": 0.88
          },
          "torso": {
            "x": 335,
            "y": 467,
            "rot": 0,
            "scale": 1,
            "pivotX": 0.5,
            "pivotY": 0.85
          },
          "rightArm": {
            "x": 255,
            "y": 263,
            "rot": 12,
            "scale": 1,
            "pivotX": 0.55,
            "pivotY": 0.1
          },
          "leftArm": {
            "x": 447,
            "y": 313,
            "rot": -2,
            "scale": 1,
            "pivotX": 0.45,
            "pivotY": 0.1
          },
          "legs": {
            "x": 338,
            "y": 862,
            "rot": 0,
            "scale": 1.2,
            "pivotX": 0.5,
            "pivotY": 0.92
          },
          "prop": {
            "x": 593,
            "y": 432,
            "rot": 118,
            "scale": 1.2,
            "pivotX": 0.5,
            "pivotY": 0.06
          }
        },
        "usePropLayer": true,
        "propPendulumSwing": true,
        "leftArmInFrontOfTorso": true,
        "rightArmInFrontOfTorso": true,
        "useThreeEmotions": true,
        "altViewMode": "segmented_sheet",
        "light": {
          "attachTo": "leftArm",
          "x": 475,
          "y": 744,
          "glowRadius": 155,
          "bgLightRadius": 520,
          "intensity": 110,
          "dustRadius": 58,
          "dustCount": 18,
          "flickerSpeed": 100
        },
        "assignedDoorId": "door_23",
        "placements": {
          "rig_editor": {
            "offsetX": 0,
            "offsetY": 0,
            "scale": 1,
            "flipX": true,
            "shadowDepth": 0,
            "customBgHint": ""
          },
          "peephole": {
            "offsetX": 0,
            "offsetY": 60,
            "scale": 1.08,
            "flipX": false,
            "shadowDepth": 35,
            "customBgHint": "события/глазок 2.jpg"
          },
          "door_peek": {
            "offsetX": 0,
            "offsetY": 45,
            "scale": 0.92,
            "flipX": true,
            "shadowDepth": 65,
            "customBgHint": ""
          },
          "hallway": {
            "offsetX": -201,
            "offsetY": 75,
            "scale": 1.01,
            "flipX": false,
            "shadowDepth": 25,
            "customBgHint": "глазок 2.jpg"
          },
          "apartment": {
            "offsetX": 0,
            "offsetY": 35,
            "scale": 0.9,
            "flipX": false,
            "shadowDepth": 20,
            "customBgHint": "вход.jpg"
          }
        },
        "doorPlacement": {
          "offsetX": 0,
          "offsetY": 45,
          "scale": 0.92,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "fileHint": "Противогаз 1.png",
        "doorPlacementsByDoorId": {
          "door_23": {
            "offsetX": 0,
            "offsetY": 45,
            "scale": 0.92,
            "flipX": true,
            "shadowDepth": 65,
            "customBgHint": ""
          }
        }
      },
      "members": [
        {
          "id": "slot_1796800517022",
          "name": "Монстр 9",
          "visible": true,
          "sceneOffset": {
            "x": 280,
            "y": 220,
            "scale": 1.44,
            "zOrder": 10,
            "flipX": true
          },
          "config": {
            "presetType": "lantern6",
            "bgMode": "auto",
            "bgThreshold": 32,
            "showLightGizmo": true,
            "views": {
              "front": {
                "fileHint": "Противогаз 1.png",
                "crops": {
                  "head": {
                    "x1": 0.11,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.355
                  },
                  "head_happy": {
                    "x1": 0.281,
                    "y1": 0.526,
                    "x2": 0.438,
                    "y2": 0.851
                  },
                  "head_angry": {
                    "x1": 0.285,
                    "y1": 0.06,
                    "x2": 0.442,
                    "y2": 0.38
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.681,
                    "y2": 0.504
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.708,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.887
                  },
                  "legs": {
                    "x1": 0.466,
                    "y1": 0.492,
                    "x2": 0.678,
                    "y2": 0.981
                  },
                  "prop": {
                    "x1": 0.837,
                    "y1": 0.139,
                    "x2": 0.977,
                    "y2": 0.747
                  }
                },
                "parts": {
                  "head": {
                    "x": 340,
                    "y": 233,
                    "rot": 0,
                    "scale": 0.88,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 340,
                    "y": 233,
                    "rot": 0,
                    "scale": 0.88,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 340,
                    "y": 240,
                    "rot": 0,
                    "scale": 0.88,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 335,
                    "y": 467,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 255,
                    "y": 263,
                    "rot": 12,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 447,
                    "y": 313,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 338,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 593,
                    "y": 432,
                    "rot": 118,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": false,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "propBehindTorso": true,
                "rightArmInFrontOfTorso": true,
                "useThreeEmotions": true,
                "altViewMode": "segmented_sheet"
              },
              "side": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.11,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.355
                  },
                  "head_happy": {
                    "x1": 0.298,
                    "y1": 0.03,
                    "x2": 0.455,
                    "y2": 0.355
                  },
                  "head_angry": {
                    "x1": 0.298,
                    "y1": 0.36,
                    "x2": 0.455,
                    "y2": 0.68
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.622,
                    "y2": 0.482
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.722,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.562
                  },
                  "legs": {
                    "x1": 0.412,
                    "y1": 0.492,
                    "x2": 0.59,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.695,
                    "y1": 0.535,
                    "x2": 0.848,
                    "y2": 0.89
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 265,
                    "y": 252,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 433,
                    "y": 262,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 338,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 449,
                    "y": 567,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": true,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              },
              "back": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.11,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.355
                  },
                  "head_happy": {
                    "x1": 0.298,
                    "y1": 0.03,
                    "x2": 0.455,
                    "y2": 0.355
                  },
                  "head_angry": {
                    "x1": 0.298,
                    "y1": 0.36,
                    "x2": 0.455,
                    "y2": 0.68
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.622,
                    "y2": 0.482
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.722,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.562
                  },
                  "legs": {
                    "x1": 0.412,
                    "y1": 0.492,
                    "x2": 0.59,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.695,
                    "y1": 0.535,
                    "x2": 0.848,
                    "y2": 0.89
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 265,
                    "y": 252,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 433,
                    "y": 262,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 338,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 449,
                    "y": 567,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": true,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": false,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              }
            },
            "crops": {
              "head": {
                "x1": 0.11,
                "y1": 0.03,
                "x2": 0.298,
                "y2": 0.355
              },
              "head_happy": {
                "x1": 0.281,
                "y1": 0.526,
                "x2": 0.438,
                "y2": 0.851
              },
              "head_angry": {
                "x1": 0.285,
                "y1": 0.06,
                "x2": 0.442,
                "y2": 0.38
              },
              "torso": {
                "x1": 0.462,
                "y1": 0.04,
                "x2": 0.681,
                "y2": 0.504
              },
              "rightArm": {
                "x1": 0.092,
                "y1": 0.39,
                "x2": 0.22,
                "y2": 0.79
              },
              "leftArm": {
                "x1": 0.708,
                "y1": 0.115,
                "x2": 0.825,
                "y2": 0.887
              },
              "legs": {
                "x1": 0.466,
                "y1": 0.492,
                "x2": 0.678,
                "y2": 0.981
              },
              "prop": {
                "x1": 0.837,
                "y1": 0.139,
                "x2": 0.977,
                "y2": 0.747
              }
            },
            "parts": {
              "head": {
                "x": 340,
                "y": 233,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_happy": {
                "x": 340,
                "y": 233,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_angry": {
                "x": 340,
                "y": 240,
                "rot": 0,
                "scale": 0.88,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "torso": {
                "x": 335,
                "y": 467,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.85
              },
              "rightArm": {
                "x": 255,
                "y": 263,
                "rot": 12,
                "scale": 1,
                "pivotX": 0.55,
                "pivotY": 0.1
              },
              "leftArm": {
                "x": 447,
                "y": 313,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.45,
                "pivotY": 0.1
              },
              "legs": {
                "x": 338,
                "y": 862,
                "rot": 0,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.92
              },
              "prop": {
                "x": 593,
                "y": 432,
                "rot": 118,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.06
              }
            },
            "usePropLayer": true,
            "propPendulumSwing": true,
            "leftArmInFrontOfTorso": true,
            "rightArmInFrontOfTorso": true,
            "useThreeEmotions": true,
            "altViewMode": "segmented_sheet",
            "light": {
              "attachTo": "leftArm",
              "x": 475,
              "y": 744,
              "glowRadius": 155,
              "bgLightRadius": 520,
              "intensity": 110,
              "dustRadius": 58,
              "dustCount": 18,
              "flickerSpeed": 100
            },
            "assignedDoorId": "door_23",
            "placements": {
              "rig_editor": {
                "offsetX": 0,
                "offsetY": 0,
                "scale": 1,
                "flipX": true,
                "shadowDepth": 0,
                "customBgHint": ""
              },
              "peephole": {
                "offsetX": 0,
                "offsetY": 60,
                "scale": 1.08,
                "flipX": false,
                "shadowDepth": 35,
                "customBgHint": "события/глазок 2.jpg"
              },
              "door_peek": {
                "offsetX": 0,
                "offsetY": 45,
                "scale": 0.92,
                "flipX": true,
                "shadowDepth": 65,
                "customBgHint": ""
              },
              "hallway": {
                "offsetX": -201,
                "offsetY": 75,
                "scale": 1.01,
                "flipX": false,
                "shadowDepth": 25,
                "customBgHint": "глазок 2.jpg"
              },
              "apartment": {
                "offsetX": 0,
                "offsetY": 35,
                "scale": 0.9,
                "flipX": false,
                "shadowDepth": 20,
                "customBgHint": "вход.jpg"
              }
            },
            "doorPlacement": {
              "offsetX": 0,
              "offsetY": 45,
              "scale": 0.92,
              "flipX": true,
              "shadowDepth": 65,
              "customBgHint": ""
            },
            "fileHint": "Противогаз 1.png",
            "doorPlacementsByDoorId": {
              "door_23": {
                "offsetX": 0,
                "offsetY": 45,
                "scale": 0.92,
                "flipX": true,
                "shadowDepth": 65,
                "customBgHint": ""
              }
            }
          },
          "sceneOffsetsByContext": {
            "rig_editor": {
              "x": 280,
              "y": 220,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            },
            "hallway": {
              "x": 800,
              "y": 291,
              "scale": 1.46,
              "zOrder": 10,
              "flipX": true
            },
            "apartment": {
              "x": 245,
              "y": 224,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            },
            "peephole": {
              "x": 280,
              "y": 220,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            }
          },
          "sceneOffsetsByDoorId": {
            "door_23": {
              "x": 280,
              "y": 220,
              "scale": 1.44,
              "zOrder": 10,
              "flipX": true
            }
          },
          "animMode": "talk",
          "emotion": "angry"
        },
        {
          "id": "mem_ztjse_iuc",
          "name": "Напарник 2",
          "visible": true,
          "sceneOffset": {
            "x": 134,
            "y": -4,
            "scale": 1.14,
            "zOrder": 6,
            "flipX": false
          },
          "config": {
            "presetType": "lantern6",
            "bgMode": "none",
            "bgThreshold": 34,
            "showLightGizmo": true,
            "views": {
              "front": {
                "fileHint": "Противогаз 2.png",
                "crops": {
                  "head": {
                    "x1": 0.158,
                    "y1": 0.03,
                    "x2": 0.298,
                    "y2": 0.384
                  },
                  "head_happy": {
                    "x1": 0.271,
                    "y1": 0.526,
                    "x2": 0.411,
                    "y2": 0.851
                  },
                  "head_angry": {
                    "x1": 0.306,
                    "y1": 0.052,
                    "x2": 0.463,
                    "y2": 0.389
                  },
                  "torso": {
                    "x1": 0.462,
                    "y1": 0.04,
                    "x2": 0.649,
                    "y2": 0.494
                  },
                  "rightArm": {
                    "x1": 0.092,
                    "y1": 0.39,
                    "x2": 0.22,
                    "y2": 0.79
                  },
                  "leftArm": {
                    "x1": 0.722,
                    "y1": 0.115,
                    "x2": 0.825,
                    "y2": 0.562
                  },
                  "legs": {
                    "x1": 0.412,
                    "y1": 0.492,
                    "x2": 0.59,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.695,
                    "y1": 0.535,
                    "x2": 0.848,
                    "y2": 0.89
                  }
                },
                "parts": {
                  "head": {
                    "x": -86,
                    "y": 310,
                    "rot": 0,
                    "scale": 0.92,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": -86,
                    "y": 310,
                    "rot": 0,
                    "scale": 0.92,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": -84,
                    "y": 310,
                    "rot": 0,
                    "scale": 0.92,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": -98,
                    "y": 516,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": -176,
                    "y": 323,
                    "rot": 10,
                    "scale": 1,
                    "pivotX": 0.55,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 20,
                    "y": 331,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.45,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": -97,
                    "y": 935,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 32,
                    "y": 636,
                    "rot": -2,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.06
                  }
                },
                "mutations": [],
                "usePropLayer": true,
                "propPendulumSwing": true,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "rightArmInFrontOfTorso": true,
                "useThreeEmotions": true,
                "altViewMode": "segmented_sheet"
              },
              "side": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.125,
                    "y1": 0.035,
                    "x2": 0.285,
                    "y2": 0.365
                  },
                  "head_happy": {
                    "x1": 0.288,
                    "y1": 0.035,
                    "x2": 0.445,
                    "y2": 0.365
                  },
                  "head_angry": {
                    "x1": 0.288,
                    "y1": 0.37,
                    "x2": 0.445,
                    "y2": 0.685
                  },
                  "torso": {
                    "x1": 0.45,
                    "y1": 0.04,
                    "x2": 0.625,
                    "y2": 0.49
                  },
                  "rightArm": {
                    "x1": 0.085,
                    "y1": 0.385,
                    "x2": 0.225,
                    "y2": 0.82
                  },
                  "leftArm": {
                    "x1": 0.635,
                    "y1": 0.085,
                    "x2": 0.845,
                    "y2": 0.64
                  },
                  "legs": {
                    "x1": 0.415,
                    "y1": 0.48,
                    "x2": 0.6,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.66,
                    "y1": 0.33,
                    "x2": 0.77,
                    "y2": 0.63
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 258,
                    "y": 252,
                    "rot": -3,
                    "scale": 1,
                    "pivotX": 0.48,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 412,
                    "y": 256,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.68,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 334,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 385,
                    "y": 470,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.5
                  }
                },
                "mutations": [],
                "usePropLayer": false,
                "propPendulumSwing": false,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": true,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              },
              "back": {
                "fileHint": "",
                "crops": {
                  "head": {
                    "x1": 0.125,
                    "y1": 0.035,
                    "x2": 0.285,
                    "y2": 0.365
                  },
                  "head_happy": {
                    "x1": 0.288,
                    "y1": 0.035,
                    "x2": 0.445,
                    "y2": 0.365
                  },
                  "head_angry": {
                    "x1": 0.288,
                    "y1": 0.37,
                    "x2": 0.445,
                    "y2": 0.685
                  },
                  "torso": {
                    "x1": 0.45,
                    "y1": 0.04,
                    "x2": 0.625,
                    "y2": 0.49
                  },
                  "rightArm": {
                    "x1": 0.085,
                    "y1": 0.385,
                    "x2": 0.225,
                    "y2": 0.82
                  },
                  "leftArm": {
                    "x1": 0.635,
                    "y1": 0.085,
                    "x2": 0.845,
                    "y2": 0.64
                  },
                  "legs": {
                    "x1": 0.415,
                    "y1": 0.48,
                    "x2": 0.6,
                    "y2": 0.975
                  },
                  "prop": {
                    "x1": 0.66,
                    "y1": 0.33,
                    "x2": 0.77,
                    "y2": 0.63
                  }
                },
                "parts": {
                  "head": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_happy": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "head_angry": {
                    "x": 326,
                    "y": 216,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.88
                  },
                  "torso": {
                    "x": 329,
                    "y": 456,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.85
                  },
                  "rightArm": {
                    "x": 258,
                    "y": 252,
                    "rot": -3,
                    "scale": 1,
                    "pivotX": 0.48,
                    "pivotY": 0.1
                  },
                  "leftArm": {
                    "x": 412,
                    "y": 256,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.68,
                    "pivotY": 0.1
                  },
                  "legs": {
                    "x": 334,
                    "y": 862,
                    "rot": 0,
                    "scale": 1.2,
                    "pivotX": 0.5,
                    "pivotY": 0.92
                  },
                  "prop": {
                    "x": 385,
                    "y": 470,
                    "rot": 0,
                    "scale": 1,
                    "pivotX": 0.5,
                    "pivotY": 0.5
                  }
                },
                "mutations": [],
                "usePropLayer": false,
                "propPendulumSwing": false,
                "headInFrontOfTorso": true,
                "leftArmInFrontOfTorso": false,
                "rightArmInFrontOfTorso": false,
                "useThreeEmotions": false,
                "altViewMode": "segmented_sheet"
              }
            },
            "crops": {
              "head": {
                "x1": 0.158,
                "y1": 0.03,
                "x2": 0.298,
                "y2": 0.384
              },
              "head_happy": {
                "x1": 0.271,
                "y1": 0.526,
                "x2": 0.411,
                "y2": 0.851
              },
              "head_angry": {
                "x1": 0.306,
                "y1": 0.052,
                "x2": 0.463,
                "y2": 0.389
              },
              "torso": {
                "x1": 0.462,
                "y1": 0.04,
                "x2": 0.649,
                "y2": 0.494
              },
              "rightArm": {
                "x1": 0.092,
                "y1": 0.39,
                "x2": 0.22,
                "y2": 0.79
              },
              "leftArm": {
                "x1": 0.722,
                "y1": 0.115,
                "x2": 0.825,
                "y2": 0.562
              },
              "legs": {
                "x1": 0.412,
                "y1": 0.492,
                "x2": 0.59,
                "y2": 0.975
              },
              "prop": {
                "x1": 0.695,
                "y1": 0.535,
                "x2": 0.848,
                "y2": 0.89
              }
            },
            "parts": {
              "head": {
                "x": -86,
                "y": 310,
                "rot": 0,
                "scale": 0.92,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_happy": {
                "x": -86,
                "y": 310,
                "rot": 0,
                "scale": 0.92,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "head_angry": {
                "x": -84,
                "y": 310,
                "rot": 0,
                "scale": 0.92,
                "pivotX": 0.5,
                "pivotY": 0.88
              },
              "torso": {
                "x": -98,
                "y": 516,
                "rot": 0,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.85
              },
              "rightArm": {
                "x": -176,
                "y": 323,
                "rot": 10,
                "scale": 1,
                "pivotX": 0.55,
                "pivotY": 0.1
              },
              "leftArm": {
                "x": 20,
                "y": 331,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.45,
                "pivotY": 0.1
              },
              "legs": {
                "x": -97,
                "y": 935,
                "rot": 0,
                "scale": 1.2,
                "pivotX": 0.5,
                "pivotY": 0.92
              },
              "prop": {
                "x": 32,
                "y": 636,
                "rot": -2,
                "scale": 1,
                "pivotX": 0.5,
                "pivotY": 0.06
              }
            },
            "usePropLayer": false,
            "propPendulumSwing": false,
            "leftArmInFrontOfTorso": true,
            "rightArmInFrontOfTorso": true,
            "useThreeEmotions": true,
            "altViewMode": "segmented_sheet",
            "light": {
              "attachTo": "prop",
              "x": 365,
              "y": 723,
              "glowRadius": 155,
              "bgLightRadius": 220,
              "intensity": 0,
              "dustRadius": 58,
              "dustCount": 18,
              "flickerSpeed": 100
            },
            "assignedDoorId": "door_19",
            "placements": {
              "rig_editor": {
                "offsetX": 0,
                "offsetY": 0,
                "scale": 1,
                "flipX": false,
                "shadowDepth": 0,
                "customBgHint": ""
              },
              "peephole": {
                "offsetX": 0,
                "offsetY": 60,
                "scale": 1.08,
                "flipX": false,
                "shadowDepth": 35,
                "customBgHint": "события/глазок 2.jpg"
              },
              "door_peek": {
                "offsetX": 0,
                "offsetY": 45,
                "scale": 0.92,
                "flipX": false,
                "shadowDepth": 65,
                "customBgHint": ""
              },
              "hallway": {
                "offsetX": 0,
                "offsetY": 30,
                "scale": 0.86,
                "flipX": false,
                "shadowDepth": 25,
                "customBgHint": "события/подъезд 1/1.jpg"
              },
              "apartment": {
                "offsetX": 0,
                "offsetY": 35,
                "scale": 0.9,
                "flipX": false,
                "shadowDepth": 20,
                "customBgHint": ""
              }
            },
            "doorPlacement": {
              "offsetX": 0,
              "offsetY": 45,
              "scale": 0.92,
              "flipX": false,
              "shadowDepth": 65
            },
            "fileHint": "Противогаз 2.png",
            "doorPlacementsByDoorId": {}
          },
          "sceneOffsetsByContext": {
            "rig_editor": {
              "x": 134,
              "y": -4,
              "scale": 1.14,
              "zOrder": 6,
              "flipX": false
            },
            "hallway": {
              "x": 743,
              "y": 139,
              "scale": 1.34,
              "zOrder": 6,
              "flipX": false
            },
            "apartment": {
              "x": 97,
              "y": 102,
              "scale": 1.32,
              "zOrder": 6,
              "flipX": false
            },
            "peephole": {
              "x": 134,
              "y": -4,
              "scale": 1.14,
              "zOrder": 6,
              "flipX": false
            }
          },
          "sceneOffsetsByDoorId": {
            "door_23": {
              "x": 134,
              "y": -4,
              "scale": 1.14,
              "zOrder": 6,
              "flipX": false
            }
          },
          "animMode": "talk",
          "emotion": "angry"
        }
      ]
    }
  ]
};

function getMutFxBuffer(id, w, h) {
            const cw = Math.max(4, Math.ceil(w)), ch = Math.max(4, Math.ceil(h));
            let buf = mutFxBuffers[id];
            if (!buf) {
                const c = document.createElement('canvas');
                c.width = cw; c.height = ch;
                buf = { canvas: c, ctx: c.getContext('2d'), w: cw, h: ch };
                mutFxBuffers[id] = buf;
            } else if (buf.w !== cw || buf.h !== ch) {
                buf.canvas.width = cw; buf.canvas.height = ch;
                buf.w = cw; buf.h = ch;
            }
            return buf;
        }

function detectBackgroundMode(imgData, w, h, userMode) {
            if (userMode && userMode !== 'auto') return userMode;
            const d = imgData.data;
            const corners = [0, (w - 1) * 4, ((h - 1) * w) * 4, ((h - 1) * w + (w - 1)) * 4];
            let transCount = 0, whiteCount = 0;
            for (const idx of corners) {
                const r = d[idx], g = d[idx + 1], b = d[idx + 2], a = d[idx + 3];
                if (a < 35) transCount++;
                else if (0.299 * r + 0.587 * g + 0.114 * b > 200) whiteCount++;
            }
            if (transCount >= 1) return 'none';
            if (whiteCount >= 2) return 'white';
            return 'dark';
        }

function detectImageBgMode(img, userMode = 'auto') {
            try {
                const sc = document.createElement('canvas'); sc.width = 48; sc.height = 48;
                const sctx = sc.getContext('2d'); sctx.drawImage(img, 0, 0, 48, 48);
                return detectBackgroundMode(sctx.getImageData(0, 0, 48, 48), 48, 48, userMode);
            } catch (e) { return 'none'; }
        }

function cleanWhiteBackgroundWithGlow(d, w, h, threshold) {
            const visited = new Uint8Array(w * h); const queue = [];
            for (let x = 0; x < w; x++) { queue.push(x, (h - 1) * w + x); }
            for (let y = 0; y < h; y++) { queue.push(y * w, y * w + (w - 1)); }
            const whiteCut = 252 - threshold * 0.7;
            while (queue.length > 0) {
                const pos = queue.pop();
                if (visited[pos]) continue; visited[pos] = 1;
                const idx = pos * 4;
                const r = d[idx], g = d[idx + 1], b = d[idx + 2], a = d[idx + 3];
                if (a === 0) continue;
                const luma = 0.299 * r + 0.587 * g + 0.114 * b;
                const warmth = r - b, sat = Math.max(r, g, b) - Math.min(r, g, b);
                if (luma > whiteCut && sat < 26) { d[idx + 3] = 0; }
                else if (luma > 165 && warmth > 20) {
                    const glowAlpha = Math.min(1, Math.max(0, (warmth - 12) / 145 + (250 - luma) / 190));
                    d[idx] = Math.min(255, Math.round(r * 1.02)); d[idx + 1] = Math.round(g * 0.78); d[idx + 2] = Math.round(b * 0.25); d[idx + 3] = Math.round(glowAlpha * 235);
                } else continue;
                const px = pos % w, py = (pos / w) | 0;
                if (px > 0 && !visited[pos - 1]) queue.push(pos - 1);
                if (px < w - 1 && !visited[pos + 1]) queue.push(pos + 1);
                if (py > 0 && !visited[pos - w]) queue.push(pos - w);
                if (py < h - 1 && !visited[pos + w]) queue.push(pos + w);
            }
            for (let pass = 0; pass < 2; pass++) {
                for (let y = 1; y < h - 1; y++) {
                    for (let x = 1; x < w - 1; x++) {
                        const pos = y * w + x, idx = pos * 4;
                        if (d[idx + 3] === 0) continue;
                        if (d[(pos - 1) * 4 + 3] < 25 || d[(pos + 1) * 4 + 3] < 25 || d[(pos - w) * 4 + 3] < 25 || d[(pos + w) * 4 + 3] < 25) {
                            const r = d[idx], g = d[idx + 1], b = d[idx + 2];
                            const luma = 0.299 * r + 0.587 * g + 0.114 * b;
                            if (luma > 180 && (r - b) < 28) d[idx + 3] = 0;
                            else if (luma > 135 && (r - b) < 25) {
                                d[idx] = Math.round(r * 0.35); d[idx + 1] = Math.round(g * 0.35); d[idx + 2] = Math.round(b * 0.35);
                                d[idx + 3] = Math.round(d[idx + 3] * 0.65);
                            }
                        }
                    }
                }
            }
        }

function cleanDarkBackground(d, w, h, threshold, isHead) {
            const cR = d[0], cG = d[1], cB = d[2];
            const visited = new Uint8Array(w * h), queue = [];
            for (let x = 0; x < w; x++) { queue.push(x, (h - 1) * w + x); }
            for (let y = 0; y < h; y++) { queue.push(y * w, y * w + (w - 1)); }
            const lumaCut = Math.max(12, threshold * 0.78);
            while (queue.length > 0) {
                const pos = queue.pop();
                if (visited[pos]) continue; visited[pos] = 1;
                const idx = pos * 4;
                const r = d[idx], g = d[idx + 1], b = d[idx + 2];
                const luma = 0.299 * r + 0.587 * g + 0.114 * b;
                const diff = Math.abs(r - cR) + Math.abs(g - cG) + Math.abs(b - cB);
                if (luma < lumaCut && diff < threshold * 1.15) {
                    d[idx + 3] = 0;
                    const px = pos % w, py = (pos / w) | 0;
                    if (px > 0 && !visited[pos - 1]) queue.push(pos - 1);
                    if (px < w - 1 && !visited[pos + 1]) queue.push(pos + 1);
                    if (py > 0 && !visited[pos - w]) queue.push(pos - w);
                    if (py < h - 1 && !visited[pos + w]) queue.push(pos + w);
                }
            }
        }

function extractRectToCanvas(img, crop, globalBgMode, threshold, sheetToStageScale, trimOpaque = false, isHead = false) {
            const sw = img.width, sh = img.height;
            const sx = Math.max(0, Math.round(crop.x1 * sw));
            const sy = Math.max(0, Math.round(crop.y1 * sh));
            const sWidth = Math.max(4, Math.min(sw - sx, Math.round((crop.x2 - crop.x1) * sw)));
            const sHeight = Math.max(4, Math.min(sh - sy, Math.round((crop.y2 - crop.y1) * sh)));

            const rawCanvas = document.createElement('canvas');
            rawCanvas.width = sWidth; rawCanvas.height = sHeight;
            const rctx = rawCanvas.getContext('2d');
            rctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, sWidth, sHeight);

            let hasPixels = true, srcX = 0, srcY = 0, srcW = sWidth, srcH = sHeight;
            try {
                const imgData = rctx.getImageData(0, 0, sWidth, sHeight);
                const d = imgData.data;
                const didCleanBg = (globalBgMode === 'white' || globalBgMode === 'dark');
                if (globalBgMode === 'white') cleanWhiteBackgroundWithGlow(d, sWidth, sHeight, threshold);
                else if (globalBgMode === 'dark') cleanDarkBackground(d, sWidth, sHeight, threshold, isHead);

                let opaqueCount = 0, minX = sWidth, maxX = -1, minY = sHeight, maxY = -1;
                for (let py = 0; py < sHeight; py++) {
                    for (let px = 0; px < sWidth; px++) {
                        if (d[(py * sWidth + px) * 4 + 3] > 45) {
                            opaqueCount++;
                            if (px < minX) minX = px; if (px > maxX) maxX = px;
                            if (py < minY) minY = py; if (py > maxY) maxY = py;
                        }
                    }
                }
                hasPixels = opaqueCount > 50;
                if (didCleanBg) rctx.putImageData(imgData, 0, 0);
                if (trimOpaque && hasPixels && maxX > minX + 4 && maxY > minY + 4) {
                    const pad = 2;
                    srcX = Math.max(0, minX - pad); srcY = Math.max(0, minY - pad);
                    srcW = Math.min(sWidth - srcX, (maxX - minX + 1) + pad * 2);
                    srcH = Math.min(sHeight - srcY, (maxY - minY + 1) + pad * 2);
                }
            } catch (e) {}

            const outW = Math.max(4, Math.round(srcW * sheetToStageScale));
            const outH = Math.max(4, Math.round(srcH * sheetToStageScale));
            const outCanvas = document.createElement('canvas');
            outCanvas.width = outW; outCanvas.height = outH;
            outCanvas.getContext('2d').drawImage(rawCanvas, srcX, srcY, srcW, srcH, 0, 0, outW, outH);
            return { canvas: outCanvas, w: outW, h: outH, hasPixels };
        }

function buildSingleFigureWalkBuffers(img, bank, bgMode, threshold, viewKey) {
            const w = img.width, h = img.height;
            const temp = document.createElement('canvas'); temp.width = w; temp.height = h;
            const tctx = temp.getContext('2d'); tctx.drawImage(img, 0, 0);
            if (bgMode === 'white' || bgMode === 'dark') {
                try {
                    const imgData = tctx.getImageData(0, 0, w, h);
                    if (bgMode === 'white') cleanWhiteBackgroundWithGlow(imgData.data, w, h, threshold);
                    else cleanDarkBackground(imgData.data, w, h, threshold, false);
                    tctx.putImageData(imgData, 0, 0);
                } catch (e) {}
            }
            const scale = 760 / h, outW = Math.max(4, Math.round(w * scale)), outH = Math.max(4, Math.round(h * scale));
            bank.singleW = outW; bank.singleH = outH;
            const splitY = Math.round(outH * 0.60);
            bank.singleUpper.width = outW; bank.singleUpper.height = outH;
            bank.singleUpper.getContext('2d').drawImage(temp, 0, 0, w, Math.round(h * 0.62), 0, 0, outW, Math.round(outH * 0.62));
            bank.singleLeftLeg.width = outW; bank.singleLeftLeg.height = outH;
            bank.singleRightLeg.width = outW; bank.singleRightLeg.height = outH;
            const lctx = bank.singleLeftLeg.getContext('2d'), rctx = bank.singleRightLeg.getContext('2d');
            if (viewKey === 'side') {
                rctx.drawImage(temp, 0, Math.round(h * 0.56), w, Math.round(h * 0.44), 0, splitY - 12, outW, outH - splitY + 12);
                rctx.save(); rctx.globalCompositeOperation = 'source-atop'; rctx.fillStyle = 'rgba(5,5,5,0.45)'; rctx.fillRect(0, 0, outW, outH); rctx.restore();
                lctx.drawImage(temp, 0, Math.round(h * 0.56), w, Math.round(h * 0.44), 0, splitY - 12, outW, outH - splitY + 12);
            } else {
                rctx.drawImage(temp, 0, Math.round(h * 0.56), Math.round(w * 0.52), Math.round(h * 0.44), 0, splitY - 12, Math.round(outW * 0.52), outH - splitY + 12);
                lctx.drawImage(temp, Math.round(w * 0.48), Math.round(h * 0.56), Math.round(w * 0.52), Math.round(h * 0.44), Math.round(outW * 0.48), splitY - 12, Math.round(outW * 0.52), outH - splitY + 12);
            }
        }

function drawTexturedTriangleFast(g, img, u0, v0, u1, v1, u2, v2, x0, y0, x1, y1, x2, y2) {
            const det = (u0 - u2) * (v1 - v2) - (u1 - u2) * (v0 - v2);
            if (Math.abs(det) < 1e-6) return;
            const a = ((x0 - x2) * (v1 - v2) - (x1 - x2) * (v0 - v2)) / det;
            const b = ((y0 - y2) * (v1 - v2) - (y1 - y2) * (v0 - v2)) / det;
            const c = ((u0 - u2) * (x1 - x2) - (u1 - u2) * (x0 - x2)) / det;
            const d = ((u0 - u2) * (y1 - y2) - (u1 - u2) * (y0 - y2)) / det;
            const e = x2 - a * u2 - c * v2;
            const f = y2 - b * u2 - d * v2;

            g.save();
            g.beginPath();
            g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineTo(x2, y2);
            g.closePath();
            g.clip();
            g.transform(a, b, c, d, e, f);
            g.drawImage(img, 0, 0);
            g.restore();
        }

function drawTentacleSWave(g, srcCanvas, w, h, px, py, mut, time) {
            const STRIPS = 11;
            const str = (mut.strength !== undefined ? mut.strength : 100) / 100;
            const spd = (mut.speed !== undefined ? mut.speed : 100) / 100;
            const ph = mut.phase || 0;
            const dir = mut.growDir || 'down';
            const omega = 1.75 * spd; // Вязкий 3–4 сек цикл
            const waveK = 3.8;        // S-образная фазовая задержка от корня к кончику

            if (dir === 'down' || dir === 'up') {
                const stripH = h / STRIPS;
                const maxAmp = w * 0.28 * str;
                for (let i = 0; i < STRIPS; i++) {
                    const sy = i * stripH;
                    // d = 0 у корня (прибит намертво), d = 1 на кончике
                    const d = dir === 'down' ? ((i + 0.5) / STRIPS) : (1 - (i + 0.5) / STRIPS);
                    const env = Math.pow(d, 1.55);
                    const phaseArg = time * omega - d * waveK + ph;
                    const offsetX = Math.sin(phaseArg) * maxAmp * env;
                    // Лёгкий поворот полоски по касательной к волне
                    const slope = Math.cos(phaseArg) * 0.14 * str * env * (dir === 'down' ? 1 : -1);
                    const dy = sy - py;
                    g.save();
                    g.translate(offsetX, dy + stripH * 0.5);
                    g.rotate(slope);
                    g.drawImage(srcCanvas, 0, sy, w, stripH + 1.2, -px, -stripH * 0.5, w, stripH + 1.2);
                    g.restore();
                }
            } else {
                // Горизонтальное направление роста (Влево / Вправо)
                const stripW = w / STRIPS;
                const maxAmp = h * 0.28 * str;
                for (let i = 0; i < STRIPS; i++) {
                    const sx = i * stripW;
                    const d = dir === 'right' ? ((i + 0.5) / STRIPS) : (1 - (i + 0.5) / STRIPS);
                    const env = Math.pow(d, 1.55);
                    const phaseArg = time * omega - d * waveK + ph;
                    const offsetY = Math.sin(phaseArg) * maxAmp * env;
                    const slope = Math.cos(phaseArg) * 0.14 * str * env * (dir === 'right' ? 1 : -1);
                    const dx = sx - px;
                    g.save();
                    g.translate(dx + stripW * 0.5, offsetY);
                    g.rotate(slope);
                    g.drawImage(srcCanvas, sx, 0, stripW + 1.2, h, -stripW * 0.5, -py, stripW + 1.2, h);
                    g.restore();
                }
            }
        }

function renderOrganicMutationSprite(g, srcCanvas, w, h, pivotX, pivotY, mut, time) {
            const str = (mut.strength !== undefined ? mut.strength : 100) / 100;
            const spd = (mut.speed !== undefined ? mut.speed : 100) / 100;
            const ph = mut.phase || 0;
            const px = w * pivotX, py = h * pivotY;
            const preset = mut.preset || 'tentacle_wave';

            // 1. 🐙 ЩУПАЛЬЦЕ / ПРЯДЬ ВОЛОС (БЫСТРАЯ S-ВОЛНА БЕЗ ТРЕУГОЛЬНИКОВ)
            if (preset === 'tentacle_wave' || preset === 'mushroom_hair') {
                drawTentacleSWave(g, srcCanvas, w, h, px, py, mut, time);
                return;
            }

            // 2. 🐸 ЛЯГУШАЧИЙ МЕШОК — 1–2 drawImage (объёмный Squash & Stretch от корня + лёгкий блик)
            if (preset === 'frog_sac') {
                const wave = Math.sin(time * 1.65 * spd + ph);
                const sx = 1 + 0.13 * str * wave;
                const sy = 1 - 0.10 * str * wave;
                const tilt = 0.035 * str * Math.sin(time * 1.65 * spd + ph - 0.4);
                g.save();
                g.rotate(tilt);
                g.scale(sx, sy);
                g.drawImage(srcCanvas, -px, -py, w, h);
                const breath = Math.max(0, wave);
                if (breath > 0.05 && str > 0.05) {
                    const buf = getMutFxBuffer(mut.id, w, h);
                    const bctx = buf.ctx;
                    bctx.clearRect(0, 0, buf.w, buf.h);
                    bctx.globalCompositeOperation = 'source-over';
                    bctx.drawImage(srcCanvas, 0, 0, buf.w, buf.h);
                    bctx.globalCompositeOperation = 'source-atop';
                    const hl = bctx.createRadialGradient(buf.w * 0.45, buf.h * 0.35, 2, buf.w * 0.45, buf.h * 0.35, Math.max(buf.w, buf.h) * 0.48);
                    hl.addColorStop(0, `rgba(255, 240, 225, ${0.26 * breath * str})`);
                    hl.addColorStop(1, 'rgba(0,0,0,0)');
                    bctx.fillStyle = hl; bctx.fillRect(0, 0, buf.w, buf.h);
                    bctx.globalCompositeOperation = 'source-over';
                    g.drawImage(buf.canvas, -px, -py, w, h);
                }
                g.restore();
                return;
            }

            // 3. 🫧 ЯНТАРНЫЙ ВОЛДЫРЬ — спазм max(0,sin)^6 от корня (1–2 drawImage, 0 треугольников!)
            if (preset === 'amber_blister') {
                const sp = Math.pow(Math.max(0, Math.sin(time * 1.85 * spd + ph)), 6);
                const sx = 1 + 0.18 * str * sp;
                const sy = 1 - 0.11 * str * sp;
                g.save();
                g.scale(sx, sy);
                g.drawImage(srcCanvas, -px, -py, w, h);
                if (sp > 0.06 && str > 0.05) {
                    g.save();
                    g.globalCompositeOperation = 'screen';
                    g.globalAlpha = Math.min(0.65, sp * 0.55 * str);
                    g.drawImage(srcCanvas, -px, -py, w, h);
                    g.restore();
                }
                g.restore();
                return;
            }

            // 4. 🫠 СТЕКАЮЩЕЕ ЛИЦО — быстрые 10 полос без ctx.clip()
            if (preset === 'melting_face') {
                const STRIPS = 10;
                const sh = h / STRIPS;
                const wave = 0.5 + 0.5 * Math.sin(time * 0.55 * spd + ph);
                const side = Math.sin(time * 0.4 * spd + ph);
                for (let i = 0; i < STRIPS; i++) {
                    const v = i / STRIPS;
                    const droop = Math.pow(v, 2.0) * h * 0.22 * str * wave;
                    const pullX = Math.pow(v, 1.8) * w * 0.06 * str * side;
                    const narrow = 1 - 0.10 * str * Math.pow(v, 1.7) * wave;
                    const dw = w * narrow;
                    g.drawImage(srcCanvas, 0, i * sh, w, sh + 1.2, -px * narrow + pullX, i * sh - py + droop, dw, sh + 1.2 + droop * 0.12);
                }
                return;
            }

            // 5. 👁️ СОННЫЙ ГЛАЗ — личный кэш-буфер без пересоздания!
            if (preset === 'sleepy_eye') {
                const eKey = mut.id;
                let es = state.eyeStates[eKey];
                if (!es) { es = { nextAt: time + 1.5 + Math.random() * 3.0, startAt: -10, dur: 0.42 }; state.eyeStates[eKey] = es; }
                if (time >= es.nextAt) {
                    es.startAt = time;
                    es.dur = Math.max(0.18, 0.42 / Math.max(0.3, spd));
                    es.nextAt = time + es.dur + (2.0 + Math.random() * 3.8) / Math.max(0.3, spd);
                }
                const el = time - es.startAt;
                const closeAmt = (el >= 0 && el <= es.dur) ? Math.sin((el / es.dur) * Math.PI) : 0;

                if (mut.eyeMode === 'frames') {
                    const fc = Math.max(2, mut.eyeFrames || 2);
                    const fIdx = Math.min(fc - 1, Math.floor(closeAmt * fc));
                    const fw = w / fc;
                    g.drawImage(srcCanvas, fIdx * fw, 0, fw, h, -fw * pivotX, -py, fw, h);
                    return;
                }

                const buf = getMutFxBuffer(mut.id, w, h);
                const bctx = buf.ctx, cw = buf.w, ch = buf.h;
                bctx.clearRect(0, 0, cw, ch);
                bctx.globalCompositeOperation = 'source-over';
                bctx.drawImage(srcCanvas, 0, 0, cw, ch);
                bctx.globalCompositeOperation = 'source-atop';

                const restDroop = 0.14 * Math.min(1.5, str);
                const topLidH = ch * (restDroop + closeAmt * (0.58 - restDroop));
                const botLidH = ch * (0.06 + closeAmt * 0.42);
                const skinCol = mut.accentColor || '#8f7766';

                bctx.fillStyle = skinCol;
                bctx.beginPath(); bctx.moveTo(-4, -4); bctx.lineTo(cw + 4, -4); bctx.lineTo(cw + 4, topLidH);
                bctx.quadraticCurveTo(cw * 0.5, topLidH + ch * 0.12 * (1 - closeAmt * 0.6), -4, topLidH);
                bctx.closePath(); bctx.fill();
                bctx.strokeStyle = 'rgba(20,14,12,0.72)'; bctx.lineWidth = Math.max(2, ch * 0.05);
                bctx.beginPath(); bctx.moveTo(-4, topLidH); bctx.quadraticCurveTo(cw * 0.5, topLidH + ch * 0.12 * (1 - closeAmt * 0.6), cw + 4, topLidH); bctx.stroke();

                const botY = ch - botLidH;
                bctx.fillStyle = skinCol;
                bctx.beginPath(); bctx.moveTo(-4, ch + 4); bctx.lineTo(cw + 4, ch + 4); bctx.lineTo(cw + 4, botY);
                bctx.quadraticCurveTo(cw * 0.5, botY - ch * 0.08 * (1 - closeAmt * 0.5), -4, botY);
                bctx.closePath(); bctx.fill();
                bctx.globalCompositeOperation = 'source-over';

                const driftX = Math.sin(time * 0.9 * spd + ph) * 2.0 * str;
                const driftY = Math.cos(time * 0.7 * spd + ph) * 1.2 * str;
                g.drawImage(buf.canvas, -px + driftX, -py + driftY, w, h);
                return;
            }

            // 6. 💚 ПОДКОЖНЫЙ СВЕТ
            if (preset === 'subdermal_glow') {
                g.drawImage(srcCanvas, -px, -py, w, h);
                return;
            }

            // 7. 🐛 ШЕВЕЛЕНИЕ ПОД КОЖЕЙ — лёгкая сетка 3×3 (18 треугольников вместо 72) + личный буфер без пересоздания!
            const buf = getMutFxBuffer(mut.id, w, h);
            const bctx = buf.ctx, cw = buf.w, ch = buf.h;
            bctx.clearRect(0, 0, cw, ch);
            bctx.globalCompositeOperation = 'source-over';
            bctx.drawImage(srcCanvas, 0, 0, cw, ch);
            bctx.globalCompositeOperation = 'source-atop';
            const ox = cw * (0.5 + Math.cos(time * 1.9 * spd + ph) * 0.24);
            const oy = ch * (0.5 + Math.sin(time * 1.45 * spd + ph) * 0.24);
            const sh = bctx.createRadialGradient(cw - ox, ch - oy, 2, cw - ox, ch - oy, Math.max(cw, ch) * 0.42);
            sh.addColorStop(0, `rgba(25, 8, 8, ${0.36 * str})`); sh.addColorStop(1, 'rgba(0,0,0,0)');
            bctx.fillStyle = sh; bctx.fillRect(0, 0, cw, ch);
            const hi = bctx.createRadialGradient(ox, oy, 1, ox, oy, Math.max(cw, ch) * 0.38);
            hi.addColorStop(0, `rgba(255, 215, 195, ${0.32 * str})`); hi.addColorStop(1, 'rgba(0,0,0,0)');
            bctx.fillStyle = hi; bctx.fillRect(0, 0, cw, ch);
            bctx.globalCompositeOperation = 'source-over';

            const GRID = 3;
            const verts = [];
            for (let r = 0; r <= GRID; r++) {
                const row = [], v = r / GRID;
                for (let c = 0; c <= GRID; c++) {
                    const u = c / GRID;
                    const pin = Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
                    const t = time * 2.0 * spd + ph;
                    const wx = Math.sin(u * 6.0 + t) * Math.cos(v * 5.0 - t * 0.7) * 6.0 * str * pin;
                    const wy = Math.cos(u * 5.5 - t * 0.8) * Math.sin(v * 6.0 + t * 1.1) * 6.0 * str * pin;
                    row.push({ u: u * cw, v: v * ch, x: u * w - px + wx, y: v * h - py + wy });
                }
                verts.push(row);
            }
            for (let r = 0; r < GRID; r++) {
                for (let c = 0; c < GRID; c++) {
                    const tl = verts[r][c], tr = verts[r][c + 1], bl = verts[r + 1][c], br = verts[r + 1][c + 1];
                    drawTexturedTriangleFast(g, buf.canvas, tl.u, tl.v, tr.u, tr.v, br.u, br.v, tl.x, tl.y, tr.x, tr.y, br.x, br.y);
                    drawTexturedTriangleFast(g, buf.canvas, tl.u, tl.v, br.u, br.v, bl.u, bl.v, tl.x, tl.y, br.x, br.y, bl.x, bl.y);
                }
            }
        }

function updateAndDrawViscousDrips(g, poolKey, originX, originY, mut, time, dt, staticPose) {
            const str = (mut.strength !== undefined ? mut.strength : 100) / 100;
            const spd = (mut.speed !== undefined ? mut.speed : 100) / 100;
            const interval = Math.max(0.55, 2.3 / Math.max(0.25, spd));
            const swellT = Math.max(0.2, 0.78 / Math.max(0.3, spd));
            const dropR = Math.max(3, 6.2 * Math.pow(str, 0.55));
            const col = mut.accentColor || '#e5a93c';

            let pool = state.dripPools[poolKey];
            if (!pool) { pool = { lastSpawn: time - interval * 0.6, drops: [] }; state.dripPools[poolKey] = pool; }

            if (!staticPose) {
                if (time - pool.lastSpawn >= interval) {
                    pool.lastSpawn = time + (Math.random() - 0.5) * interval * 0.22;
                    pool.drops.push({ state: 'swell', age: 0, x: originX, y: originY, startX: originX, startY: originY, vy: 8, r: dropR });
                    if (pool.drops.length > 14) pool.drops.shift();
                }
                for (let i = pool.drops.length - 1; i >= 0; i--) {
                    const dr = pool.drops[i];
                    dr.age += dt;
                    if (dr.state === 'swell') {
                        dr.x = originX; dr.y = originY + (dr.age / swellT) * dr.r * 1.4;
                        dr.startX = originX; dr.startY = originY;
                        if (dr.age >= swellT) { dr.state = 'fall'; dr.vy = 22; }
                    } else {
                        dr.vy += 470 * spd * dt;
                        dr.y += dr.vy * dt;
                        if (dr.y - dr.startY > 310) pool.drops.splice(i, 1);
                    }
                }
            }

            pool.drops.forEach(dr => {
                const fallDist = dr.y - dr.startY;
                let alpha = 0.92, sx = 1, sy = 1;
                if (dr.state === 'swell') { const u = Math.min(1, dr.age / swellT); sx = 0.2 + 0.8 * u; sy = sx * (1 + u * 0.32); }
                else { const stretch = 1 + Math.min(1.9, dr.vy / 250); sy = stretch; sx = 1 / Math.sqrt(stretch); if (fallDist > 190) alpha = Math.max(0, 1 - (fallDist - 190) / 120) * 0.92; }
                if (alpha <= 0.02) return;

                if (fallDist > 2 && fallDist < 58) {
                    const neckFade = 1 - fallDist / 58, neckW = Math.max(0.8, dr.r * 0.52 * neckFade);
                    g.save(); g.globalAlpha = alpha * 0.78 * neckFade; g.fillStyle = col;
                    g.beginPath();
                    g.moveTo(dr.startX - neckW * 1.3, dr.startY);
                    g.quadraticCurveTo((dr.startX + dr.x) * 0.5 - neckW * 0.3, (dr.startY + dr.y) * 0.5, dr.x - neckW * 0.8, dr.y - dr.r * 0.5);
                    g.lineTo(dr.x + neckW * 0.8, dr.y - dr.r * 0.5);
                    g.quadraticCurveTo((dr.startX + dr.x) * 0.5 + neckW * 0.3, (dr.startY + dr.y) * 0.5, dr.startX + neckW * 1.3, dr.startY);
                    g.closePath(); g.fill(); g.restore();
                }

                g.save(); g.translate(dr.x, dr.y); g.scale(sx, sy); g.globalAlpha = alpha;
                const r = dr.r;
                g.fillStyle = col; g.strokeStyle = 'rgba(20, 12, 6, 0.55)'; g.lineWidth = 1.1;
                g.beginPath();
                g.moveTo(0, -r * 1.55);
                g.bezierCurveTo(r * 0.95, -r * 0.3, r, r * 0.65, 0, r);
                g.bezierCurveTo(-r, r * 0.65, -r * 0.95, -r * 0.3, 0, -r * 1.55);
                g.closePath(); g.fill(); g.stroke();
                g.fillStyle = 'rgba(255, 255, 245, 0.78)';
                g.beginPath(); g.ellipse(-r * 0.28, r * 0.1, r * 0.24, r * 0.38, -0.2, 0, Math.PI * 2); g.fill();
                g.restore();
            });
        }

function updateAndDrawSpores(g, poolKey, originX, originY, mut, time, dt, staticPose) {
            let pool = state.sporePools[poolKey];
            if (!pool) { pool = { lastSpawn: time, items: [] }; state.sporePools[poolKey] = pool; }
            if (!staticPose) {
                if (time - pool.lastSpawn >= 0.45) {
                    pool.lastSpawn = time + Math.random() * 0.5;
                    pool.items.push({ x: originX + (Math.random() - 0.5) * 32, y: originY + (Math.random() - 0.5) * 18, vx: (Math.random() - 0.5) * 14, vy: 16 + Math.random() * 18, age: 0, life: 2.4 + Math.random() * 1.5, r: 1.2 + Math.random() * 1.6 });
                    if (pool.items.length > 20) pool.items.shift();
                }
                for (let i = pool.items.length - 1; i >= 0; i--) {
                    const sp = pool.items[i]; sp.age += dt;
                    sp.x += (sp.vx + Math.sin(time * 2 + i) * 6) * dt; sp.y += sp.vy * dt;
                    if (sp.age >= sp.life) pool.items.splice(i, 1);
                }
            }
            g.save();
            pool.items.forEach(sp => {
                const a = Math.sin((sp.age / sp.life) * Math.PI) * 0.65;
                g.fillStyle = `rgba(226, 232, 200, ${a})`;
                g.beginPath(); g.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2); g.fill();
            });
            g.restore();
        }

function drawSubdermalGlow(g, wx, wy, mut, time) {
            const str = (mut.strength !== undefined ? mut.strength : 100) / 100;
            const spd = (mut.speed !== undefined ? mut.speed : 100) / 100;
            const wave = Math.pow(Math.max(0, Math.sin(time * 1.5 * spd + (mut.phase || 0))), 3);
            const rad = Math.max(25, 92 * str * (0.9 + 0.16 * wave));
            g.save();
            g.globalCompositeOperation = mut.blendMode === 'lighter' ? 'lighter' : 'screen';
            g.globalAlpha = Math.min(1, (0.35 + 0.45 * wave) * str * (mut.opacity !== undefined ? mut.opacity : 1));
            const gr = g.createRadialGradient(wx, wy, 2, wx, wy, rad);
            gr.addColorStop(0, mut.accentColor || '#7ee081');
            gr.addColorStop(0.5, mut.accentColor || '#7ee081');
            gr.addColorStop(1, 'rgba(0,0,0,0)');
            g.fillStyle = gr; g.beginPath(); g.arc(wx, wy, rad, 0, Math.PI * 2); g.fill();
            g.restore();
        }

function drawMovableLightAndDust(g, lx, ly, lightCfg, time, customParticles = null) {
            if (!lightCfg || lightCfg.intensity <= 0) return;
            const intensity = lightCfg.intensity / 100;
            const flicker = 0.93 + Math.sin(time * 15 * ((lightCfg.flickerSpeed || 100) / 100)) * 0.045 + Math.cos(time * 26) * 0.025;
            g.save(); g.globalCompositeOperation = 'screen';
            const coreR = Math.max(18, lightCfg.glowRadius * 0.34 * flicker);
            const coreGrad = g.createRadialGradient(lx, ly, 1, lx, ly, coreR);
            coreGrad.addColorStop(0, `rgba(255, 250, 215, ${Math.min(1, 0.92 * intensity)})`);
            coreGrad.addColorStop(0.45, `rgba(255, 180, 68, ${Math.min(1, 0.65 * intensity)})`);
            coreGrad.addColorStop(1, 'rgba(225, 90, 15, 0)');
            g.fillStyle = coreGrad; g.beginPath(); g.arc(lx, ly, coreR, 0, Math.PI * 2); g.fill();
            const haloR = Math.max(35, lightCfg.glowRadius * flicker);
            const haloGrad = g.createRadialGradient(lx, ly, 4, lx, ly, haloR);
            haloGrad.addColorStop(0, `rgba(255, 185, 78, ${Math.min(1, 0.68 * intensity)})`);
            haloGrad.addColorStop(0.42, `rgba(245, 122, 28, ${Math.min(1, 0.38 * intensity)})`);
            haloGrad.addColorStop(1, 'rgba(0,0,0,0)');
            g.fillStyle = haloGrad; g.beginPath(); g.arc(lx, ly, haloR, 0, Math.PI * 2); g.fill();
            const pList = customParticles || state.particles;
            const count = Math.min(pList.length, Math.max(0, lightCfg.dustCount || 0));
            const maxDustR = Math.max(12, lightCfg.dustRadius || 48);
            for (let i = 0; i < count; i++) {
                const sp = pList[i];
                const a = sp.angle + time * sp.speed * 0.55;
                const r = 8 + ((sp.distFrac * maxDustR + time * 9 * sp.speed) % maxDustR);
                const sx = lx + Math.cos(a) * r, sy = ly + Math.sin(a * 1.15) * r - r * 0.18;
                const alpha = Math.min(1, Math.max(0, 1 - r / (maxDustR + 4)) * (0.62 + 0.38 * Math.sin(time * 4.8 + sp.phase)) * 0.9 * intensity);
                if (alpha > 0.03) { g.fillStyle = `rgba(255, 208, 102, ${alpha})`; g.beginPath(); g.arc(sx, sy, sp.size, 0, Math.PI * 2); g.fill(); }
            }
            g.restore();
        }

window.MonsterRigPlayer = (function createRuntimeMonsterRigPlayer() {
            let activeLoopId = null, activeVisibilityHandler = null, runToken = 0;
            const CACHE_LIMIT = 8;
            const bankCache = {}, doorCache = {};
            const runtimeParticles = [];
            for (let i = 0; i < 60; i++) {
                runtimeParticles.push({ angle: (i / 60) * Math.PI * 2 + ((i * 17) % 10) * 0.05, distFrac: ((i * 29) % 100) / 100, speed: 0.35 + (((i * 13) % 75) / 100), size: 1.0 + (((i * 7) % 15) / 10), phase: ((i * 23) % 62) * 0.1 });
            }

            function disposeEntry(entry, visited) {
                if (!entry || typeof entry !== 'object') return;
                if (typeof HTMLCanvasElement !== 'undefined' && entry instanceof HTMLCanvasElement) {
                    entry.width = 0; entry.height = 0;
                    return;
                }
                const seen = visited || new WeakSet();
                if (seen.has(entry)) return;
                seen.add(entry);
                if (Array.isArray(entry)) {
                    for (let i = 0; i < entry.length; i++) disposeEntry(entry[i], seen);
                } else {
                    Object.keys(entry).forEach(k => disposeEntry(entry[k], seen));
                }
            }
            function setBoundedCache(obj, key, val) {
                if (Object.prototype.hasOwnProperty.call(obj, key)) {
                    if (obj[key] !== val) disposeEntry(obj[key]);
                    delete obj[key];
                }
                obj[key] = val; const keys = Object.keys(obj);
                while (keys.length > CACHE_LIMIT) {
                    const oldKey = keys.shift();
                    disposeEntry(obj[oldKey]);
                    delete obj[oldKey];
                }
            }
            function touchCache(obj, key) { if (!Object.prototype.hasOwnProperty.call(obj, key)) return undefined; const v = obj[key]; delete obj[key]; obj[key] = v; return v; }
            function clearCache() {
                Object.keys(bankCache).forEach(k => { disposeEntry(bankCache[k]); delete bankCache[k]; });
                Object.keys(doorCache).forEach(k => { disposeEntry(doorCache[k]); delete doorCache[k]; });
                Object.keys(mutFxBuffers).forEach(k => {
                    const buf = mutFxBuffers[k];
                    if (buf && buf.canvas) { buf.canvas.width = 0; buf.canvas.height = 0; }
                    delete mutFxBuffers[k];
                });
            }
            function safePath(s) { const str = String(s || '').trim(); if (!str || /^(data:|blob:)/i.test(str)) return str; try { return encodeURI(decodeURI(str)); } catch (e) { return encodeURI(str); } }
            function loadImgCandidates(fileHint, dirs, assetBase) {
                if (!fileHint) return Promise.resolve(null);
                const base = assetBase ? (assetBase.endsWith('/') ? assetBase : assetBase + '/') : '';
                const clean = String(fileHint).trim().replace(/\\/g, '/').replace(/^\.\//, ''), baseName = clean.split('/').pop() || clean;
                const list = [];
                if (/^(data:|blob:|https?:|file:|\/)/i.test(clean)) list.push(safePath(clean));
                else {
                    if (base) list.push(safePath(base + clean)); list.push(safePath(clean));
                    (dirs || []).forEach(d => { const nd = d ? (d.endsWith('/') ? d : d + '/') : ''; if (base) list.push(safePath(base + nd + baseName)); list.push(safePath(nd + baseName)); });
                }
                return new Promise(res => { let i = 0; function next() { if (i >= list.length) { res(null); return; } const im = new Image(); im.onload = () => res(im); im.onerror = () => next(); im.src = list[i++]; } next(); });
            }
            function ensureCanvas(target, opts) {
                if (target instanceof HTMLCanvasElement) {
                    if (opts.width) target.width = opts.width; else if (!target.width) target.width = target.clientWidth || 1280;
                    if (opts.height) target.height = opts.height; else if (!target.height) target.height = target.clientHeight || 720;
                    return target;
                }
                let c = target.querySelector('canvas.monster-rig-canvas');
                if (!c) { c = document.createElement('canvas'); c.className = 'monster-rig-canvas'; c.style.cssText = 'width:100%;height:100%;display:block;'; target.appendChild(c); }
                c.width = opts.width || target.clientWidth || 1280; c.height = opts.height || target.clientHeight || 720;
                return c;
            }

            async function prepareMemberBank(mem, viewKey, opts, allowSheetOverride = true) {
                const cfg = mem.config || mem, vcfg = (cfg.views && cfg.views[viewKey]) || cfg.views.front;
                const fHint = (allowSheetOverride && opts.sheetSrc) || (vcfg && vcfg.fileHint) || (viewKey === 'front' ? cfg.fileHint : '') || '';
                const cKey = `${mem.id}_${viewKey}_${fHint}`, cached = touchCache(bankCache, cKey);
                if (cached) return cached;
                const img = await loadImgCandidates(fHint, ['персонажи/', 'монстры/', 'npc/', 'события/', ''], opts.assetBase);
                if (!img) return null;
                const scale = 780 / img.height, bgMode = detectImageBgMode(img, cfg.bgMode || 'auto'), thr = cfg.bgThreshold || 32;
                const bank = {
                    loaded: true, mutations: {},
                    singleUpper: null,
                    singleLeftLeg: null,
                    singleRightLeg: null,
                    singleW: 1, singleH: 1
                };
                ['head', 'head_happy', 'head_angry', 'torso', 'rightArm', 'leftArm', 'legs', 'prop'].forEach(k => {
                    if ((k === 'head_happy' || k === 'head_angry') && vcfg.useThreeEmotions === false) return;
                    if (vcfg.crops && vcfg.crops[k]) bank[k] = extractRectToCanvas(img, vcfg.crops[k], bgMode, thr, scale, k.startsWith('head'), k.startsWith('head'));
                });
                if (viewKey !== 'front' && vcfg.altViewMode === 'auto_single' && typeof buildSingleFigureWalkBuffers === 'function') {
                    bank.singleUpper = document.createElement('canvas');
                    bank.singleLeftLeg = document.createElement('canvas');
                    bank.singleRightLeg = document.createElement('canvas');
                    buildSingleFigureWalkBuffers(img, bank, bgMode, thr, viewKey);
                }
                if (bank.legs && bank.legs.w > 4 && bank.legs.h > 4) {
                    const lw = bank.legs.w, lh = bank.legs.h;
                    const rCvs = document.createElement('canvas'); rCvs.width = lw; rCvs.height = lh;
                    rCvs.getContext('2d').drawImage(bank.legs.canvas, 0, 0, Math.ceil(lw * 0.52), lh, 0, 0, Math.ceil(lw * 0.52), lh);
                    bank.rightLeg = { canvas: rCvs, w: lw, h: lh };
                    const lCvs = document.createElement('canvas'); lCvs.width = lw; lCvs.height = lh;
                    const sx = Math.floor(lw * 0.48);
                    lCvs.getContext('2d').drawImage(bank.legs.canvas, sx, 0, lw - sx, lh, sx, 0, lw - sx, lh);
                    bank.leftLeg = { canvas: lCvs, w: lw, h: lh };
                }
                for (const m of (vcfg.mutations || [])) {
                    if (m.kind !== 'sprite') continue;
                    if (m.customImgHint) {
                        const cm = await loadImgCandidates(m.customImgHint, ['мутации/', 'персонажи/', 'монстры/', ''], opts.assetBase);
                        if (cm) {
                            const cs = Math.max(cm.width, cm.height) > 260 ? (210 / Math.max(cm.width, cm.height)) : 1;
                            const cmBg = detectImageBgMode(cm, cfg.bgMode || 'auto');
                            bank.mutations[m.id] = extractRectToCanvas(cm, { x1: 0, y1: 0, x2: 1, y2: 1 }, cmBg, thr, cs, true, false);
                            continue;
                        }
                    }
                    if (m.crop) bank.mutations[m.id] = extractRectToCanvas(img, m.crop, bgMode, thr, scale, true, false);
                }
                setBoundedCache(bankCache, cKey, bank); return bank;
            }

            async function prepareDoor(doorInfo, opts) {
                const fh = opts.doorImgSrc || (doorInfo && doorInfo.fileHint) || ''; if (!fh) return null;
                const cKey = `${(doorInfo && doorInfo.id) || 'd'}_${fh}`, cached = touchCache(doorCache, cKey); if (cached) return cached;
                const img = await loadImgCandidates(fh, ['Дом/двери/', 'события/двери/', 'события/', 'двери/', ''], opts.assetBase); if (!img) return null;
                const w = img.width, h = img.height, fg = document.createElement('canvas'); fg.width = w; fg.height = h;
                const fctx = fg.getContext('2d'); fctx.drawImage(img, 0, 0, w, h);
                let ok = false;
                try {
                    const idata = fctx.getImageData(0, 0, w, h), d = idata.data;
                    const box = (doorInfo && doorInfo.box) || { x1: 0.35, y1: 0.05, x2: 0.65, y2: 1.0 };
                    const bx1 = Math.floor(box.x1 * w), by1 = Math.floor(box.y1 * h), bx2 = Math.ceil(box.x2 * w), by2 = Math.ceil(box.y2 * h), cut = (doorInfo && doorInfo.darkThreshold) || 25;
                    for (let y = by1; y < by2; y++) for (let x = bx1; x < bx2; x++) {
                        const i = (y * w + x) * 4, luma = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
                        if (luma <= cut) d[i + 3] = 0; else if (luma <= cut + 12) d[i + 3] = Math.round(((luma - cut) / 12) * 255);
                    }
                    fctx.putImageData(idata, 0, 0); ok = true;
                } catch (e) {}
                const entry = { doorImg: img, doorFgCanvas: ok ? fg : null, loaded: true };
                setBoundedCache(doorCache, cKey, entry); return entry;
            }

            async function show(opts = {}) {
                stop();
                const myToken = ++runToken;
                const db = opts.database || window.MONSTER_DATABASE || window.NPC_DATABASE;
                if (!db || !opts.canvasOrContainer) return null;
                const doorsMap = db.doorsByApt || {};
                let doorInfo = opts.doorApt ? (doorsMap[opts.doorApt] || (Array.isArray(db.doors) && db.doors.find(d => d.aptNumber == opts.doorApt))) : null;
                const targetId = opts.sceneId || opts.npcId || (doorInfo && doorInfo.assignedSlotId) || Object.keys(db.characters || {})[0];
                const sceneEntry = (db.scenes && db.scenes[targetId]) || (db.characters && db.characters[targetId]);
                if (!sceneEntry) return null;
                if (!doorInfo && sceneEntry.assignedDoorId && Array.isArray(db.doors)) {
                    doorInfo = db.doors.find(d => d.id === sceneEntry.assignedDoorId) || null;
                }

                const members = Array.isArray(sceneEntry.members) && sceneEntry.members.length > 0
                    ? sceneEntry.members
                    : [{ id: sceneEntry.id, name: sceneEntry.name, visible: true, sceneOffset: { x: 0, y: 0, scale: 1, zOrder: 10, flipX: false }, config: sceneEntry }];

                const cvs = ensureCanvas(opts.canvasOrContainer, opts), g = cvs.getContext('2d');
                const context = opts.context || 'door_peek';
                const viewKey = opts.view || (context === 'walk_side' ? 'side' : (context === 'walk_away' ? 'back' : 'front'));
                const isWalkContext = context === 'walk_side' || context === 'walk_away';
                const transparentBg = opts.transparentBg !== undefined ? !!opts.transparentBg : true;
                // Ограничение FPS для мобильной производительности (по умолчанию 30 FPS!)
                const targetFps = Math.max(10, Math.min(60, Number(opts.fps) || 30));
                const minFrameMs = 1000 / targetFps;
                const allowSheetOverride = members.length === 1;

                const banksByMem = {}, resolvedViewByMem = {};
                for (const m of members) {
                    const primaryBank = await prepareMemberBank(m, viewKey, opts, allowSheetOverride);
                    if (myToken !== runToken) return null;
                    if (primaryBank) {
                        banksByMem[m.id] = primaryBank;
                        resolvedViewByMem[m.id] = viewKey;
                    } else {
                        banksByMem[m.id] = await prepareMemberBank(m, 'front', opts, allowSheetOverride);
                        resolvedViewByMem[m.id] = 'front';
                        if (myToken !== runToken) return null;
                    }
                }
                const doorEntry = context === 'door_peek' ? await prepareDoor(doorInfo, opts) : null;
                if (myToken !== runToken) return null;

                let emotion = opts.emotion || 'neutral', mode = opts.mode || 'idle';
                const memberEmotions = members.map(m => (opts.emotion !== undefined ? opts.emotion : (m.emotion || 'neutral')));
                const memberModes = members.map(m => (opts.mode !== undefined ? opts.mode : (m.animMode || 'idle')));
                const memberPoses = members.map(() => ({ leanX: 0, headTilt: 0 }));
                let emerge = context === 'door_peek' ? (opts.emerge !== undefined ? Number(opts.emerge) : 0.08) : 1.0;
                let targetEmerge = opts.targetEmerge !== undefined ? Number(opts.targetEmerge) : 1.0;
                let lanternAngle = 0.015, lanternVel = 0;
                let lastDrawMs = 0, lastT = 0;
                const tic = { nextAt: 2.8, startAt: -10, dir: 1 };

                function getRuntimeMemberOffset(mem) {
                    const base = (mem && mem.sceneOffset) || { x: 0, y: 0, scale: 1, zOrder: 10, flipX: false };
                    if (context === 'door_peek' && doorInfo && doorInfo.id && mem && mem.sceneOffsetsByDoorId && mem.sceneOffsetsByDoorId[doorInfo.id]) {
                        return mem.sceneOffsetsByDoorId[doorInfo.id];
                    }
                    if (mem && mem.sceneOffsetsByContext && mem.sceneOffsetsByContext[context]) {
                        return mem.sceneOffsetsByContext[context];
                    }
                    return base;
                }

                function loop(ts) {
                    if (myToken !== runToken) return;
                    if (typeof document !== 'undefined' && document.hidden) { activeLoopId = null; return; }
                    if (lastDrawMs && (ts - lastDrawMs) < minFrameMs * 0.92) {
                        activeLoopId = requestAnimationFrame(loop); return;
                    }
                    lastDrawMs = ts;
                    const t = (ts || 0) * 0.001, dt = Math.min(0.06, Math.max(0.005, t - lastT || (1 / targetFps))); lastT = t;
                    const W = cvs.width, H = cvs.height;
                    g.clearRect(0, 0, W, H);
                    emerge += (targetEmerge - emerge) * Math.min(1, dt * 3.8);

                    const m0Talk = (memberModes[0] || mode) === 'talk';
                    const natSway = Math.sin(t * 2.05) * 0.035 + (m0Talk ? Math.sin(t * 4.6) * 0.025 : 0);
                    lanternVel += (natSway - lanternAngle) * 0.08;
                    lanternVel *= 0.92; lanternAngle += lanternVel;

                    const pl = context === 'door_peek'
                        ? ((doorInfo && sceneEntry.doorPlacementsByDoorId && sceneEntry.doorPlacementsByDoorId[doorInfo.id]) || (doorInfo && doorInfo.doorPlacement) || (sceneEntry.placements && sceneEntry.placements.door_peek) || sceneEntry.doorPlacement || { offsetX: 0, offsetY: 45, scale: 0.92, flipX: false, shadowDepth: 60 })
                        : ((sceneEntry.placements && sceneEntry.placements[context]) || { offsetX: 0, offsetY: 0, scale: 0.90, flipX: false, shadowDepth: 60 });
                    const sortedMems = [...members].sort((a, b) => (getRuntimeMemberOffset(a).zOrder || 0) - (getRuntimeMemberOffset(b).zOrder || 0));

                    function renderMemsInStage() {
                        const memberLights = [];
                        if (memberModes.includes('quiet_tic') && t >= tic.nextAt) {
                            tic.startAt = t;
                            tic.dir = Math.random() > 0.5 ? 1 : -1;
                            tic.nextAt = t + 2.5 + Math.random() * 2.5;
                        }
                        sortedMems.forEach(mem => {
                            if (mem.visible === false) return;
                            const bank = banksByMem[mem.id]; if (!bank) return;
                            const memViewKey = resolvedViewByMem[mem.id] || 'front';
                            const cfg = mem.config || mem, vcfg = (cfg.views && cfg.views[memViewKey]) || cfg.views.front;
                            const off = getRuntimeMemberOffset(mem);
                            const p = vcfg.parts, deg = Math.PI / 180;
                            const mIdx = Math.max(0, members.indexOf(mem));
                            const memEmo = memberEmotions[mIdx] || emotion;
                            const memMode = memberModes[mIdx] || mode;
                            const isTalk = memMode === 'talk', isLook = memMode === 'look';
                            const mp = memberPoses[mIdx] || (memberPoses[mIdx] = { leanX: 0, headTilt: 0 });
                            const targetLeanX = isLook ? -5 : (isTalk ? 3 : 0);
                            const targetHeadTilt = isLook ? 0.065 : (isTalk ? -0.03 : 0.012);
                            mp.leanX += (targetLeanX - mp.leanX) * Math.min(1, dt * 3.6);
                            mp.headTilt += (targetHeadTilt - mp.headTilt) * Math.min(1, dt * 4.2);
                            const tM = t + mIdx * 1.35;

                            const breathFreq = isTalk ? 2.4 : (isLook ? 2.6 : 1.75);
                            let breath = Math.sin(tM * breathFreq), delayedW = Math.sin(tM * breathFreq - 0.55);
                            let eTRot = 0, eHRot = 0, eTX = 0, eTY = 0, eSX = 1, eSY = 1, eLArm = 0, eRArm = 0;
                            if (memMode === 'gurgle') { const c = (tM * 0.42) % 1; const gv = c < 0.42 ? Math.sin((c / 0.42) * Math.PI * 0.5) : (c < 0.58 ? 1 + Math.sin(tM * 18) * 0.05 : Math.cos(((c - 0.58) / 0.42) * Math.PI * 0.5)); breath = gv * 2 - 0.6; eTY = -gv * 8; eSX = 1 + gv * 0.03; eSY = 1 + gv * 0.02; }
                            else if (memMode === 'serene_tilt') { const sw = Math.sin(tM * 0.55); eTRot = sw * 0.07; eTX = sw * 12; eHRot = sw * 0.18; }
                            else if (memMode === 'quiet_tic') { breath = Math.sin(tM * 0.9) * 0.25; const el = t - (tic.startAt + mIdx * 0.45); if (el >= 0 && el < 0.22) eHRot = Math.sin((el / 0.22) * Math.PI) * Math.cos(el * 55) * 0.22 * tic.dir; }
                            else if (memMode === 'seaweed_wave') { eTX = Math.sin(tM * 1.35) * 10; eTRot = Math.sin(tM * 1.35 - 0.65) * 0.06; eHRot = Math.sin(tM * 1.35 - 1.3) * 0.14; }
                            else if (memMode === 'spasm_freeze') { const sp = Math.pow(Math.max(0, Math.sin(tM * 0.95)), 8); eSX = 1 + sp * 0.06; eSY = 1 - sp * 0.04; eHRot = sp * 0.1; }

                            const talkNod = isTalk ? (Math.sin(tM * 9.5) * 0.024 + Math.cos(tM * 14.2) * 0.014) : 0;
                            const talkChinY = isTalk ? Math.abs(Math.sin(tM * 9.5)) * 2.0 : 0;
                            const talkRArm = isTalk ? (0.12 + Math.sin(tM * 4.5) * 0.09) : 0;
                            const talkLArm = isTalk ? (Math.sin(tM * 3.8) * 0.025) : 0;
                            const memLantern = mIdx === 0 ? lanternAngle : (Math.sin(tM * 2.05) * 0.035 + (isTalk ? Math.sin(tM * 4.6) * 0.025 : 0));

                            const walkPhase = tM * 4.8 * ((Number(opts.walkSpeed) || 100) / 100);
                            const stepSwing = isWalkContext ? Math.sin(walkPhase) : 0;
                            const stepBounce = isWalkContext ? Math.abs(Math.cos(walkPhase)) * 7.5 : 0;

                            const swayX = mp.leanX + Math.sin(tM * 0.8) * 2.2 + eTX;
                            const lArmRot = p.leftArm.rot * deg - delayedW * 0.016 + talkLArm + eLArm + (vcfg.propPendulumSwing ? memLantern * 0.12 : memLantern * 0.22) + (isWalkContext ? stepSwing * 0.10 : 0);
                            const rArmRot = p.rightArm.rot * deg + delayedW * 0.018 - talkRArm + eRArm - (isWalkContext ? stepSwing * 0.20 : 0);
                            const tr = {
                                legs: { x: p.legs.x, y: p.legs.y, rot: p.legs.rot * deg, scaleX: p.legs.scale, scaleY: p.legs.scale, pivotX: p.legs.pivotX, pivotY: p.legs.pivotY },
                                torso: { x: p.torso.x + swayX, y: p.torso.y - breath * 4 + eTY, rot: p.torso.rot * deg + mp.leanX * 0.002 + eTRot, scaleX: p.torso.scale * (1 + breath * 0.01) * eSX, scaleY: p.torso.scale * (1 + breath * 0.008) * eSY, pivotX: p.torso.pivotX, pivotY: p.torso.pivotY },
                                rightArm: { x: p.rightArm.x + swayX, y: p.rightArm.y - breath * 4.2 + eTY, rot: rArmRot, scaleX: p.rightArm.scale, scaleY: p.rightArm.scale, pivotX: p.rightArm.pivotX, pivotY: p.rightArm.pivotY },
                                leftArm: { x: p.leftArm.x + swayX, y: p.leftArm.y - breath * 4.2 + eTY, rot: lArmRot, scaleX: p.leftArm.scale, scaleY: p.leftArm.scale, pivotX: p.leftArm.pivotX, pivotY: p.leftArm.pivotY }
                            };
                            if (vcfg.propBehindTorso) {
                                const dxT = p.prop.x - p.torso.x, dyT = p.prop.y - p.torso.y;
                                const dTorsoRot = tr.torso.rot - p.torso.rot * deg;
                                const cosT = Math.cos(dTorsoRot), sinT = Math.sin(dTorsoRot);
                                const sxT = tr.torso.scaleX / Math.max(0.01, p.torso.scale);
                                const syT = tr.torso.scaleY / Math.max(0.01, p.torso.scale);
                                tr.prop = {
                                    x: tr.torso.x + (dxT * cosT - dyT * sinT) * sxT,
                                    y: tr.torso.y + (dxT * sinT + dyT * cosT) * syT,
                                    rot: p.prop.rot * deg + dTorsoRot,
                                    scaleX: p.prop.scale,
                                    scaleY: p.prop.scale,
                                    pivotX: p.prop.pivotX,
                                    pivotY: p.prop.pivotY
                                };
                            } else {
                                const dxP = p.prop.x - p.leftArm.x, dyP = p.prop.y - p.leftArm.y, cosL = Math.cos(lArmRot - p.leftArm.rot * deg), sinL = Math.sin(lArmRot - p.leftArm.rot * deg);
                                tr.prop = { x: tr.leftArm.x + (dxP * cosL - dyP * sinL) * p.leftArm.scale, y: tr.leftArm.y + (dxP * sinL + dyP * cosL) * p.leftArm.scale, rot: p.prop.rot * deg + (vcfg.propPendulumSwing ? memLantern : lArmRot), scaleX: p.prop.scale, scaleY: p.prop.scale, pivotX: p.prop.pivotX, pivotY: p.prop.pivotY };
                            }
                            const allow3Emo = vcfg.useThreeEmotions !== false;
                            const hk = (allow3Emo && memEmo === 'happy' && bank.head_happy && bank.head_happy.hasPixels) ? 'head_happy' : ((allow3Emo && memEmo === 'angry' && bank.head_angry && bank.head_angry.hasPixels) ? 'head_angry' : 'head');
                            const hp = p[hk] || p.head;
                            tr.head = { x: hp.x + swayX * 1.05, y: hp.y - breath * 4.4 + eTY + talkChinY * 0.6, rot: hp.rot * deg + mp.headTilt + talkNod + eHRot + Math.sin(tM * 1.1) * 0.015, scaleX: hp.scale, scaleY: hp.scale, pivotX: hp.pivotX, pivotY: hp.pivotY };

                            // Рекурсивное вычисление цепочек дочерних мутаций (parent -> child -> grandchild)
                            const mwMap = {}, mutMap = {};
                            (vcfg.mutations || []).forEach(m => { mutMap[m.id] = m; });
                            function resolveParent(pid, depth = 0) {
                                if (!pid || depth > 12) return tr.torso;
                                if (tr[pid]) return tr[pid];
                                if (mutMap[pid]) return resolveMut(mutMap[pid], depth + 1);
                                return tr.torso;
                            }
                            function resolveMut(m, depth = 0) {
                                if (mwMap[m.id]) return mwMap[m.id];
                                const par = resolveParent(m.parentId, depth);
                                const cp = Math.cos(par.rot), sp = Math.sin(par.rot), psx = Math.abs(par.scaleX), psy = Math.abs(par.scaleY);
                                const baseSc = m.scale !== undefined ? m.scale : 1;
                                const res = {
                                    x: par.x + (m.x * cp - m.y * sp) * psx,
                                    y: par.y + (m.x * sp + m.y * cp) * psy,
                                    rot: par.rot + (m.rot || 0) * deg,
                                    scaleX: baseSc * (m.scaleX !== undefined ? m.scaleX : 1) * psx * (m.flipX ? -1 : 1),
                                    scaleY: baseSc * (m.scaleY !== undefined ? m.scaleY : 1) * psy * (m.flipY ? -1 : 1)
                                };
                                mwMap[m.id] = res; return res;
                            }
                            (vcfg.mutations || []).forEach(m => resolveMut(m, 0));

                            // Динамическая привязка света к руке/лампе с поворотом и масштабом
                            const lightCfg = cfg.light;
                            let animLX = 380, animLY = 460;
                            if (lightCfg) {
                                const pk = lightCfg.attachTo || 'leftArm', pBase = p[pk] || p.leftArm, pAnim = tr[pk] || tr.leftArm;
                                const rlX = lightCfg.x - pBase.x, rlY = lightCfg.y - pBase.y, da = pAnim.rot - pBase.rot * deg;
                                const sr = pAnim.scaleX / Math.max(0.01, pBase.scale);
                                animLX = pAnim.x + (rlX * Math.cos(da) - rlY * Math.sin(da)) * sr;
                                animLY = pAnim.y + (rlX * Math.sin(da) + rlY * Math.cos(da)) * sr;
                            }

                            const drawToTarget = (tg) => {
                                if (memViewKey !== 'front' && vcfg.altViewMode === 'auto_single' && bank.singleW > 4) {
                                    const scx = 330, sBotY = 880 - stepBounce;
                                    if (lightCfg && lightCfg.intensity > 0 && viewKey === 'back') drawMovableLightAndDust(tg, animLX, animLY, lightCfg, t, runtimeParticles);
                                    tg.save(); tg.translate(scx, sBotY - bank.singleH * 0.42); tg.rotate(-stepSwing * (memViewKey === 'side' ? 0.22 : 0.08)); tg.drawImage(bank.singleRightLeg, -bank.singleW * 0.5, -bank.singleH * 0.58); tg.restore();
                                    tg.save(); tg.translate(scx, sBotY - bank.singleH * 0.42); tg.rotate(stepSwing * (memViewKey === 'side' ? 0.22 : 0.08)); tg.drawImage(bank.singleLeftLeg, -bank.singleW * 0.5, -bank.singleH * 0.58); tg.restore();
                                    tg.save(); tg.translate(scx, sBotY - bank.singleH * 0.5); tg.rotate(isWalkContext ? Math.sin(walkPhase) * 0.025 : 0); tg.drawImage(bank.singleUpper, -bank.singleW * 0.5, -bank.singleH * 0.5); tg.restore();
                                    return;
                                }
                                const drawP = (id, tObj) => {
                                    const po = bank[id]; if (!po || po.w <= 1) return;
                                    tg.save(); tg.translate(tObj.x, tObj.y); tg.rotate(tObj.rot); tg.scale(tObj.scaleX, tObj.scaleY);
                                    tg.drawImage(po.canvas, -po.w * tObj.pivotX, -po.h * tObj.pivotY, po.w, po.h); tg.restore();
                                };
                                const drawZ = (zId) => {
                                    const list = (vcfg.mutations || []).filter(m => m.visible && (m.depthZone || 'over_head') === zId);
                                    for (let i = list.length - 1; i >= 0; i--) {
                                        const m = list[i], mw = mwMap[m.id]; if (!mw) continue;
                                        if (m.kind === 'drip') updateAndDrawViscousDrips(tg, `${mem.id}_${m.id}`, mw.x, mw.y, m, t, dt, false);
                                        else if (m.kind === 'sprite' && bank.mutations[m.id]) {
                                            const po = bank.mutations[m.id];
                                            tg.save(); tg.globalAlpha = m.opacity !== undefined ? m.opacity : 1; tg.globalCompositeOperation = m.blendMode || 'source-over';
                                            tg.translate(mw.x, mw.y); tg.rotate(mw.rot); tg.scale(mw.scaleX, mw.scaleY);
                                            renderOrganicMutationSprite(tg, po.canvas, po.w, po.h, m.pivotX, m.pivotY, m, t);
                                            tg.restore();
                                        }
                                        if (m.preset === 'subdermal_glow') drawSubdermalGlow(tg, mw.x, mw.y, m, t);
                                        if (m.preset === 'amber_blister' && m.dripEnabled) updateAndDrawViscousDrips(tg, `${mem.id}_${m.id}_resin`, mw.x, mw.y + 18 * Math.abs(mw.scaleY), m, t, dt, false);
                                        if (m.preset === 'tentacle_wave' && m.sporesEnabled) updateAndDrawSpores(tg, `${mem.id}_${m.id}_spores`, mw.x, mw.y + 12 * Math.abs(mw.scaleY), m, t, dt, false);
                                    }
                                };
                                tg.save();
                                if (isWalkContext) tg.translate(0, -stepBounce);
                                if (lightCfg && lightCfg.intensity > 0 && viewKey === 'back') drawMovableLightAndDust(tg, animLX, animLY, lightCfg, t, runtimeParticles);
                                drawZ('behind_all');
                                if (isWalkContext && bank.leftLeg && bank.rightLeg && bank.leftLeg.w > 4) {
                                    const trL = { ...tr.legs }, trR = { ...tr.legs };
                                    if (context === 'walk_side') { trR.rot -= stepSwing * 0.22; trL.rot += stepSwing * 0.22; trR.x -= stepSwing * 14; trL.x += stepSwing * 14; }
                                    else { trR.y -= Math.max(0, stepSwing) * 18; trL.y -= Math.max(0, -stepSwing) * 18; }
                                    drawP('rightLeg', trR); drawP('leftLeg', trL);
                                } else { drawP('legs', tr.legs); }
                                if (vcfg.usePropLayer && vcfg.propBehindTorso) drawP('prop', tr.prop);
                                if (!vcfg.rightArmInFrontOfTorso) drawP('rightArm', tr.rightArm);
                                if (!vcfg.leftArmInFrontOfTorso) { if (vcfg.usePropLayer && !vcfg.propBehindTorso) drawP('prop', tr.prop); drawP('leftArm', tr.leftArm); }
                                drawZ('behind_torso'); if (vcfg.headInFrontOfTorso === false) drawP(hk, tr.head);
                                drawP('torso', tr.torso); drawZ('over_torso');
                                if (vcfg.headInFrontOfTorso !== false) drawP(hk, tr.head);
                                drawZ('over_head');
                                if (vcfg.rightArmInFrontOfTorso) drawP('rightArm', tr.rightArm);
                                if (vcfg.leftArmInFrontOfTorso) { if (vcfg.usePropLayer && !vcfg.propBehindTorso) drawP('prop', tr.prop); drawP('leftArm', tr.leftArm); }
                                drawZ('over_arms');
                                tg.restore();
                            };

                            g.save();
                            g.translate(STAGE_W * 0.5 + (off.x || 0), STAGE_H + (off.y || 0));
                            g.scale((off.scale || 1) * (off.flipX ? -1 : 1), off.scale || 1);
                            g.translate(-STAGE_W * 0.5, -STAGE_H);
                            drawToTarget(g);
                            if (lightCfg && lightCfg.intensity > 0 && viewKey !== 'back') drawMovableLightAndDust(g, animLX, animLY, lightCfg, t, runtimeParticles);
                            g.restore();

                            if (lightCfg && lightCfg.intensity > 0) {
                                const mSc = off.scale || 1, mFl = off.flipX ? -1 : 1;
                                memberLights.push({
                                    stageX: STAGE_W * 0.5 + (off.x || 0) + (animLX - STAGE_W * 0.5) * mSc * mFl,
                                    stageY: STAGE_H + (off.y || 0) + (animLY - STAGE_H) * mSc,
                                    light: lightCfg
                                });
                            }
                        });
                        return memberLights;
                    }

                    if (context === 'door_peek') {
                        const box = (doorInfo && doorInfo.box) || { x1: 0.35, y1: 0.05, x2: 0.65, y2: 1.0 };
                        const bx = box.x1 * W, by = box.y1 * H, bw = (box.x2 - box.x1) * W, bh = (box.y2 - box.y1) * H;
                        if (!transparentBg && doorEntry && doorEntry.doorImg) g.drawImage(doorEntry.doorImg, 0, 0, W, H);
                        const baseFit = Math.min((H * 0.92) / STAGE_H, (W * 0.52) / STAGE_W), sc = baseFit * (pl.scale || 0.92) * (0.82 + 0.18 * emerge);
                        const hideSlideX = (1 - emerge) * ((doorInfo && doorInfo.hingeSide === 'left') ? -bw * 0.35 : bw * 0.35);
                        const cx = bx + bw * 0.5 + (pl.offsetX || 0) * (W / 1200) + hideSlideX, botY = by + bh + (pl.offsetY || 45) * (H / 900);
                        const stageBaseX = cx - (STAGE_W * sc) * 0.5, stageBaseY = botY - STAGE_H * sc;
                        g.save(); g.beginPath(); g.rect(bx, by, bw, bh); g.clip();
                        g.save(); g.globalAlpha = Math.max(0, Math.min(1, emerge * 1.15));
                        g.translate(cx, botY); g.scale(sc * (pl.flipX ? -1 : 1), sc); g.translate(-STAGE_W * 0.5, -STAGE_H);
                        const doorLights = renderMemsInStage(); g.restore();
                        const shadowStrength = ((pl.shadowDepth !== undefined ? pl.shadowDepth : 65) / 100);
                        const darknessOverlay = Math.max(0, (1 - emerge) * 0.88 + shadowStrength * 0.25);
                        if (darknessOverlay > 0.01) { g.fillStyle = `rgba(2, 2, 2, ${Math.min(0.96, darknessOverlay)})`; g.fillRect(bx, by, bw, bh); }
                        const bottomVig = g.createLinearGradient(0, by + bh * 0.52, 0, by + bh);
                        bottomVig.addColorStop(0, 'rgba(0,0,0,0)'); bottomVig.addColorStop(0.7, `rgba(0,0,0,${0.65 * shadowStrength})`); bottomVig.addColorStop(1, 'rgba(0,0,0,0.96)');
                        g.fillStyle = bottomVig; g.fillRect(bx, by + bh * 0.52, bw, bh * 0.48);
                        g.restore();
                        if (doorEntry && doorEntry.doorFgCanvas) { g.save(); if (transparentBg) { g.beginPath(); g.rect(bx, by, bw, bh); g.clip(); } g.drawImage(doorEntry.doorFgCanvas, 0, 0, W, H); g.restore(); }
                        if (emerge > 0.05 && doorLights.length > 0) {
                            doorLights.forEach(dl => {
                                const effLX = pl.flipX ? (STAGE_W - dl.stageX) : dl.stageX;
                                const wLX = stageBaseX + effLX * sc, wLY = stageBaseY + dl.stageY * sc;
                                const spillA = (dl.light.intensity / 100) * emerge * 0.34;
                                const spill = g.createRadialGradient(wLX, wLY, 6, wLX, wLY, H * 0.36);
                                spill.addColorStop(0, `rgba(255, 165, 58, ${spillA})`); spill.addColorStop(0.45, `rgba(215, 92, 20, ${spillA * 0.42})`); spill.addColorStop(1, 'rgba(0,0,0,0)');
                                g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = spill; g.fillRect(0, 0, W, H); g.restore();
                            });
                        }
                    } else {
                        const baseFit = Math.min((H * 0.88) / STAGE_H, (W * 0.82) / STAGE_W), sc = baseFit * (pl.scale || 0.90);
                        g.save(); g.translate(W * 0.5 + (pl.offsetX || 0) * (W / 1200), H * 0.92 + (pl.offsetY || 0) * (H / 900));
                        g.scale(sc * (pl.flipX ? -1 : 1), sc); g.translate(-STAGE_W * 0.5, -STAGE_H);
                        renderMemsInStage(); g.restore();
                    }

                    if (myToken === runToken && (typeof document === 'undefined' || !document.hidden)) activeLoopId = requestAnimationFrame(loop);
                    else activeLoopId = null;
                }

                activeVisibilityHandler = () => {
                    if (myToken !== runToken) return;
                    if (document.hidden) { if (activeLoopId) { cancelAnimationFrame(activeLoopId); activeLoopId = null; } }
                    else if (!activeLoopId) activeLoopId = requestAnimationFrame(loop);
                };
                if (typeof document !== 'undefined') document.addEventListener('visibilitychange', activeVisibilityHandler);
                activeLoopId = requestAnimationFrame(loop);
                return {
                    setEmotion: (e, memberIndex) => {
                        if (memberIndex !== undefined && memberIndex !== null && memberIndex >= 0 && memberIndex < memberEmotions.length) {
                            memberEmotions[memberIndex] = e;
                        } else {
                            emotion = e;
                            for (let i = 0; i < memberEmotions.length; i++) memberEmotions[i] = e;
                        }
                    },
                    setMode: (m, memberIndex) => {
                        if (memberIndex !== undefined && memberIndex !== null && memberIndex >= 0 && memberIndex < memberModes.length) {
                            memberModes[memberIndex] = m;
                        } else {
                            mode = m;
                            for (let i = 0; i < memberModes.length; i++) memberModes[i] = m;
                        }
                    },
                    setEmerge: (v) => { targetEmerge = Math.max(0, Math.min(1, Number(v) || 0)); },
                    pushLantern: (impulse = 0.08) => { lanternVel += (Number(impulse) || 0.08); },
                    stop
                };
            }

            async function preload(opts = {}) {
                const db = opts.database || window.MONSTER_DATABASE || window.NPC_DATABASE;
                if (!db) return false;
                const doorsMap = db.doorsByApt || {};
                const doorInfo = opts.doorApt ? (doorsMap[opts.doorApt] || (Array.isArray(db.doors) && db.doors.find(d => d.aptNumber == opts.doorApt))) : null;
                const targetId = opts.sceneId || opts.npcId || (doorInfo && doorInfo.assignedSlotId) || Object.keys(db.characters || {})[0];
                const sceneEntry = (db.scenes && db.scenes[targetId]) || (db.characters && db.characters[targetId]);
                if (!sceneEntry) return false;

                const members = Array.isArray(sceneEntry.members) && sceneEntry.members.length > 0
                    ? sceneEntry.members
                    : [{ id: sceneEntry.id, name: sceneEntry.name, visible: true, sceneOffset: { x: 0, y: 0, scale: 1, zOrder: 10, flipX: false }, config: sceneEntry }];

                const context = opts.context || 'door_peek';
                const viewKey = opts.view || (context === 'walk_side' ? 'side' : (context === 'walk_away' ? 'back' : 'front'));
                const allowSheetOverride = members.length === 1;

                const tasks = members.map(async (m) => {
                    const primaryBank = await prepareMemberBank(m, viewKey, opts, allowSheetOverride);
                    if (!primaryBank && viewKey !== 'front') {
                        await prepareMemberBank(m, 'front', opts, allowSheetOverride);
                    }
                });
                if (context === 'door_peek' && opts.doorApt) {
                    tasks.push(prepareDoor(doorInfo, opts));
                }
                await Promise.all(tasks);
                return true;
            }

            function stop() {
                runToken++;
                if (activeLoopId) { cancelAnimationFrame(activeLoopId); activeLoopId = null; }
                if (activeVisibilityHandler && typeof document !== 'undefined') { document.removeEventListener('visibilitychange', activeVisibilityHandler); activeVisibilityHandler = null; }
            }
            return { show, preload, stop, clearCache, getDatabase: () => window.MONSTER_DATABASE };
        })();

})();