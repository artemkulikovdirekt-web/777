(function() {
  "use strict";

  const B2_DATA = {
  "version": "2.2",
  "characters": {
    "b2_slot_1796604504746": {
      "id": "b2_slot_1796604504746",
      "name": "2. Сосед 2",
      "fileHint": "сосед 1.png",
      "assignedDoorId": "b2_door_1_1796697651910",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 476,
        "y": 704,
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
          "offsetX": 28,
          "offsetY": 246,
          "scale": 1.25,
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
          "offsetX": -21,
          "offsetY": 295,
          "scale": 1.47,
          "flipX": false,
          "shadowDepth": 20,
          "customBgHint": "вход.jpg"
        }
      },
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": 28,
          "offsetY": 246,
          "scale": 1.25,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_35_1796713903095": {
          "offsetX": 29,
          "offsetY": 254,
          "scale": 1.25,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_33_1796713467230": {
          "offsetX": 29,
          "offsetY": 254,
          "scale": 1.25,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_31_1796713259246": {
          "offsetX": 29,
          "offsetY": 254,
          "scale": 1.25,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        }
      },
      "doorPlacement": {
        "offsetX": 28,
        "offsetY": 246,
        "scale": 1.25,
        "flipX": false,
        "shadowDepth": 65,
        "customBgHint": ""
      },
      "views": {
        "front": {
          "fileHint": "сосед 1.png",
          "crops": {
            "head": {
              "x1": 0.149,
              "y1": 0.04,
              "x2": 0.275,
              "y2": 0.306
            },
            "head_happy": {
              "x1": 0.289,
              "y1": 0.509,
              "x2": 0.422,
              "y2": 0.786
            },
            "head_angry": {
              "x1": 0.311,
              "y1": 0.026,
              "x2": 0.429,
              "y2": 0.312
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.65,
              "y2": 0.495
            },
            "rightArm": {
              "x1": 0.092,
              "y1": 0.39,
              "x2": 0.278,
              "y2": 0.825
            },
            "leftArm": {
              "x1": 0.722,
              "y1": 0.115,
              "x2": 0.83,
              "y2": 0.53
            },
            "legs": {
              "x1": 0.419,
              "y1": 0.498,
              "x2": 0.597,
              "y2": 0.981
            },
            "prop": {
              "x1": 0.71,
              "y1": 0.542,
              "x2": 0.838,
              "y2": 0.883
            }
          },
          "parts": {
            "head": {
              "x": 339,
              "y": 227,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 339,
              "y": 227,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 339,
              "y": 227,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "torso": {
              "x": 325,
              "y": 442,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.85
            },
            "rightArm": {
              "x": 312,
              "y": 261,
              "rot": 10,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 448,
              "y": 237,
              "rot": -4,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 355,
              "y": 862,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 474,
              "y": 538,
              "rot": 2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796694883890": {
      "id": "b2_slot_1796694883890",
      "name": "2. Сосед 2",
      "fileHint": "сосед 2.png",
      "assignedDoorId": "b2_door_3_1796711190868",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 502,
        "y": 720,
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
          "offsetX": -42,
          "offsetY": 280,
          "scale": 1.34,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": 49,
          "offsetY": 30,
          "scale": 0.98,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_3_1796711190868": {
          "offsetX": -42,
          "offsetY": 280,
          "scale": 1.34,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_5_1796711269031": {
          "offsetX": -42,
          "offsetY": 280,
          "scale": 1.34,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -42,
        "offsetY": 280,
        "scale": 1.34,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 2.png",
          "crops": {
            "head": {
              "x1": 0.131,
              "y1": 0.052,
              "x2": 0.284,
              "y2": 0.309
            },
            "head_happy": {
              "x1": 0.282,
              "y1": 0.521,
              "x2": 0.432,
              "y2": 0.787
            },
            "head_angry": {
              "x1": 0.29,
              "y1": 0.058,
              "x2": 0.444,
              "y2": 0.309
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.669,
              "y2": 0.497
            },
            "rightArm": {
              "x1": 0.092,
              "y1": 0.39,
              "x2": 0.231,
              "y2": 0.836
            },
            "leftArm": {
              "x1": 0.722,
              "y1": 0.115,
              "x2": 0.825,
              "y2": 0.562
            },
            "legs": {
              "x1": 0.43,
              "y1": 0.492,
              "x2": 0.59,
              "y2": 0.965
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
              "x": 364,
              "y": 228,
              "rot": 0,
              "scale": 0.94,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 364,
              "y": 228,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 364,
              "y": 228,
              "rot": 0,
              "scale": 0.94,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "torso": {
              "x": 356,
              "y": 452,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.85
            },
            "rightArm": {
              "x": 293,
              "y": 252,
              "rot": 4,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 477,
              "y": 252,
              "rot": -4,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 381,
              "y": 852,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 500,
              "y": 560,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796695199355": {
      "id": "b2_slot_1796695199355",
      "name": "3. Сосед 3",
      "fileHint": "сосед 14.png",
      "assignedDoorId": "b2_door_5_1796711269031",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 462,
        "y": 733,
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
          "offsetX": -2,
          "offsetY": 418,
          "scale": 1.67,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_3_1796711190868": {
          "offsetX": 17,
          "offsetY": 34,
          "scale": 0.95,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_5_1796711269031": {
          "offsetX": -2,
          "offsetY": 418,
          "scale": 1.67,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_7_1796711394498": {
          "offsetX": -2,
          "offsetY": 418,
          "scale": 1.67,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_1_1796697651910": {
          "offsetX": -2,
          "offsetY": 418,
          "scale": 1.67,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -2,
        "offsetY": 418,
        "scale": 1.67,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 14.png",
          "crops": {
            "head": {
              "x1": 0.15,
              "y1": 0.045,
              "x2": 0.271,
              "y2": 0.309
            },
            "head_happy": {
              "x1": 0.299,
              "y1": 0.523,
              "x2": 0.419,
              "y2": 0.787
            },
            "head_angry": {
              "x1": 0.307,
              "y1": 0.055,
              "x2": 0.427,
              "y2": 0.311
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.63,
              "y2": 0.477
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
              "x1": 0.425,
              "y1": 0.492,
              "x2": 0.59,
              "y2": 0.965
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
              "x": 333,
              "y": 229,
              "rot": 0,
              "scale": 0.94,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 333,
              "y": 229,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 333,
              "y": 229,
              "rot": 0,
              "scale": 0.94,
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
              "x": 272,
              "y": 264,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 433,
              "y": 268,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 347,
              "y": 847,
              "rot": 0,
              "scale": 1.14,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 450,
              "y": 577,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796695471463": {
      "id": "b2_slot_1796695471463",
      "name": "4. Сосед 4",
      "fileHint": "сосед 19.png",
      "assignedDoorId": "b2_door_7_1796711394498",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 464,
        "y": 724,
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
          "offsetX": -1,
          "offsetY": 346,
          "scale": 1.55,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_5_1796711269031": {
          "offsetX": -26,
          "offsetY": 75,
          "scale": 1.07,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_7_1796711394498": {
          "offsetX": -1,
          "offsetY": 346,
          "scale": 1.55,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_9_1796711551271": {
          "offsetX": -2,
          "offsetY": 310,
          "scale": 1.55,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_1_1796697651910": {
          "offsetX": -2,
          "offsetY": 310,
          "scale": 1.55,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -1,
        "offsetY": 346,
        "scale": 1.55,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 19.png",
          "crops": {
            "head": {
              "x1": 0.127,
              "y1": 0.049,
              "x2": 0.291,
              "y2": 0.32
            },
            "head_happy": {
              "x1": 0.278,
              "y1": 0.525,
              "x2": 0.44,
              "y2": 0.791
            },
            "head_angry": {
              "x1": 0.296,
              "y1": 0.052,
              "x2": 0.448,
              "y2": 0.326
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.65,
              "y2": 0.499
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
              "x1": 0.437,
              "y1": 0.507,
              "x2": 0.575,
              "y2": 0.966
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
              "x": 327,
              "y": 215,
              "rot": 0,
              "scale": 0.96,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 327,
              "y": 215,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 327,
              "y": 215,
              "rot": 0,
              "scale": 0.96,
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
              "x": 238,
              "y": 254,
              "rot": 14,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 442,
              "y": 260,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 334,
              "y": 869,
              "rot": 0,
              "scale": 1.26,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 458,
              "y": 567,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796695697008": {
      "id": "b2_slot_1796695697008",
      "name": "5. Сосед 5",
      "fileHint": "сосед 3.png",
      "assignedDoorId": "b2_door_9_1796711551271",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 519,
        "y": 715,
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
          "offsetX": -50,
          "offsetY": 384,
          "scale": 1.61,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_5_1796711269031": {
          "offsetX": -11,
          "offsetY": 112,
          "scale": 1.07,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_9_1796711551271": {
          "offsetX": -50,
          "offsetY": 384,
          "scale": 1.61,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_7_1796711394498": {
          "offsetX": -62,
          "offsetY": 319,
          "scale": 1.61,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_11_1796711702191": {
          "offsetX": -50,
          "offsetY": 384,
          "scale": 1.61,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -50,
        "offsetY": 384,
        "scale": 1.61,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 3.png",
          "crops": {
            "head": {
              "x1": 0.152,
              "y1": 0.048,
              "x2": 0.269,
              "y2": 0.324
            },
            "head_happy": {
              "x1": 0.303,
              "y1": 0.518,
              "x2": 0.416,
              "y2": 0.797
            },
            "head_angry": {
              "x1": 0.315,
              "y1": 0.048,
              "x2": 0.425,
              "y2": 0.326
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.669,
              "y2": 0.485
            },
            "rightArm": {
              "x1": 0.092,
              "y1": 0.39,
              "x2": 0.232,
              "y2": 0.809
            },
            "leftArm": {
              "x1": 0.722,
              "y1": 0.115,
              "x2": 0.825,
              "y2": 0.562
            },
            "legs": {
              "x1": 0.422,
              "y1": 0.502,
              "x2": 0.6,
              "y2": 0.985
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
              "x": 329,
              "y": 231,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 329,
              "y": 231,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 329,
              "y": 231,
              "rot": 0,
              "scale": 0.9,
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
              "x": 233,
              "y": 264,
              "rot": 4,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 454,
              "y": 254,
              "rot": -10,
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
              "x": 512,
              "y": 556,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796695926743": {
      "id": "b2_slot_1796695926743",
      "name": "6. Сосед 6",
      "fileHint": "сосед 8.png",
      "assignedDoorId": "b2_door_11_1796711702191",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 474,
        "y": 736,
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
          "offsetX": -26,
          "offsetY": 402,
          "scale": 1.58,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_9_1796711551271": {
          "offsetX": -12,
          "offsetY": 139,
          "scale": 1.1,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_11_1796711702191": {
          "offsetX": -26,
          "offsetY": 402,
          "scale": 1.58,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_15_1796711990236": {
          "offsetX": -19,
          "offsetY": 319,
          "scale": 1.52,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -26,
        "offsetY": 402,
        "scale": 1.58,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 8.png",
          "crops": {
            "head": {
              "x1": 0.149,
              "y1": 0.04,
              "x2": 0.27,
              "y2": 0.319
            },
            "head_happy": {
              "x1": 0.297,
              "y1": 0.513,
              "x2": 0.422,
              "y2": 0.797
            },
            "head_angry": {
              "x1": 0.307,
              "y1": 0.048,
              "x2": 0.43,
              "y2": 0.321
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.656,
              "y2": 0.497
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
              "x1": 0.424,
              "y1": 0.511,
              "x2": 0.589,
              "y2": 0.972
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
              "x": 330,
              "y": 200,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 330,
              "y": 200,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 330,
              "y": 200,
              "rot": 0,
              "scale": 0.92,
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
              "y": 259,
              "rot": 4,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 446,
              "y": 259,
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
              "x": 464,
              "y": 570,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796696237329": {
      "id": "b2_slot_1796696237329",
      "name": "7. Сосед 7",
      "fileHint": "сосед 6.png",
      "assignedDoorId": "b2_door_15_1796711990236",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 464,
        "y": 724,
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
          "offsetX": -52,
          "offsetY": 404,
          "scale": 1.61,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_11_1796711702191": {
          "offsetX": 31,
          "offsetY": 83,
          "scale": 1.07,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_15_1796711990236": {
          "offsetX": -52,
          "offsetY": 404,
          "scale": 1.61,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_1_1796697651910": {
          "offsetX": -67,
          "offsetY": 318,
          "scale": 1.55,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_7_1796711394498": {
          "offsetX": -67,
          "offsetY": 318,
          "scale": 1.55,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -52,
        "offsetY": 404,
        "scale": 1.61,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 6.png",
          "crops": {
            "head": {
              "x1": 0.156,
              "y1": 0.054,
              "x2": 0.264,
              "y2": 0.326
            },
            "head_happy": {
              "x1": 0.291,
              "y1": 0.511,
              "x2": 0.404,
              "y2": 0.782
            },
            "head_angry": {
              "x1": 0.313,
              "y1": 0.052,
              "x2": 0.426,
              "y2": 0.33
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.651,
              "y2": 0.501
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
              "y1": 0.504,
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
              "x": 327,
              "y": 216,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 327,
              "y": 216,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 327,
              "y": 216,
              "rot": 0,
              "scale": 0.92,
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
              "x": 263,
              "y": 254,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 434,
              "y": 258,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 327,
              "y": 878,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796696420939": {
      "id": "b2_slot_1796696420939",
      "name": "8. Сосед 8",
      "fileHint": "сосед 7.png",
      "assignedDoorId": "b2_door_15_1796711990236",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 509,
        "y": 681,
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
          "offsetX": -54,
          "offsetY": 360,
          "scale": 1.49,
          "flipX": true,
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
      "doorPlacementsByDoorId": {
        "b2_door_9_1796711551271": {
          "offsetX": -25,
          "offsetY": 119,
          "scale": 1.07,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_15_1796711990236": {
          "offsetX": -54,
          "offsetY": 360,
          "scale": 1.49,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_17_1796712139535": {
          "offsetX": -54,
          "offsetY": 360,
          "scale": 1.49,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        }
      },
      "doorPlacement": {
        "offsetX": -54,
        "offsetY": 360,
        "scale": 1.49,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      },
      "views": {
        "front": {
          "fileHint": "сосед 7.png",
          "crops": {
            "head": {
              "x1": 0.144,
              "y1": 0.047,
              "x2": 0.282,
              "y2": 0.348
            },
            "head_happy": {
              "x1": 0.293,
              "y1": 0.521,
              "x2": 0.427,
              "y2": 0.817
            },
            "head_angry": {
              "x1": 0.303,
              "y1": 0.051,
              "x2": 0.438,
              "y2": 0.346
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.665,
              "y2": 0.509
            },
            "rightArm": {
              "x1": 0.092,
              "y1": 0.39,
              "x2": 0.228,
              "y2": 0.812
            },
            "leftArm": {
              "x1": 0.722,
              "y1": 0.115,
              "x2": 0.825,
              "y2": 0.562
            },
            "legs": {
              "x1": 0.424,
              "y1": 0.492,
              "x2": 0.59,
              "y2": 0.983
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
              "scale": 0.94,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.94,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.94,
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
              "x": 244,
              "y": 250,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 449,
              "y": 224,
              "rot": -8,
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
              "x": 494,
              "y": 529,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796696617790": {
      "id": "b2_slot_1796696617790",
      "name": "9. Сосед 9",
      "fileHint": "сосед 13.png",
      "assignedDoorId": "b2_door_17_1796712139535",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 510,
        "y": 697,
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
          "offsetX": 7,
          "offsetY": 388,
          "scale": 1.52,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": -28,
          "offsetY": 46,
          "scale": 0.98,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_29_1796699940741": {
          "offsetX": 7,
          "offsetY": 418,
          "scale": 1.64,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_15_1796711990236": {
          "offsetX": 7,
          "offsetY": 418,
          "scale": 1.64,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_17_1796712139535": {
          "offsetX": 7,
          "offsetY": 388,
          "scale": 1.52,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_11_1796711702191": {
          "offsetX": 1,
          "offsetY": 306,
          "scale": 1.49,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_5_1796711269031": {
          "offsetX": 1,
          "offsetY": 306,
          "scale": 1.49,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": 7,
        "offsetY": 388,
        "scale": 1.52,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 13.png",
          "crops": {
            "head": {
              "x1": 0.147,
              "y1": 0.065,
              "x2": 0.276,
              "y2": 0.341
            },
            "head_happy": {
              "x1": 0.293,
              "y1": 0.536,
              "x2": 0.426,
              "y2": 0.822
            },
            "head_angry": {
              "x1": 0.309,
              "y1": 0.065,
              "x2": 0.431,
              "y2": 0.339
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.687,
              "y2": 0.504
            },
            "rightArm": {
              "x1": 0.09,
              "y1": 0.389,
              "x2": 0.258,
              "y2": 0.859
            },
            "leftArm": {
              "x1": 0.722,
              "y1": 0.115,
              "x2": 0.825,
              "y2": 0.562
            },
            "legs": {
              "x1": 0.455,
              "y1": 0.509,
              "x2": 0.664,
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
              "x": 315,
              "y": 186,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 315,
              "y": 186,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 315,
              "y": 186,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "torso": {
              "x": 334,
              "y": 448,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.85
            },
            "rightArm": {
              "x": 252,
              "y": 242,
              "rot": 12,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 439,
              "y": 230,
              "rot": -10,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 310,
              "y": 850,
              "rot": 0,
              "scale": 1.12,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 498,
              "y": 531,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796696888311": {
      "id": "b2_slot_1796696888311",
      "name": "10. Сосед 10",
      "fileHint": "сосед 15.png",
      "assignedDoorId": "b2_door_17_1796712139535",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 464,
        "y": 724,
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
          "offsetX": 20,
          "offsetY": 293,
          "scale": 1.43,
          "flipX": true,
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": -18,
          "offsetY": 63,
          "scale": 1.01,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_17_1796712139535": {
          "offsetX": 20,
          "offsetY": 293,
          "scale": 1.43,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_15_1796711990236": {
          "offsetX": -67,
          "offsetY": 318,
          "scale": 1.55,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": 20,
        "offsetY": 293,
        "scale": 1.43,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      },
      "views": {
        "front": {
          "fileHint": "сосед 15.png",
          "crops": {
            "head": {
              "x1": 0.143,
              "y1": 0.05,
              "x2": 0.282,
              "y2": 0.324
            },
            "head_happy": {
              "x1": 0.291,
              "y1": 0.517,
              "x2": 0.433,
              "y2": 0.795
            },
            "head_angry": {
              "x1": 0.305,
              "y1": 0.055,
              "x2": 0.44,
              "y2": 0.328
            },
            "torso": {
              "x1": 0.442,
              "y1": 0.035,
              "x2": 0.654,
              "y2": 0.484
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
              "x1": 0.433,
              "y1": 0.497,
              "x2": 0.589,
              "y2": 0.97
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
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.92,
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
              "x": 248,
              "y": 278,
              "rot": 4,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 432,
              "y": 274,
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
              "x": 450,
              "y": 577,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796697099278": {
      "id": "b2_slot_1796697099278",
      "name": "11. Сосед 11",
      "fileHint": "сосед 22.png",
      "assignedDoorId": "b2_door_33_1796713467230",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 400,
        "y": 786,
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
          "offsetX": 5,
          "offsetY": 312,
          "scale": 1.37,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": -8,
          "offsetY": 363,
          "scale": 1.4,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_17_1796712139535": {
          "offsetX": -8,
          "offsetY": 363,
          "scale": 1.4,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_23_1796712426743": {
          "offsetX": 3,
          "offsetY": 308,
          "scale": 1.4,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_33_1796713467230": {
          "offsetX": 5,
          "offsetY": 312,
          "scale": 1.37,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": 5,
        "offsetY": 312,
        "scale": 1.37,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 22.png",
          "crops": {
            "head": {
              "x1": 0.158,
              "y1": 0.049,
              "x2": 0.267,
              "y2": 0.318
            },
            "head_happy": {
              "x1": 0.297,
              "y1": 0.513,
              "x2": 0.4,
              "y2": 0.782
            },
            "head_angry": {
              "x1": 0.319,
              "y1": 0.053,
              "x2": 0.424,
              "y2": 0.321
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.64,
              "y2": 0.48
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
              "x2": 0.828,
              "y2": 0.866
            },
            "legs": {
              "x1": 0.412,
              "y1": 0.492,
              "x2": 0.59,
              "y2": 0.975
            },
            "prop": {
              "x1": 0.87,
              "y1": 0.078,
              "x2": 0.958,
              "y2": 0.935
            }
          },
          "parts": {
            "head": {
              "x": 337,
              "y": 228,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 337,
              "y": 228,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 337,
              "y": 228,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "torso": {
              "x": 335,
              "y": 456,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.85
            },
            "rightArm": {
              "x": 263,
              "y": 273,
              "rot": 12,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 449,
              "y": 284,
              "rot": -14,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 339,
              "y": 863,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 199,
              "y": 81,
              "rot": -20,
              "scale": 0.96,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "usePropLayer": true,
          "propPendulumSwing": false,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796698016073": {
      "id": "b2_slot_1796698016073",
      "name": "12. Сосед 12",
      "fileHint": "сосед 16.png",
      "assignedDoorId": "b2_door_23_1796712426743",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 490,
        "y": 741,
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
          "offsetX": 42,
          "offsetY": 255,
          "scale": 1.43,
          "flipX": true,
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": 24,
          "offsetY": 194,
          "scale": 1.19,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_23_1796712426743": {
          "offsetX": 42,
          "offsetY": 255,
          "scale": 1.43,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_3_1796711190868": {
          "offsetX": 38,
          "offsetY": 209,
          "scale": 1.4,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_33_1796713467230": {
          "offsetX": 38,
          "offsetY": 209,
          "scale": 1.4,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        }
      },
      "doorPlacement": {
        "offsetX": 42,
        "offsetY": 255,
        "scale": 1.43,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      },
      "views": {
        "front": {
          "fileHint": "сосед 16.png",
          "crops": {
            "head": {
              "x1": 0.155,
              "y1": 0.06,
              "x2": 0.261,
              "y2": 0.306
            },
            "head_happy": {
              "x1": 0.304,
              "y1": 0.522,
              "x2": 0.415,
              "y2": 0.786
            },
            "head_angry": {
              "x1": 0.32,
              "y1": 0.061,
              "x2": 0.421,
              "y2": 0.31
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.643,
              "y2": 0.479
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
              "x": 324,
              "y": 222,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 324,
              "y": 222,
              "rot": 0,
              "scale": 0.84,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 324,
              "y": 222,
              "rot": 0,
              "scale": 0.9,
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
              "x": 246,
              "y": 265,
              "rot": 4,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 440,
              "y": 269,
              "rot": -6,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 320,
              "y": 873,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 479,
              "y": 578,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796698288491": {
      "id": "b2_slot_1796698288491",
      "name": "13. Сосед 13",
      "fileHint": "сосед 17.png",
      "assignedDoorId": "b2_door_3_1796711190868",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 464,
        "y": 724,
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
          "offsetX": -11,
          "offsetY": 320,
          "scale": 1.37,
          "flipX": true,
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": 5,
          "offsetY": 245,
          "scale": 1.28,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_23_1796712426743": {
          "offsetX": 5,
          "offsetY": 245,
          "scale": 1.28,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_3_1796711190868": {
          "offsetX": -11,
          "offsetY": 320,
          "scale": 1.37,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_9_1796711551271": {
          "offsetX": -7,
          "offsetY": 282,
          "scale": 1.37,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_27_1796713167718": {
          "offsetX": -7,
          "offsetY": 282,
          "scale": 1.37,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        }
      },
      "doorPlacement": {
        "offsetX": -11,
        "offsetY": 320,
        "scale": 1.37,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      },
      "views": {
        "front": {
          "fileHint": "сосед 17.png",
          "crops": {
            "head": {
              "x1": 0.157,
              "y1": 0.045,
              "x2": 0.258,
              "y2": 0.316
            },
            "head_happy": {
              "x1": 0.296,
              "y1": 0.515,
              "x2": 0.402,
              "y2": 0.779
            },
            "head_angry": {
              "x1": 0.319,
              "y1": 0.061,
              "x2": 0.422,
              "y2": 0.327
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.639,
              "y2": 0.484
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
              "x": 334,
              "y": 215,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 334,
              "y": 215,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 334,
              "y": 215,
              "rot": 0,
              "scale": 0.9,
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
              "x": 267,
              "y": 274,
              "rot": 10,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 443,
              "y": 271,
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
              "x": 458,
              "y": 579,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796698485558": {
      "id": "b2_slot_1796698485558",
      "name": "14. Сосед 14",
      "fileHint": "сосед 18.png",
      "assignedDoorId": "b2_door_25_1796712773670",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 470,
        "y": 729,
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
          "offsetX": -16,
          "offsetY": 283,
          "scale": 1.4,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": 34,
          "offsetY": 267,
          "scale": 1.25,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_29_1796699940741": {
          "offsetX": 34,
          "offsetY": 267,
          "scale": 1.25,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_23_1796712426743": {
          "offsetX": 34,
          "offsetY": 267,
          "scale": 1.25,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_25_1796712773670": {
          "offsetX": -16,
          "offsetY": 283,
          "scale": 1.4,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_3_1796711190868": {
          "offsetX": -28,
          "offsetY": 227,
          "scale": 1.37,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_9_1796711551271": {
          "offsetX": -28,
          "offsetY": 227,
          "scale": 1.37,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -16,
        "offsetY": 283,
        "scale": 1.4,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 18.png",
          "crops": {
            "head": {
              "x1": 0.146,
              "y1": 0.058,
              "x2": 0.273,
              "y2": 0.359
            },
            "head_happy": {
              "x1": 0.298,
              "y1": 0.53,
              "x2": 0.424,
              "y2": 0.835
            },
            "head_angry": {
              "x1": 0.302,
              "y1": 0.061,
              "x2": 0.434,
              "y2": 0.373
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.028,
              "x2": 0.645,
              "y2": 0.511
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
              "x1": 0.426,
              "y1": 0.516,
              "x2": 0.584,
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
              "y": 215,
              "rot": 0,
              "scale": 0.86,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 215,
              "rot": 0,
              "scale": 0.82,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 215,
              "rot": 0,
              "scale": 0.86,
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
              "x": 250,
              "y": 259,
              "rot": 8,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 430,
              "y": 254,
              "rot": -8,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 323,
              "y": 842,
              "rot": 0,
              "scale": 1.14,
              "pivotX": 0.48,
              "pivotY": 0.92
            },
            "prop": {
              "x": 474,
              "y": 560,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796698868545": {
      "id": "b2_slot_1796698868545",
      "name": "15. Сосед 15",
      "fileHint": "сосед 21.png",
      "assignedDoorId": "b2_door_9_1796711551271",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 464,
        "y": 724,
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
          "offsetX": -38,
          "offsetY": 502,
          "scale": 1.7,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": 11,
          "offsetY": 256,
          "scale": 1.25,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_29_1796699940741": {
          "offsetX": 109,
          "offsetY": 227,
          "scale": 1.25,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_25_1796712773670": {
          "offsetX": 109,
          "offsetY": 227,
          "scale": 1.25,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_9_1796711551271": {
          "offsetX": -38,
          "offsetY": 502,
          "scale": 1.7,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_17_1796712139535": {
          "offsetX": -46,
          "offsetY": 417,
          "scale": 1.7,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -38,
        "offsetY": 502,
        "scale": 1.7,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 21.png",
          "crops": {
            "head": {
              "x1": 0.157,
              "y1": 0.048,
              "x2": 0.271,
              "y2": 0.362
            },
            "head_happy": {
              "x1": 0.314,
              "y1": 0.047,
              "x2": 0.43,
              "y2": 0.364
            },
            "head_angry": {
              "x1": 0.294,
              "y1": 0.498,
              "x2": 0.412,
              "y2": 0.81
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
              "x": 335,
              "y": 234,
              "rot": 0,
              "scale": 0.86,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 335,
              "y": 234,
              "rot": 0,
              "scale": 0.84,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 335,
              "y": 234,
              "rot": 0,
              "scale": 0.82,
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
              "x": 271,
              "y": 257,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 443,
              "y": 265,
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
              "x": 458,
              "y": 576,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796699096616": {
      "id": "b2_slot_1796699096616",
      "name": "16. Сосед 16",
      "fileHint": "сосед 25.png",
      "assignedDoorId": "b2_door_29_1796699940741",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 464,
        "y": 724,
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
          "offsetX": -15,
          "offsetY": 424,
          "scale": 1.64,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": 16,
          "offsetY": 257,
          "scale": 1.31,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_29_1796699940741": {
          "offsetX": -15,
          "offsetY": 424,
          "scale": 1.64,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_9_1796711551271": {
          "offsetX": -15,
          "offsetY": 315,
          "scale": 1.64,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -15,
        "offsetY": 424,
        "scale": 1.64,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 25.png",
          "crops": {
            "head": {
              "x1": 0.159,
              "y1": 0.05,
              "x2": 0.259,
              "y2": 0.309
            },
            "head_happy": {
              "x1": 0.3,
              "y1": 0.525,
              "x2": 0.411,
              "y2": 0.786
            },
            "head_angry": {
              "x1": 0.319,
              "y1": 0.051,
              "x2": 0.422,
              "y2": 0.306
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
              "x1": 0.42,
              "y1": 0.494,
              "x2": 0.584,
              "y2": 0.965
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
              "x": 331,
              "y": 229,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 331,
              "y": 229,
              "rot": 0,
              "scale": 0.86,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 331,
              "y": 229,
              "rot": 0,
              "scale": 0.92,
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
              "x": 259,
              "y": 264,
              "rot": 8,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 435,
              "y": 263,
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
              "x": 450,
              "y": 568,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796699405509": {
      "id": "b2_slot_1796699405509",
      "name": "17. Сосед 17",
      "fileHint": "сосед 33.png",
      "assignedDoorId": null,
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 498,
        "y": 717,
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
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "hallway": {
          "offsetX": -283,
          "offsetY": 349,
          "scale": 1.43,
          "flipX": false,
          "shadowDepth": 25,
          "customBgHint": "30.jpg"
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": 0,
          "offsetY": 45,
          "scale": 0.92,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_29_1796699940741": {
          "offsetX": 0,
          "offsetY": 45,
          "scale": 0.92,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_27_1796713167718": {
          "offsetX": 0,
          "offsetY": 45,
          "scale": 0.92,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_33_1796713467230": {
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
          "fileHint": "сосед 33.png",
          "crops": {
            "head": {
              "x1": 0.153,
              "y1": 0.05,
              "x2": 0.274,
              "y2": 0.321
            },
            "head_happy": {
              "x1": 0.291,
              "y1": 0.515,
              "x2": 0.407,
              "y2": 0.778
            },
            "head_angry": {
              "x1": 0.309,
              "y1": 0.059,
              "x2": 0.433,
              "y2": 0.32
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.673,
              "y2": 0.49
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
              "y1": 0.5,
              "x2": 0.589,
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
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.92,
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
              "x": 237,
              "y": 269,
              "rot": 12,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 443,
              "y": 252,
              "rot": -8,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 327,
              "y": 884,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 488,
              "y": 561,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      },
      "hallwayOnly": true
    },
    "b2_slot_1796709458711": {
      "id": "b2_slot_1796709458711",
      "name": "18. Сосед 18",
      "fileHint": "сосед 26.png",
      "assignedDoorId": "b2_door_27_1796713167718",
      "presetType": "candle5",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "leftArm",
        "x": 412,
        "y": 475,
        "glowRadius": 155,
        "bgLightRadius": 520,
        "intensity": 115,
        "dustRadius": 54,
        "dustCount": 16,
        "flickerSpeed": 115
      },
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
          "offsetX": -22,
          "offsetY": 331,
          "scale": 1.37,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": 44,
          "offsetY": 281,
          "scale": 1.37,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_27_1796713167718": {
          "offsetX": -22,
          "offsetY": 331,
          "scale": 1.37,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_25_1796712773670": {
          "offsetX": -21,
          "offsetY": 278,
          "scale": 1.34,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_23_1796712426743": {
          "offsetX": -21,
          "offsetY": 278,
          "scale": 1.34,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -22,
        "offsetY": 331,
        "scale": 1.37,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 26.png",
          "crops": {
            "head": {
              "x1": 0.154,
              "y1": 0.047,
              "x2": 0.272,
              "y2": 0.318
            },
            "head_happy": {
              "x1": 0.303,
              "y1": 0.511,
              "x2": 0.421,
              "y2": 0.79
            },
            "head_angry": {
              "x1": 0.31,
              "y1": 0.044,
              "x2": 0.427,
              "y2": 0.32
            },
            "torso": {
              "x1": 0.45,
              "y1": 0.04,
              "x2": 0.643,
              "y2": 0.493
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
              "x1": 0.422,
              "y1": 0.499,
              "x2": 0.607,
              "y2": 0.994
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
              "scale": 0.94,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.94,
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
              "x": 241,
              "y": 256,
              "rot": 11,
              "scale": 1,
              "pivotX": 0.48,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 457,
              "y": 241,
              "rot": -8,
              "scale": 1,
              "pivotX": 0.68,
              "pivotY": 0.1
            },
            "legs": {
              "x": 362,
              "y": 876,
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
          "usePropLayer": false,
          "propPendulumSwing": false,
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796709820187": {
      "id": "b2_slot_1796709820187",
      "name": "19. Сосед 19",
      "fileHint": "сосед 27.png",
      "assignedDoorId": "b2_door_27_1796713167718",
      "presetType": "candle5",
      "bgMode": "auto",
      "bgThreshold": 34,
      "light": {
        "attachTo": "leftArm",
        "x": 395,
        "y": 470,
        "glowRadius": 155,
        "bgLightRadius": 520,
        "intensity": 115,
        "dustRadius": 54,
        "dustCount": 16,
        "flickerSpeed": 115
      },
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
          "offsetX": -25,
          "offsetY": 354,
          "scale": 1.37,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": -13,
          "offsetY": 313,
          "scale": 1.31,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_33_1796713467230": {
          "offsetX": -13,
          "offsetY": 313,
          "scale": 1.31,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_27_1796713167718": {
          "offsetX": -25,
          "offsetY": 354,
          "scale": 1.37,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_9_1796711551271": {
          "offsetX": -29,
          "offsetY": 305,
          "scale": 1.34,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -25,
        "offsetY": 354,
        "scale": 1.37,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 27.png",
          "crops": {
            "head": {
              "x1": 0.145,
              "y1": 0.05,
              "x2": 0.271,
              "y2": 0.318
            },
            "head_happy": {
              "x1": 0.292,
              "y1": 0.522,
              "x2": 0.421,
              "y2": 0.806
            },
            "head_angry": {
              "x1": 0.301,
              "y1": 0.056,
              "x2": 0.433,
              "y2": 0.315
            },
            "torso": {
              "x1": 0.45,
              "y1": 0.04,
              "x2": 0.65,
              "y2": 0.488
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
              "x1": 0.423,
              "y1": 0.48,
              "x2": 0.6,
              "y2": 0.972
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
              "scale": 0.94,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.94,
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
              "x": 239,
              "y": 257,
              "rot": 15,
              "scale": 1,
              "pivotX": 0.48,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 454,
              "y": 238,
              "rot": -4,
              "scale": 1,
              "pivotX": 0.68,
              "pivotY": 0.1
            },
            "legs": {
              "x": 336,
              "y": 844,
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
          "usePropLayer": false,
          "propPendulumSwing": false,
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
          "usePropLayer": false,
          "propPendulumSwing": false,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796710084121": {
      "id": "b2_slot_1796710084121",
      "name": "20. Сосед 20",
      "fileHint": "сосед 29.png",
      "assignedDoorId": "b2_door_31_1796713259246",
      "presetType": "candle5",
      "bgMode": "auto",
      "bgThreshold": 34,
      "light": {
        "attachTo": "leftArm",
        "x": 368,
        "y": 448,
        "glowRadius": 155,
        "bgLightRadius": 520,
        "intensity": 115,
        "dustRadius": 54,
        "dustCount": 16,
        "flickerSpeed": 115
      },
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
          "offsetX": -27,
          "offsetY": 216,
          "scale": 1.22,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": 7,
          "offsetY": 218,
          "scale": 1.22,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_27_1796713167718": {
          "offsetX": 7,
          "offsetY": 218,
          "scale": 1.22,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_31_1796713259246": {
          "offsetX": -27,
          "offsetY": 216,
          "scale": 1.22,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -27,
        "offsetY": 216,
        "scale": 1.22,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 29.png",
          "crops": {
            "head": {
              "x1": 0.157,
              "y1": 0.054,
              "x2": 0.269,
              "y2": 0.314
            },
            "head_happy": {
              "x1": 0.304,
              "y1": 0.525,
              "x2": 0.421,
              "y2": 0.801
            },
            "head_angry": {
              "x1": 0.313,
              "y1": 0.059,
              "x2": 0.424,
              "y2": 0.313
            },
            "torso": {
              "x1": 0.45,
              "y1": 0.04,
              "x2": 0.634,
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
              "x": 339,
              "y": 205,
              "rot": 0,
              "scale": 0.92,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 339,
              "y": 205,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 339,
              "y": 205,
              "rot": 0,
              "scale": 0.94,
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
              "x": 245,
              "y": 264,
              "rot": 13,
              "scale": 1,
              "pivotX": 0.48,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 457,
              "y": 241,
              "rot": 2,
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
          "usePropLayer": false,
          "propPendulumSwing": false,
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
          "usePropLayer": false,
          "propPendulumSwing": false,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796710384184": {
      "id": "b2_slot_1796710384184",
      "name": "21. Сосед 21",
      "fileHint": "сосед 28.png",
      "assignedDoorId": "b2_door_31_1796713259246",
      "presetType": "candle5",
      "bgMode": "auto",
      "bgThreshold": 34,
      "light": {
        "attachTo": "leftArm",
        "x": 405,
        "y": 470,
        "glowRadius": 155,
        "bgLightRadius": 520,
        "intensity": 115,
        "dustRadius": 54,
        "dustCount": 16,
        "flickerSpeed": 115
      },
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
          "offsetX": -23,
          "offsetY": 201,
          "scale": 1.19,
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": -1,
          "offsetY": 191,
          "scale": 1.19,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_31_1796713259246": {
          "offsetX": -23,
          "offsetY": 201,
          "scale": 1.19,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_27_1796713167718": {
          "offsetX": -22,
          "offsetY": 193,
          "scale": 1.19,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        }
      },
      "doorPlacement": {
        "offsetX": -23,
        "offsetY": 201,
        "scale": 1.19,
        "flipX": false,
        "shadowDepth": 65,
        "customBgHint": ""
      },
      "views": {
        "front": {
          "fileHint": "сосед 28.png",
          "crops": {
            "head": {
              "x1": 0.15,
              "y1": 0.052,
              "x2": 0.271,
              "y2": 0.314
            },
            "head_happy": {
              "x1": 0.298,
              "y1": 0.52,
              "x2": 0.42,
              "y2": 0.794
            },
            "head_angry": {
              "x1": 0.306,
              "y1": 0.053,
              "x2": 0.425,
              "y2": 0.314
            },
            "torso": {
              "x1": 0.45,
              "y1": 0.04,
              "x2": 0.648,
              "y2": 0.487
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
              "x1": 0.423,
              "y1": 0.505,
              "x2": 0.597,
              "y2": 0.978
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
              "scale": 0.94,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 326,
              "y": 216,
              "rot": 0,
              "scale": 0.94,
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
              "x": 238,
              "y": 258,
              "rot": 15,
              "scale": 1,
              "pivotX": 0.48,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 457,
              "y": 235,
              "rot": -6,
              "scale": 1,
              "pivotX": 0.68,
              "pivotY": 0.1
            },
            "legs": {
              "x": 345,
              "y": 868,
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
          "usePropLayer": false,
          "propPendulumSwing": false,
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
          "usePropLayer": false,
          "propPendulumSwing": false,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796710574871": {
      "id": "b2_slot_1796710574871",
      "name": "22. Сосед 22",
      "fileHint": "сосед 32.png",
      "assignedDoorId": "b2_door_35_1796713903095",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 34,
      "light": {
        "attachTo": "leftArm",
        "x": 497,
        "y": 734,
        "glowRadius": 155,
        "bgLightRadius": 520,
        "intensity": 115,
        "dustRadius": 54,
        "dustCount": 16,
        "flickerSpeed": 115
      },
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
          "offsetX": -38,
          "offsetY": 280,
          "scale": 1.25,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": -9,
          "offsetY": 244,
          "scale": 1.28,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_31_1796713259246": {
          "offsetX": -9,
          "offsetY": 244,
          "scale": 1.28,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_33_1796713467230": {
          "offsetX": -9,
          "offsetY": 244,
          "scale": 1.28,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_27_1796713167718": {
          "offsetX": -9,
          "offsetY": 244,
          "scale": 1.28,
          "flipX": false,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_35_1796713903095": {
          "offsetX": -38,
          "offsetY": 280,
          "scale": 1.25,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -38,
        "offsetY": 280,
        "scale": 1.25,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 32.png",
          "crops": {
            "head": {
              "x1": 0.138,
              "y1": 0.064,
              "x2": 0.277,
              "y2": 0.315
            },
            "head_happy": {
              "x1": 0.287,
              "y1": 0.528,
              "x2": 0.431,
              "y2": 0.792
            },
            "head_angry": {
              "x1": 0.298,
              "y1": 0.063,
              "x2": 0.437,
              "y2": 0.315
            },
            "torso": {
              "x1": 0.45,
              "y1": 0.04,
              "x2": 0.662,
              "y2": 0.5
            },
            "rightArm": {
              "x1": 0.097,
              "y1": 0.385,
              "x2": 0.237,
              "y2": 0.82
            },
            "leftArm": {
              "x1": 0.686,
              "y1": 0.085,
              "x2": 0.845,
              "y2": 0.893
            },
            "legs": {
              "x1": 0.432,
              "y1": 0.494,
              "x2": 0.617,
              "y2": 0.989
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
              "x": 327,
              "y": 220,
              "rot": 0,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 327,
              "y": 220,
              "rot": 0,
              "scale": 0.96,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 327,
              "y": 220,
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
              "x": 228,
              "y": 282,
              "rot": 11,
              "scale": 1,
              "pivotX": 0.48,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 488,
              "y": 274,
              "rot": -4,
              "scale": 1,
              "pivotX": 0.68,
              "pivotY": 0.1
            },
            "legs": {
              "x": 360,
              "y": 912,
              "rot": 0,
              "scale": 1.34,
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
          "usePropLayer": false,
          "propPendulumSwing": false,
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
          "usePropLayer": false,
          "propPendulumSwing": false,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    },
    "b2_slot_1796710876080": {
      "id": "b2_slot_1796710876080",
      "name": "23. Сосед 23",
      "fileHint": "сосед 31.png",
      "assignedDoorId": "b2_door_33_1796713467230",
      "presetType": "lantern6",
      "bgMode": "auto",
      "bgThreshold": 32,
      "light": {
        "attachTo": "prop",
        "x": 480,
        "y": 719,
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
          "offsetX": -31,
          "offsetY": 255,
          "scale": 1.31,
          "flipX": false,
          "shadowDepth": 65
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
      "doorPlacementsByDoorId": {
        "b2_door_1_1796697651910": {
          "offsetX": -3,
          "offsetY": 75,
          "scale": 0.92,
          "flipX": true,
          "shadowDepth": 65,
          "customBgHint": ""
        },
        "b2_door_33_1796713467230": {
          "offsetX": -31,
          "offsetY": 255,
          "scale": 1.31,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_3_1796711190868": {
          "offsetX": -24,
          "offsetY": 237,
          "scale": 1.28,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_27_1796713167718": {
          "offsetX": -29,
          "offsetY": 305,
          "scale": 1.34,
          "flipX": false,
          "shadowDepth": 65
        },
        "b2_door_35_1796713903095": {
          "offsetX": -24,
          "offsetY": 237,
          "scale": 1.28,
          "flipX": false,
          "shadowDepth": 65
        }
      },
      "doorPlacement": {
        "offsetX": -31,
        "offsetY": 255,
        "scale": 1.31,
        "flipX": false,
        "shadowDepth": 65
      },
      "views": {
        "front": {
          "fileHint": "сосед 31.png",
          "crops": {
            "head": {
              "x1": 0.134,
              "y1": 0.054,
              "x2": 0.29,
              "y2": 0.36
            },
            "head_happy": {
              "x1": 0.283,
              "y1": 0.53,
              "x2": 0.438,
              "y2": 0.831
            },
            "head_angry": {
              "x1": 0.298,
              "y1": 0.059,
              "x2": 0.451,
              "y2": 0.36
            },
            "torso": {
              "x1": 0.462,
              "y1": 0.04,
              "x2": 0.622,
              "y2": 0.482
            },
            "rightArm": {
              "x1": 0.091,
              "y1": 0.382,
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
              "x1": 0.437,
              "y1": 0.492,
              "x2": 0.59,
              "y2": 0.965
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
              "x": 335,
              "y": 255,
              "rot": 0,
              "scale": 0.9,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_happy": {
              "x": 331,
              "y": 254,
              "rot": 0,
              "scale": 0.88,
              "pivotX": 0.5,
              "pivotY": 0.88
            },
            "head_angry": {
              "x": 335,
              "y": 255,
              "rot": 0,
              "scale": 0.9,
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
              "x": 256,
              "y": 254,
              "rot": 6,
              "scale": 1,
              "pivotX": 0.55,
              "pivotY": 0.1
            },
            "leftArm": {
              "x": 434,
              "y": 258,
              "rot": -8,
              "scale": 1,
              "pivotX": 0.45,
              "pivotY": 0.1
            },
            "legs": {
              "x": 355,
              "y": 862,
              "rot": 0,
              "scale": 1.2,
              "pivotX": 0.5,
              "pivotY": 0.92
            },
            "prop": {
              "x": 475,
              "y": 563,
              "rot": -2,
              "scale": 1,
              "pivotX": 0.5,
              "pivotY": 0.06
            }
          },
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
          "usePropLayer": true,
          "propPendulumSwing": true,
          "headInFrontOfTorso": true,
          "leftArmInFrontOfTorso": false,
          "rightArmInFrontOfTorso": false,
          "useThreeEmotions": false,
          "altViewMode": "segmented_sheet"
        }
      }
    }
  },
  "doors": [
    {
      "id": "b2_door_1_1796697651910",
      "name": "Кв. 1",
      "aptNumber": "b2_1-2",
      "b2Pair": "1-2",
      "fileHint": "1-2 открытая.jpg",
      "box": {
        "x1": 0.431,
        "y1": 0.125,
        "x2": 0.659,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "left",
      "assignedSlotId": "b2_slot_1796604504746",
      "doorPlacement": {
        "offsetX": 28,
        "offsetY": 246,
        "scale": 1.25,
        "flipX": false,
        "shadowDepth": 65,
        "customBgHint": ""
      }
    },
    {
      "id": "b2_door_29_1796699940741",
      "name": "Кв. 29",
      "aptNumber": "b2_29-30",
      "b2Pair": "29-30",
      "fileHint": "29-30 открытая.jpg",
      "box": {
        "x1": 0.419,
        "y1": 0.009,
        "x2": 0.615,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "right",
      "assignedSlotId": "b2_slot_1796699096616",
      "doorPlacement": {
        "offsetX": -15,
        "offsetY": 424,
        "scale": 1.64,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    {
      "id": "b2_door_3_1796711190868",
      "name": "Кв. 3",
      "aptNumber": "b2_3-4",
      "b2Pair": "3-4",
      "fileHint": "3-4 открытая.jpg",
      "box": {
        "x1": 0.407,
        "y1": 0.084,
        "x2": 0.557,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "right",
      "assignedSlotId": "b2_slot_1796694883890",
      "doorPlacement": {
        "offsetX": -11,
        "offsetY": 320,
        "scale": 1.37,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      }
    },
    {
      "id": "b2_door_5_1796711269031",
      "name": "Кв. 5",
      "aptNumber": "b2_5-6",
      "b2Pair": "5-6",
      "fileHint": "5-6 открытая.jpg",
      "box": {
        "x1": 0.37,
        "y1": 0.014,
        "x2": 0.636,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "right",
      "assignedSlotId": "b2_slot_1796695199355",
      "doorPlacement": {
        "offsetX": -2,
        "offsetY": 418,
        "scale": 1.67,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    {
      "id": "b2_door_7_1796711394498",
      "name": "Кв. 7",
      "aptNumber": "b2_7-8",
      "b2Pair": "7-8",
      "fileHint": "7-8 открытая.jpg",
      "box": {
        "x1": 0.38,
        "y1": 0.004,
        "x2": 0.555,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "right",
      "assignedSlotId": "b2_slot_1796695471463",
      "doorPlacement": {
        "offsetX": -1,
        "offsetY": 346,
        "scale": 1.55,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    {
      "id": "b2_door_9_1796711551271",
      "name": "Кв. 9",
      "aptNumber": "b2_9-10",
      "b2Pair": "9-10",
      "fileHint": "9-10 открытая.jpg",
      "box": {
        "x1": 0.257,
        "y1": 0,
        "x2": 0.483,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "right",
      "assignedSlotId": "b2_slot_1796695697008",
      "doorPlacement": {
        "offsetX": -38,
        "offsetY": 502,
        "scale": 1.7,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    {
      "id": "b2_door_11_1796711702191",
      "name": "Кв. 11",
      "aptNumber": "b2_11-12",
      "b2Pair": "11-12",
      "fileHint": "11-12 открытая.jpg",
      "box": {
        "x1": 0.417,
        "y1": 0,
        "x2": 0.684,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "left",
      "assignedSlotId": "b2_slot_1796695926743",
      "doorPlacement": {
        "offsetX": -26,
        "offsetY": 402,
        "scale": 1.58,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    {
      "id": "b2_door_15_1796711990236",
      "name": "Кв. 15",
      "aptNumber": "b2_15-16",
      "b2Pair": "15-16",
      "fileHint": "15-16 открытая.jpg",
      "box": {
        "x1": 0.456,
        "y1": 0,
        "x2": 0.7,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "left",
      "assignedSlotId": "b2_slot_1796696237329",
      "doorPlacement": {
        "offsetX": -54,
        "offsetY": 360,
        "scale": 1.49,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      }
    },
    {
      "id": "b2_door_17_1796712139535",
      "name": "Кв. 17",
      "aptNumber": "b2_17-18",
      "b2Pair": "17-18",
      "fileHint": "17-18 открытая.jpg",
      "box": {
        "x1": 0.344,
        "y1": 0,
        "x2": 0.54,
        "y2": 0.994
      },
      "darkThreshold": 24,
      "hingeSide": "right",
      "assignedSlotId": "b2_slot_1796696617790",
      "doorPlacement": {
        "offsetX": 20,
        "offsetY": 293,
        "scale": 1.43,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      }
    },
    {
      "id": "b2_door_23_1796712426743",
      "name": "Кв. 23",
      "aptNumber": "b2_23-24",
      "b2Pair": "23-24",
      "fileHint": "23-24 открытая.jpg",
      "box": {
        "x1": 0.434,
        "y1": 0.001,
        "x2": 0.558,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "right",
      "assignedSlotId": "b2_slot_1796698016073",
      "doorPlacement": {
        "offsetX": 42,
        "offsetY": 255,
        "scale": 1.43,
        "flipX": true,
        "shadowDepth": 65,
        "customBgHint": ""
      }
    },
    {
      "id": "b2_door_25_1796712773670",
      "name": "Кв. 25",
      "aptNumber": "b2_25-26",
      "b2Pair": "25-26",
      "fileHint": "25-26 открытая.jpg",
      "box": {
        "x1": 0.451,
        "y1": 0.011,
        "x2": 0.598,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "left",
      "assignedSlotId": "b2_slot_1796698485558",
      "doorPlacement": {
        "offsetX": -16,
        "offsetY": 283,
        "scale": 1.4,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    {
      "id": "b2_door_27_1796713167718",
      "name": "Кв. 27",
      "aptNumber": "b2_27-28",
      "b2Pair": "27-28",
      "fileHint": "27-28 открытая.jpg",
      "box": {
        "x1": 0.355,
        "y1": 0.098,
        "x2": 0.548,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "right",
      "assignedSlotId": "b2_slot_1796709458711",
      "doorPlacement": {
        "offsetX": -25,
        "offsetY": 354,
        "scale": 1.37,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    {
      "id": "b2_door_31_1796713259246",
      "name": "Кв. 31",
      "aptNumber": "b2_31-32",
      "b2Pair": "31-32",
      "fileHint": "31-32 открытая.jpg",
      "box": {
        "x1": 0.473,
        "y1": 0.08,
        "x2": 0.555,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "right",
      "assignedSlotId": "b2_slot_1796710084121",
      "doorPlacement": {
        "offsetX": -23,
        "offsetY": 201,
        "scale": 1.19,
        "flipX": false,
        "shadowDepth": 65,
        "customBgHint": ""
      }
    },
    {
      "id": "b2_door_33_1796713467230",
      "name": "Кв. 33",
      "aptNumber": "b2_33-34",
      "b2Pair": "33-34",
      "fileHint": "33-34 открытая.jpg",
      "box": {
        "x1": 0.466,
        "y1": 0.088,
        "x2": 0.665,
        "y2": 0.998
      },
      "darkThreshold": 24,
      "hingeSide": "left",
      "assignedSlotId": "b2_slot_1796697099278",
      "doorPlacement": {
        "offsetX": -31,
        "offsetY": 255,
        "scale": 1.31,
        "flipX": false,
        "shadowDepth": 65
      }
    },
    {
      "id": "b2_door_35_1796713903095",
      "name": "Кв. 35",
      "aptNumber": "b2_35-36",
      "b2Pair": "35-36",
      "fileHint": "35-36 открытая.jpg",
      "box": {
        "x1": 0.48,
        "y1": 0.231,
        "x2": 0.596,
        "y2": 1
      },
      "darkThreshold": 24,
      "hingeSide": "right",
      "assignedSlotId": "b2_slot_1796710574871",
      "doorPlacement": {
        "offsetX": -38,
        "offsetY": 280,
        "scale": 1.25,
        "flipX": false,
        "shadowDepth": 65
      }
    }
  ]
};

  window.NPC_BUILDING2_DATABASE = B2_DATA;

  if (window.NPC_DATABASE) {
    const db = window.NPC_DATABASE;
    if (!db.characters || typeof db.characters !== "object") {
      db.characters = {};
    }
    if (!Array.isArray(db.doors)) {
      db.doors = [];
    }
    if (!db.doorsByApt || typeof db.doorsByApt !== "object") {
      db.doorsByApt = {};
    }

    Object.assign(db.characters, B2_DATA.characters);

    for (const d of B2_DATA.doors) {
      const idx = db.doors.findIndex((existing) => existing && existing.id === d.id);
      if (idx >= 0) {
        db.doors[idx] = d;
      } else {
        db.doors.push(d);
      }
      db.doorsByApt["b2_" + d.b2Pair] = d;
    }
  }
})();
