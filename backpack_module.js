/* ==========================================================================
   KOLA PATHOGEN — Автономный игровой модуль 2.5D/3D-вещмешка (backpack_module.js)
   - Вшитая калибровка из backpack_calibration_v6 (debugWireframe = false)
   - Ленивая загрузка Three.js + Rapier3D при первом открытии
   - 0% CPU/GPU в закрытом состоянии (все rAF остановлены, display: none)
   - Мобильная оптимизация (pixelRatio = 1, тени 512x512)
   - Однократная вырезка белого фона (BFS) и масок обода при загрузке ассетов
   - Полная синхронизация с инвентарём игры через BackpackModule.init(bridge)
   ========================================================================== */
(function (global) {
  "use strict";

  const BACKPACK_CONFIG = {
  "version": 6,
  "playbackSpeed": 1.0,
  "assets": {
    "whiteTolerance": 26,
    "chromaThreshold": 55,
    "chromaSoftness": 28,
    "greenDespill": 80,
    "maskCutOuterBg": false,
    "showTopDownMask": true,
    "maskOpacity": 100,
    "glassCropInset": 3,
    "darknessTest": false,
    "crops": {
      "closedBag": [
        0,
        0,
        100,
        100
      ],
      "openFlap_food_light": [
        0,
        0,
        100,
        100
      ],
      "openFlap_meds": [
        0,
        0,
        100,
        100
      ],
      "openFlap_notes": [
        0,
        0,
        100,
        100
      ],
      "openFlap_dice": [
        0,
        0,
        100,
        100
      ],
      "handHover": [
        0,
        0,
        50,
        100
      ],
      "handGrab": [
        50,
        0,
        100,
        100
      ],
      "leftHoldHand": [
        0,
        0,
        100,
        100
      ]
    },
    "candleLook": {
      "tone": 0.36,
      "contrast": 1.45,
      "bumpScale": 0.032,
      "roughness": 0.76
    }
  },
  "bag": {
    "perspective": 1540,
    "poses": {
      "hidden": {
        "x": 520,
        "y": 790,
        "z": -80,
        "scale": 0.86,
        "scaleX": 1,
        "scaleY": 1,
        "rotX": 20,
        "rotY": -4,
        "rotZ": -8,
        "pivotX": 50,
        "pivotY": 62,
        "flipX": false,
        "opacity": 0
      },
      "closed": {
        "x": 468,
        "y": 339,
        "z": 0,
        "scale": 1.72,
        "scaleX": 1,
        "scaleY": 1,
        "rotX": 3,
        "rotY": -2,
        "rotZ": -1.5,
        "pivotX": 50,
        "pivotY": 62,
        "flipX": false,
        "opacity": 1
      }
    }
  },
  "pockets": {
    "food_light": {
      "label": "Освещение — Еда",
      "dot": {
        "x": 495,
        "y": 330
      },
      "openFlapOffset": {
        "dx": 0,
        "dy": 0,
        "scale": 1,
        "rotZ": 0
      },
      "diveEnd": {
        "x": 614,
        "y": 574,
        "z": 17,
        "scale": 1.69,
        "scaleX": 1,
        "scaleY": 0.99,
        "rotX": 26.5,
        "rotY": -3.5,
        "rotZ": 1,
        "pivotX": 50,
        "pivotY": 22,
        "flipX": false,
        "opacity": 1
      },
      "handPoses": {
        "entry": {
          "x": 960,
          "y": 740,
          "z": 20,
          "scale": 0.92,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": 8,
          "rotY": -10,
          "rotZ": 14,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 0
        },
        "hover": {
          "x": 609,
          "y": 405,
          "z": 17,
          "scale": 0.91,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": 14.5,
          "rotY": -7.5,
          "rotZ": -8,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        },
        "grab": {
          "x": 633,
          "y": 389,
          "z": 25,
          "scale": 0.98,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": 12,
          "rotY": -6.5,
          "rotZ": -14,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        },
        "pull": {
          "x": 1039,
          "y": 824,
          "z": 25,
          "scale": 1.02,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": -12,
          "rotY": -8,
          "rotZ": -20,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        }
      },
      "maskPolygons": [
        [
          {
            "x": 712,
            "y": 227
          },
          {
            "x": 726,
            "y": 247
          },
          {
            "x": 722,
            "y": 274
          },
          {
            "x": 713,
            "y": 323
          },
          {
            "x": 701,
            "y": 368
          },
          {
            "x": 698,
            "y": 401
          },
          {
            "x": 693,
            "y": 438
          },
          {
            "x": 691,
            "y": 471
          },
          {
            "x": 698,
            "y": 510
          },
          {
            "x": 704,
            "y": 542
          },
          {
            "x": 709,
            "y": 577
          },
          {
            "x": 709,
            "y": 612
          },
          {
            "x": 714,
            "y": 627
          },
          {
            "x": 678,
            "y": 621
          },
          {
            "x": 643,
            "y": 617
          },
          {
            "x": 609,
            "y": 620
          },
          {
            "x": 583,
            "y": 626
          },
          {
            "x": 556,
            "y": 627
          },
          {
            "x": 536,
            "y": 627
          },
          {
            "x": 511,
            "y": 621
          },
          {
            "x": 482,
            "y": 614
          },
          {
            "x": 457,
            "y": 592
          },
          {
            "x": 420,
            "y": 577
          },
          {
            "x": 395,
            "y": 572
          },
          {
            "x": 377,
            "y": 566
          },
          {
            "x": 364,
            "y": 542
          },
          {
            "x": 339,
            "y": 508
          },
          {
            "x": 330,
            "y": 477
          },
          {
            "x": 327,
            "y": 457
          },
          {
            "x": 312,
            "y": 428
          },
          {
            "x": 304,
            "y": 412
          },
          {
            "x": 304,
            "y": 379
          },
          {
            "x": 327,
            "y": 341
          },
          {
            "x": 342,
            "y": 308
          },
          {
            "x": 341,
            "y": 281
          },
          {
            "x": 342,
            "y": 256
          },
          {
            "x": 360,
            "y": 226
          },
          {
            "x": 389,
            "y": 210
          },
          {
            "x": 431,
            "y": 199
          },
          {
            "x": 484,
            "y": 194
          },
          {
            "x": 546,
            "y": 196
          },
          {
            "x": 603,
            "y": 190
          },
          {
            "x": 646,
            "y": 194
          }
        ],
        [
          {
            "x": 757,
            "y": 233
          },
          {
            "x": 787,
            "y": 218
          },
          {
            "x": 827,
            "y": 195
          },
          {
            "x": 873,
            "y": 204
          },
          {
            "x": 913,
            "y": 216
          },
          {
            "x": 931,
            "y": 245
          },
          {
            "x": 890,
            "y": 313
          },
          {
            "x": 884,
            "y": 340
          },
          {
            "x": 886,
            "y": 380
          },
          {
            "x": 892,
            "y": 429
          },
          {
            "x": 883,
            "y": 470
          },
          {
            "x": 891,
            "y": 502
          },
          {
            "x": 891,
            "y": 533
          },
          {
            "x": 889,
            "y": 554
          },
          {
            "x": 887,
            "y": 559
          },
          {
            "x": 877,
            "y": 566
          },
          {
            "x": 849,
            "y": 579
          },
          {
            "x": 827,
            "y": 594
          },
          {
            "x": 815,
            "y": 607
          },
          {
            "x": 793,
            "y": 605
          },
          {
            "x": 771,
            "y": 598
          },
          {
            "x": 766,
            "y": 569
          },
          {
            "x": 759,
            "y": 519
          },
          {
            "x": 747,
            "y": 467
          },
          {
            "x": 739,
            "y": 429
          },
          {
            "x": 736,
            "y": 408
          },
          {
            "x": 746,
            "y": 361
          },
          {
            "x": 753,
            "y": 338
          },
          {
            "x": 756,
            "y": 312
          },
          {
            "x": 752,
            "y": 285
          },
          {
            "x": 753,
            "y": 260
          }
        ]
      ],
      "maskStrokes": [],
      "useMaskWalls": true,
      "maskWallInsetPx": -2,
      "useBackFloorWall": true,
      "camera": {
        "fov": 59,
        "pitchDeg": 64,
        "dist": 12.1,
        "offsetX": 0,
        "offsetY": -2.25
      },
      "box": {
        "minX": -4.05,
        "maxX": 3.85,
        "minZ": -2.6,
        "maxZ": 1.6,
        "floorY": 0,
        "wallHeight": 5.5,
        "dividerEnabled": true,
        "dividerX": 1.15,
        "dividerThickness": 0.1,
        "dividerAngleDeg": -4
      },
      "extractedMaskContours": []
    },
    "meds": {
      "label": "Медицина",
      "dot": {
        "x": 718,
        "y": 517
      },
      "openFlapOffset": {
        "dx": 0,
        "dy": 0,
        "scale": 1,
        "rotZ": 0
      },
      "diveEnd": {
        "x": 478,
        "y": 243,
        "z": 300,
        "scale": 2.31,
        "scaleX": 1.06,
        "scaleY": 1.09,
        "rotX": 18.5,
        "rotY": -16,
        "rotZ": 0,
        "pivotX": 50,
        "pivotY": 68,
        "flipX": false,
        "opacity": 0.98
      },
      "handPoses": {
        "entry": {
          "x": 1120,
          "y": 760,
          "z": 20,
          "scale": 0.9,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": 6,
          "rotY": -8,
          "rotZ": 12,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 0
        },
        "hover": {
          "x": 818,
          "y": 598,
          "z": 0,
          "scale": 0.92,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": 0,
          "rotY": -4,
          "rotZ": -12,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        },
        "grab": {
          "x": 830,
          "y": 534,
          "z": 10,
          "scale": 0.94,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": -4,
          "rotY": -6,
          "rotZ": -16,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        },
        "pull": {
          "x": 695,
          "y": 410,
          "z": 20,
          "scale": 0.98,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": -8,
          "rotY": -8,
          "rotZ": -18,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        }
      },
      "maskPolygons": [
        [
          {
            "x": 883,
            "y": 405
          },
          {
            "x": 888,
            "y": 441
          },
          {
            "x": 889,
            "y": 455
          },
          {
            "x": 840,
            "y": 463
          },
          {
            "x": 816,
            "y": 470
          },
          {
            "x": 775,
            "y": 480
          },
          {
            "x": 728,
            "y": 502
          },
          {
            "x": 676,
            "y": 497
          },
          {
            "x": 630,
            "y": 498
          },
          {
            "x": 582,
            "y": 497
          },
          {
            "x": 535,
            "y": 483
          },
          {
            "x": 498,
            "y": 471
          },
          {
            "x": 462,
            "y": 465
          },
          {
            "x": 402,
            "y": 459
          },
          {
            "x": 404,
            "y": 415
          },
          {
            "x": 415,
            "y": 344
          },
          {
            "x": 412,
            "y": 293
          },
          {
            "x": 480,
            "y": 283
          },
          {
            "x": 579,
            "y": 280
          },
          {
            "x": 738,
            "y": 285
          },
          {
            "x": 891,
            "y": 298
          }
        ]
      ],
      "maskStrokes": [],
      "useMaskWalls": true,
      "maskWallInsetPx": 0,
      "useBackFloorWall": false,
      "camera": {
        "fov": 51.5,
        "pitchDeg": 73,
        "dist": 10.5,
        "offsetX": 0.15,
        "offsetY": -1.15
      },
      "box": {
        "minX": -2.55,
        "maxX": 2.5,
        "minZ": -0.6,
        "maxZ": 1.35,
        "floorY": 0,
        "wallHeight": 4.5,
        "dividerEnabled": false,
        "dividerX": 0,
        "dividerThickness": 0.2,
        "dividerAngleDeg": 0
      },
      "extractedMaskContours": []
    },
    "notes": {
      "label": "Блокнот и записки",
      "dot": {
        "x": 301,
        "y": 529
      },
      "openFlapOffset": {
        "dx": 0,
        "dy": 0,
        "scale": 1,
        "rotZ": 0
      },
      "diveEnd": {
        "x": 656,
        "y": 391,
        "z": 188,
        "scale": 1.85,
        "scaleX": 1,
        "scaleY": 1,
        "rotX": 8,
        "rotY": 16,
        "rotZ": 0,
        "pivotX": 28,
        "pivotY": 68,
        "flipX": false,
        "opacity": 1
      },
      "handPoses": {
        "entry": {
          "x": 1060,
          "y": 760,
          "z": 20,
          "scale": 0.9,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": 6,
          "rotY": -8,
          "rotZ": 10,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 0
        },
        "hover": {
          "x": 400,
          "y": 615,
          "z": 0,
          "scale": 0.92,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": 0,
          "rotY": -4,
          "rotZ": -16,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        },
        "grab": {
          "x": 389,
          "y": 566,
          "z": 10,
          "scale": 0.94,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": -4,
          "rotY": -6,
          "rotZ": -20,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        },
        "pull": {
          "x": 412,
          "y": 574,
          "z": 20,
          "scale": 0.98,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": -8,
          "rotY": -10,
          "rotZ": -24,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        }
      },
      "maskPolygons": [
        [
          {
            "x": 846,
            "y": 333
          },
          {
            "x": 839,
            "y": 370
          },
          {
            "x": 829,
            "y": 412
          },
          {
            "x": 840,
            "y": 445
          },
          {
            "x": 831,
            "y": 466
          },
          {
            "x": 786,
            "y": 469
          },
          {
            "x": 699,
            "y": 489
          },
          {
            "x": 627,
            "y": 497
          },
          {
            "x": 531,
            "y": 477
          },
          {
            "x": 493,
            "y": 463
          },
          {
            "x": 458,
            "y": 456
          },
          {
            "x": 465,
            "y": 423
          },
          {
            "x": 468,
            "y": 396
          },
          {
            "x": 449,
            "y": 333
          },
          {
            "x": 445,
            "y": 323
          },
          {
            "x": 466,
            "y": 223
          },
          {
            "x": 814,
            "y": 225
          },
          {
            "x": 829,
            "y": 314
          }
        ]
      ],
      "maskStrokes": [],
      "useMaskWalls": true,
      "maskWallInsetPx": 0,
      "useBackFloorWall": false,
      "camera": {
        "fov": 54.5,
        "pitchDeg": 44.5,
        "dist": 14.6,
        "offsetX": 1.45,
        "offsetY": -4.4
      },
      "box": {
        "minX": -0.95,
        "maxX": 3.8,
        "minZ": -1.7,
        "maxZ": 3.8,
        "floorY": 0,
        "wallHeight": 8.2,
        "dividerEnabled": false,
        "dividerX": -2.5,
        "dividerThickness": 0.2,
        "dividerAngleDeg": 2
      },
      "extractedMaskContours": []
    },
    "dice": {
      "label": "Кубики",
      "dot": {
        "x": 785,
        "y": 406
      },
      "openFlapOffset": {
        "dx": 0,
        "dy": 0,
        "scale": 1,
        "rotZ": 0
      },
      "diveEnd": {
        "x": 350,
        "y": 350,
        "z": 65,
        "scale": 1.9,
        "scaleX": 1,
        "scaleY": 1,
        "rotX": 8,
        "rotY": -22,
        "rotZ": 0,
        "pivotX": 80,
        "pivotY": 62,
        "flipX": false,
        "opacity": 1
      },
      "handPoses": {
        "entry": {
          "x": 820,
          "y": 780,
          "z": 20,
          "scale": 0.9,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": 6,
          "rotY": 6,
          "rotZ": 18,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 0
        },
        "hover": {
          "x": 620,
          "y": 560,
          "z": 0,
          "scale": 0.92,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": 2,
          "rotY": 4,
          "rotZ": 4,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        },
        "grab": {
          "x": 555,
          "y": 505,
          "z": 10,
          "scale": 0.94,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": -4,
          "rotY": 2,
          "rotZ": -2,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        },
        "pull": {
          "x": 525,
          "y": 450,
          "z": 20,
          "scale": 0.98,
          "scaleX": 1,
          "scaleY": 1,
          "rotX": -8,
          "rotY": 0,
          "rotZ": -8,
          "pivotX": 50,
          "pivotY": 50,
          "flipX": false,
          "opacity": 1
        }
      },
      "maskPolygons": [
        [
          {
            "x": 848,
            "y": 301
          },
          {
            "x": 848,
            "y": 340
          },
          {
            "x": 835,
            "y": 377
          },
          {
            "x": 842,
            "y": 417
          },
          {
            "x": 841,
            "y": 456
          },
          {
            "x": 790,
            "y": 466
          },
          {
            "x": 733,
            "y": 481
          },
          {
            "x": 686,
            "y": 496
          },
          {
            "x": 623,
            "y": 500
          },
          {
            "x": 575,
            "y": 497
          },
          {
            "x": 500,
            "y": 467
          },
          {
            "x": 455,
            "y": 457
          },
          {
            "x": 427,
            "y": 450
          },
          {
            "x": 439,
            "y": 435
          },
          {
            "x": 444,
            "y": 394
          },
          {
            "x": 451,
            "y": 346
          },
          {
            "x": 431,
            "y": 319
          },
          {
            "x": 431,
            "y": 296
          },
          {
            "x": 451,
            "y": 275
          },
          {
            "x": 481,
            "y": 308
          },
          {
            "x": 810,
            "y": 299
          }
        ]
      ],
      "maskStrokes": [],
      "useMaskWalls": true,
      "maskWallInsetPx": 0,
      "useBackFloorWall": false,
      "camera": {
        "fov": 74.5,
        "pitchDeg": 69,
        "dist": 13.2,
        "offsetX": -3.95,
        "offsetY": -1.5
      },
      "box": {
        "minX": -9,
        "maxX": 0.3,
        "minZ": -0.3,
        "maxZ": 2.15,
        "floorY": 0,
        "wallHeight": 7.2,
        "dividerEnabled": false,
        "dividerX": 1.1,
        "dividerThickness": 0.26,
        "dividerAngleDeg": -1
      },
      "extractedMaskContours": []
    }
  },
  "containers": {
    "medkit": {
      "extractPreset": "fly_to_camera",
      "extractMs": 580,
      "lidAxis": "rotateX",
      "openLidMs": 620,
      "leftHandPose": {
        "x": 640,
        "y": 625,
        "scale": 1,
        "rotZ": 0
      },
      "tray": {
        "minX": -1.05,
        "maxX": 1.05,
        "minZ": -0.95,
        "maxZ": 1.25,
        "floorY": 0,
        "wallHeight": 1.8,
        "camFov": 36,
        "camPitchDeg": 84,
        "camDist": 5.4,
        "camOffsetX": 0,
        "camOffsetY": 0,
        "debugWireframe": false
      }
    },
    "notebook": {
      "extractPreset": "fly_to_camera",
      "extractMs": 580,
      "lidAxis": "rotateY",
      "openLidMs": 650,
      "leftHandPose": {
        "x": 640,
        "y": 635,
        "scale": 1,
        "rotZ": 0
      }
    },
    "diceBox": {
      "extractPreset": "fly_to_camera",
      "extractMs": 580,
      "lidAxis": "rotateX",
      "openLidMs": 620,
      "leftHandPose": {
        "x": 640,
        "y": 630,
        "scale": 1,
        "rotZ": 0
      }
    }
  },
  "animations": {
    "raise": {
      "preset": "swing_from_shoulder",
      "raiseMs": 580,
      "lowerMs": 420,
      "overshoot": 1.35,
      "arcX": -24,
      "arcY": -36,
      "breathAmp": 4.5,
      "breathSpeed": 1.85,
      "mouseParallax": 9
    },
    "handAnim": {
      "preset": "high_arc",
      "enterMs": 280,
      "toGrabMs": 140,
      "grabHoldMs": 140,
      "pullMs": 250,
      "exitMs": 240,
      "arcLift": -48,
      "handBreathAmp": 3.5,
      "handPerspective": 900
    },
    "flapOpen": {
      "preset": "unbuckle_tug",
      "durationMs": 460,
      "switchAt": 0.42,
      "crossfadeMs": 160,
      "recoilX": 0,
      "recoilY": 14,
      "recoilRotX": 6,
      "recoilRotZ": 2.5
    },
    "diveToTop": {
      "preset": "fast_dive_dark_cut",
      "durationMs": 800,
      "darkCutAlpha": 55,
      "crossfadeStart": 0.38,
      "crossfadeEnd": 0.72,
      "topStartScale": 0.92,
      "joltImpulse": 0.55
    },
    "closeBack": {
      "preset": "exact_reverse",
      "closeMs": 150
    }
  },
  "pocket3d": {
    "visuals": {
      "outlineThickness": 0.028,
      "debugWireframe": false
    },
    "physics": {
      "swipeForce": 0.9,
      "damping": 0.45,
      "uprightStability": 0.55,
      "gravity": 18,
      "requireDrag": false,
      "keepContainersVertical": true,
      "containerTiltDeg": 78
    },
    "itemScales": {
      "stew": 2.27,
      "potato": 2.08,
      "sweets": 1.79,
      "coffee": 1,
      "candle": 1.35,
      "kerosene": 1.53,
      "bandage": 2.37,
      "alcohol": 1.43,
      "admin_pills": 1,
      "medkit_ai2": 2.60,
      "iodine": 1,
      "valerian": 1,
      "pills": 1,
      "notebook": 4.49,
      "note": 1,
      "dice_box": 5.25,
      "tape": 1.35
    }
  }
};

  // Принудительно отключаем отладочный каркас
  if (BACKPACK_CONFIG.pocket3d && BACKPACK_CONFIG.pocket3d.visuals) {
    BACKPACK_CONFIG.pocket3d.visuals.debugWireframe = false;
  }

  const cfg = BACKPACK_CONFIG;

  const IS_MOBILE = Boolean(
    (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
    (typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent || ""))
  );

  const BAG_BASE_H = 560;
  const HAND_BASE_H = 420;
  const POCKET_ORDER = ["food_light", "meds", "notes", "dice"];
  const POCKET_META = {
    food_light: { num: 1, title: "Освещение — Еда",   short: "Освещение — Еда",   containerId: null },
    meds:       { num: 2, title: "Медицина",          short: "Медицина",          containerId: "medkit" },
    notes:      { num: 3, title: "Блокнот и записки", short: "Блокнот и записки", containerId: "notebook" },
    dice:       { num: 4, title: "Кубики",            short: "Кубики",            containerId: "diceBox" }
  };
  const CONTAINER_META = {
    medkit:   { title: "Аптечка АИ-2", pocketId: "meds",  itemType: "medkit_ai2", closedSlot: "medkitClosed",  openSlot: "medkitOpen" },
    notebook: { title: "Блокнот",      pocketId: "notes", itemType: "notebook",   closedSlot: "notebookCover", openSlot: "notebookSpread" },
    diceBox:  { title: "Ящик кубиков", pocketId: "dice",  itemType: "dice_box",   closedSlot: "diceBoxClosed", openSlot: "diceBoxOpen" }
  };

  const ITEM_CATALOG = {
    stew:        { name: "Тушёнка",            shape: "cyl",     r: 0.56, h: 0.62,  mass: 3.2,  scaleKey: "stew",        comp: "left",  sound: "tin" },
    potato:      { name: "Картошка",           shape: "potato",  r: 0.31, h: 0.56,  mass: 0.65, scaleKey: "potato",      comp: "left",  sound: "potato" },
    sweets:      { name: "Сгущённое молоко",   shape: "cyl",     r: 0.45, h: 0.76,  mass: 2.8,  scaleKey: "sweets",      comp: "left",  sound: "tin" },
    coffee:      { name: "Пакетик кофе",       shape: "box",     hx: 0.58, hy: 0.10, hz: 0.37, mass: 0.6,  scaleKey: "coffee", comp: "left", sound: "potato" },
    candle:      { name: "Восковая свеча",     shape: "capsule", r: 0.165, halfLen: 0.69, mass: 0.50, scaleKey: "candle", comp: "right", sound: "wax" },
    candle_75:   { name: "Восковая свеча",     shape: "capsule", r: 0.165, halfLen: 0.52, mass: 0.42, scaleKey: "candle", comp: "right", sound: "wax" },
    candle_50:   { name: "Восковая свеча",     shape: "capsule", r: 0.168, halfLen: 0.35, mass: 0.34, scaleKey: "candle", comp: "right", sound: "wax" },
    candle_25:   { name: "Огарок свечи",       shape: "capsule", r: 0.175, halfLen: 0.19, mass: 0.24, scaleKey: "candle", comp: "right", sound: "wax" },
    kerosene:    { name: "Керосин 0.5 л",      shape: "cyl",     r: 0.41, h: 1.60,  mass: 3.6,  scaleKey: "kerosene",    comp: "right", sound: "glass" },
    tape:        { name: "Малярный скотч",     shape: "cyl",     r: 0.44, h: 0.30,  mass: 0.65, scaleKey: "tape",        comp: "right", sound: "potato" },
    bandage:     { name: "Бинт стерильный",    shape: "capsule", r: 0.23, halfLen: 0.54, mass: 0.8,  scaleKey: "bandage", comp: "any",  sound: "potato" },
    alcohol:     { name: "Спирт 70%",          shape: "cyl",     r: 0.30, h: 1.24,  mass: 2.2,  scaleKey: "alcohol",     comp: "any",   sound: "glass" },
    admin_pills: { name: "Таблетки ГО",        shape: "box",     hx: 0.42, hy: 0.06, hz: 0.24, mass: 0.35, scaleKey: "admin_pills", comp: "any", sound: "wax" },
    medkit_ai2:  { name: "Аптечка АИ-2",       shape: "box",     hx: 0.50, hy: 0.13, hz: 0.50, mass: 1.6,  scaleKey: "medkit_ai2", comp: "any", sound: "tin", containerId: "medkit" },
    iodine:      { name: "Йод 5%",             shape: "cyl",     r: 0.25, h: 0.88,  mass: 1.1,  scaleKey: "iodine",      comp: "any",   sound: "glass" },
    valerian:    { name: "Валериана",          shape: "cyl",     r: 0.25, h: 0.92,  mass: 1.1,  scaleKey: "valerian",    comp: "any",   sound: "glass" },
    pills:       { name: "Парацетамол",        shape: "pill",    r: 0.14, h: 0.075, mass: 0.08, scaleKey: "pills",       comp: "any",   sound: "wax" },
    notebook:    { name: "Блокнот",            shape: "box",     hx: 0.48, hy: 0.11, hz: 0.74, mass: 1.4,  scaleKey: "notebook", comp: "any", sound: "potato", containerId: "notebook" },
    note:        { name: "Записка",            shape: "box",     hx: 0.48, hy: 0.03, hz: 0.34, mass: 0.15, scaleKey: "note", comp: "any", sound: "potato" },
    dice_box:    { name: "Ящик кубиков",       shape: "box",     hx: 0.62, hy: 0.21, hz: 0.48, mass: 2.2,  scaleKey: "dice_box", comp: "any", sound: "tin", containerId: "diceBox" }
  };

  const ASSET_PATHS = {
    closed:        "рюкзак/closed.png",
    handSheet:     "рюкзак/hands.png",
    trim1:         "рюкзак/trim1.png",
    trim2:         "рюкзак/trim2.png",
    trim3:         "рюкзак/trim3.jpg",
    medkitClosed:  "рюкзак/medkit_closed.png",
    medkitOpen:    "рюкзак/medkit_open.png",
    diceBoxClosed: "рюкзак/dice_box_closed.png",
    notebookCoverCandidates: [
      "обложка.jfif",
      "обложка.jpg",
      "обложка.jpeg",
      "обложка.png",
      "обложка.webp",
      "Обложка.jfif",
      "Обложка.jpg",
      "Обложка.png"
    ],
    diceBoxClosedCandidates: [
      "рюкзак/dice_box_closed.png",
      "рюкзак/dice_box_closed.jpg",
      "рюкзак/dice_box_closed.jpeg",
      "рюкзак/dice_box_closed.webp",
      "рюкзак/Состаренная крышка деревянного ящика.png",
      "Состаренная крышка деревянного ящика.png",
      "dice_box_closed.png",
      "dice_box_closed.jpg"
    ],
    pockets: {
      food_light: { openFlap: "рюкзак/p1_flap.png", insideBg: "рюкзак/p1_in.png" },
      meds:       { openFlap: "рюкзак/p2_flap.png", insideBg: "рюкзак/p2_in.png" },
      notes:      { openFlap: "рюкзак/p3_flap.png", insideBg: "рюкзак/p3_in.png" },
      dice:       { turnedClosed: "рюкзак/p4_turned.png", openFlap: "рюкзак/p4_flap.png", insideBg: "рюкзак/p4_in.png" }
    }
  };

  /* ==================== MODULE STATE ==================== */
  let bridge = null;
  let mounted = false;
  let stylesInjected = false;
  let assetsStarted = false;
  let corePreloadPromise = null;
  let bagTurnedActive = false;
  let pocketNeedsRender = true;
  let mkNeedsRender = true;
  let isOpenFlag = false;
  let isClosingFlag = false;
  let pausedForExternalModal = false;

  let THREE = null;
  let threeReady = false;
  let RAPIER = null;
  let rapierReady = false;
  let threeInitPromise = null;

  const appState = {
    phase: "hidden", // hidden | closed | animating | flap_open | open_top | container
    activePocket: "food_light",
    activeContainer: "medkit",
    containerOpen: false,
    hoveredPocket: null,
    handHoverAmount: 0,
    playbackSpeed: 1.0
  };

  let dom = null;
  let activeAnimCancel = null;
  let hoverRafId = null;
  let idleRafId = null;
  let threeRafId = null;
  let mkRafId = null;
  let toastTimer = null;

  /* ==================== PROCEDURAL AUDIO (WEB AUDIO) ==================== */
    const SoundFX = (() => {
      let ctx = null;
      let muted = false;
      const lastTime = {};
      function isMuted() { return muted; }
      function setMuted(v) { muted = Boolean(v); }
      function ensureCtx() {
        if (muted) return null;
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ctx = new AC();
        }
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        return ctx;
      }
      function canPlay(key, minGapMs = 65) {
        const now = performance.now();
        if (lastTime[key] && now - lastTime[key] < minGapMs) return false;
        lastTime[key] = now;
        return true;
      }
      function playCanvasRustle(intensity = 0.65, withBuckle = false) {
        const c = ensureCtx();
        if (!c || !canPlay("canvas", 90)) return;
        const t0 = c.currentTime;
        const dur = 0.22;
        const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.sin((i / data.length) * Math.PI);
        const src = c.createBufferSource();
        src.buffer = buf;
        const filter = c.createBiquadFilter();
        filter.type = "bandpass"; filter.frequency.setValueAtTime(680, t0); filter.Q.setValueAtTime(1.1, t0);
        const gain = c.createGain();
        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.linearRampToValueAtTime(0.14 * intensity, t0 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        src.connect(filter).connect(gain).connect(c.destination);
        src.start(t0);
        if (withBuckle) {
          const osc = c.createOscillator(), g2 = c.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(1180, t0 + 0.03);
          osc.frequency.exponentialRampToValueAtTime(520, t0 + 0.085);
          g2.gain.setValueAtTime(0.001, t0 + 0.03);
          g2.gain.linearRampToValueAtTime(0.11 * intensity, t0 + 0.036);
          g2.gain.exponentialRampToValueAtTime(0.001, t0 + 0.09);
          osc.connect(g2).connect(c.destination);
          osc.start(t0 + 0.03); osc.stop(t0 + 0.095);
        }
      }
      function playImpact(material, speed = 1.0) {
        const c = ensureCtx();
        if (!c) return;
        const vol = Math.min(1, Math.max(0.08, speed * 0.25));
        if (vol < 0.09 || !canPlay("imp_" + material, 65)) return;
        const t0 = c.currentTime;
        if (material === "tin") {
          [420, 690].forEach((f, idx) => {
            const osc = c.createOscillator(), g = c.createGain();
            osc.type = idx === 0 ? "triangle" : "sine";
            osc.frequency.setValueAtTime(f + Math.random() * 25, t0);
            g.gain.setValueAtTime(0.07 * vol, t0);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.11);
            osc.connect(g).connect(c.destination); osc.start(t0); osc.stop(t0 + 0.12);
          });
        } else if (material === "glass") {
          [1480, 2320].forEach((f) => {
            const osc = c.createOscillator(), g = c.createGain();
            osc.type = "sine"; osc.frequency.setValueAtTime(f + Math.random() * 60, t0);
            g.gain.setValueAtTime(0.055 * vol, t0);
            g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.14);
            osc.connect(g).connect(c.destination); osc.start(t0); osc.stop(t0 + 0.15);
          });
        } else if (material === "wax") {
          const osc = c.createOscillator(), g = c.createGain();
          osc.type = "sine"; osc.frequency.setValueAtTime(340 + Math.random() * 40, t0);
          osc.frequency.exponentialRampToValueAtTime(170, t0 + 0.045);
          g.gain.setValueAtTime(0.055 * vol, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.055);
          osc.connect(g).connect(c.destination); osc.start(t0); osc.stop(t0 + 0.06);
        } else {
          const osc = c.createOscillator(), g = c.createGain();
          osc.type = "sine"; osc.frequency.setValueAtTime(145 + Math.random() * 20, t0);
          osc.frequency.exponentialRampToValueAtTime(68, t0 + 0.06);
          g.gain.setValueAtTime(0.08 * vol, t0);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.07);
          osc.connect(g).connect(c.destination); osc.start(t0); osc.stop(t0 + 0.075);
        }
      }
      return { playCanvasRustle, playImpact, unlock: ensureCtx, isMuted, setMuted };
    })();

  const BACKPACK_AUDIO_FOLDERS = ["АУДИО 2", "АУДИО", "рюкзак"];
  let lastTurnSoundAt = 0;

  function playBackpackSfx(names, vol = 0.85, fallbackFn = null) {
    if (window.AudioSystem && typeof window.AudioSystem.playSfx === "function") {
      window.AudioSystem.playSfx(names, vol, BACKPACK_AUDIO_FOLDERS).then((played) => {
        if (!played && typeof fallbackFn === "function") fallbackFn();
      });
      return;
    }
    if (window.AudioSystem && typeof window.AudioSystem.playAudioSmart === "function") {
      window.AudioSystem.playAudioSmart(BACKPACK_AUDIO_FOLDERS, names, vol).then((played) => {
        if (!played && typeof fallbackFn === "function") fallbackFn();
      });
      return;
    }
    if (typeof fallbackFn === "function") fallbackFn();
  }



  /* ==================== PLACEHOLDERS & BFS WHITE-KEY ==================== */
    function makeCanvas(w, h) {
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w));
      c.height = Math.max(1, Math.round(h));
      return c;
    }

    function buildPlaceholderBag(openPocketId = null) {
      const c = makeCanvas(640, 720);
      const g = c.getContext("2d");
      g.clearRect(0, 0, 640, 720);
      g.fillStyle = "#c9a88c"; g.strokeStyle = "#12100e"; g.lineWidth = 4;
      g.beginPath(); g.roundRect(272, 18, 96, 62, 22); g.fill(); g.stroke();
      g.fillStyle = "#6c4b32";
      g.beginPath(); g.roundRect(298, 56, 44, 86, 8); g.fill(); g.stroke();
      g.fillStyle = "#686248";
      g.beginPath(); g.roundRect(128, 130, 384, 490, 48); g.fill(); g.stroke();
      // Left (dice), Center (meds), Right (notes) front/side pockets
      const drawPkt = (x, y, w, h, label, isOpen) => {
        g.fillStyle = isOpen ? "#221f19" : "#5b553f";
        g.beginPath(); g.roundRect(x, y, w, h, 16); g.fill(); g.stroke();
        g.fillStyle = "rgba(255,245,225,0.65)"; g.font = "bold 12px Georgia, serif"; g.textAlign = "center";
        g.fillText(label, x + w / 2, y + h / 2 + 4);
      };
      drawPkt(74, 338, 78, 210, "КУБ.", openPocketId === "dice");
      drawPkt(240, 360, 160, 195, "МЕД", openPocketId === "meds");
      drawPkt(488, 338, 78, 210, "БЛОКН.", openPocketId === "notes");
      g.fillStyle = "#5c3b24";
      g.fillRect(216, 220, 26, 360); g.strokeRect(216, 220, 26, 360);
      g.fillRect(398, 220, 26, 360); g.strokeRect(398, 220, 26, 360);
      if (openPocketId !== "food_light") {
        g.fillStyle = "#777054";
        g.beginPath(); g.roundRect(120, 128, 400, 198, [44, 44, 62, 62]); g.fill(); g.stroke();
        g.fillStyle = "#9d9384";
        g.fillRect(211, 292, 36, 32); g.strokeRect(211, 292, 36, 32);
        g.fillRect(393, 292, 36, 32); g.strokeRect(393, 292, 36, 32);
      } else {
        g.fillStyle = "#58523d";
        g.beginPath(); g.roundRect(146, 56, 348, 118, 30); g.fill(); g.stroke();
        g.fillStyle = "#181511";
        g.beginPath(); g.ellipse(320, 194, 152, 54, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      }
      g.fillStyle = "rgba(255,245,225,0.45)";
      g.font = "bold 16px Georgia, serif"; g.textAlign = "center";
      g.fillText(openPocketId ? `ОТКРЫТ: ${POCKET_META[openPocketId].short}` : "ПЛЕЙСХОЛДЕР: ЗАКРЫТЫЙ РЮКЗАК", 320, 665);
      return c;
    }

    function buildPlaceholderHandSheet() {
      const c = makeCanvas(840, 460);
      const g = c.getContext("2d");
      g.clearRect(0, 0, 840, 460);
      g.save(); g.translate(210, 250);
      g.fillStyle = "#3c3b38"; g.strokeStyle = "#111"; g.lineWidth = 4;
      g.beginPath(); g.roundRect(-24, 58, 120, 175, 22); g.fill(); g.stroke();
      g.fillStyle = "#cfa98c";
      g.beginPath(); g.ellipse(10, 16, 52, 62, -0.22, 0, Math.PI * 2); g.fill(); g.stroke();
      for (let i = 0; i < 4; i++) {
        g.beginPath(); g.roundRect(-42 + i * 24, -84 + Math.abs(i - 1.5) * 10, 18, 72, 9); g.fill(); g.stroke();
      }
      g.fillStyle = "rgba(255,255,255,0.55)"; g.font = "bold 14px sans-serif"; g.textAlign = "center";
      g.fillText("HOVER", 10, 180);
      g.restore();

      g.save(); g.translate(630, 250);
      g.fillStyle = "#3c3b38"; g.strokeStyle = "#111"; g.lineWidth = 4;
      g.beginPath(); g.roundRect(-24, 58, 120, 175, 22); g.fill(); g.stroke();
      g.fillStyle = "#cfa98c";
      g.beginPath(); g.roundRect(-48, -32, 108, 92, 26); g.fill(); g.stroke();
      for (let i = 0; i < 4; i++) {
        g.beginPath(); g.roundRect(-44 + i * 24, -40, 20, 38, 8); g.fill(); g.stroke();
      }
      g.fillStyle = "rgba(255,255,255,0.55)"; g.font = "bold 14px sans-serif"; g.textAlign = "center";
      g.fillText("GRAB", 10, 180);
      g.restore();
      return c;
    }

    function buildPlaceholderTopDown(pid = "food_light") {
      const c = makeCanvas(1280, 720);
      const g = c.getContext("2d");
      g.fillStyle = "#060504"; g.fillRect(0, 0, 1280, 720);
      g.fillStyle = "#6c644c"; g.strokeStyle = "#12100d"; g.lineWidth = 6;
      g.beginPath(); g.roundRect(230, 70, 820, 610, 130); g.fill(); g.stroke();
      const grad = g.createRadialGradient(640, 390, 90, 640, 390, 420);
      grad.addColorStop(0, "#4e4635"); grad.addColorStop(1, "#1e1a14");
      g.fillStyle = grad;
      g.beginPath(); g.roundRect(305, 165, 670, 445, 76); g.fill(); g.stroke();
      if (pid === "food_light") {
        g.save(); g.translate(722, 390); g.rotate(0.11);
        g.fillStyle = "#766d52";
        g.beginPath(); g.roundRect(-16, -210, 32, 420, 10); g.fill(); g.stroke();
        g.restore();
        g.fillStyle = "rgba(255,245,220,0.28)"; g.font = "bold 18px Georgia, serif"; g.textAlign = "center";
        g.fillText("ЛЕВЫЙ ОТСЕК (ЕДА)", 510, 145);
        g.fillText("ПРАВЫЙ (СВЕТ)", 855, 145);
      } else {
        g.fillStyle = "rgba(255,245,220,0.28)"; g.font = "bold 20px Georgia, serif"; g.textAlign = "center";
        g.fillText(`КАРМАН: ${POCKET_META[pid].title}`, 640, 145);
      }
      return c;
    }

    function buildPlaceholderTrim1() {
      const c = makeCanvas(1280, 720);
      const g = c.getContext("2d");
      g.fillStyle = "#000"; g.fillRect(0, 0, 1280, 720);
      const cw = 1280 / 3, ch = 720 / 3;
      const drawCell = (col, row, bg, fn) => {
        const x = col * cw + 4, y = row * ch + 4, w = cw - 8, h = ch - 8;
        g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
        g.fillStyle = bg; g.fillRect(x, y, w, h); fn(x, y, w, h); g.restore();
      };
      drawCell(0, 0, "#d7c39c", (x, y, w, h) => {
        g.fillStyle = "#a33327"; g.fillRect(x, y, w, h * 0.24); g.fillRect(x, y + h * 0.78, w, h * 0.22);
        g.fillStyle = "#221a14"; g.font = "bold 46px Georgia, serif"; g.textAlign = "center";
        g.fillText("ТУШЁНКА", x + w / 2, y + h * 0.58);
      });
      drawCell(1, 0, "#6e7170", (x, y, w, h) => {
        for (let r = 98; r >= 26; r -= 22) {
          g.beginPath(); g.arc(x + w / 2, y + h / 2, r, 0, Math.PI * 2);
          g.strokeStyle = "#2b2c2b"; g.lineWidth = 4; g.stroke();
        }
      });
      drawCell(2, 0, "#b8965d", (x, y, w, h) => {
        let seed = 4201;
        const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
        for (let i = 0; i < 140; i++) {
          g.fillStyle = rand() > 0.5 ? "rgba(72,50,24,0.34)" : "rgba(230,206,158,0.24)";
          g.beginPath(); g.arc(x + rand() * w, y + rand() * h, 2 + rand() * 5, 0, Math.PI * 2); g.fill();
        }
      });
      drawCell(0, 1, "#ece9e1", (x, y, w, h) => {
        for (let i = 0; i < 90; i++) {
          g.fillStyle = i % 2 ? "rgba(255,255,255,0.22)" : "rgba(130,115,92,0.16)";
          g.fillRect(x + ((i * 59) % w), y + ((i * 37) % h), 20 + (i % 25), 3);
        }
      });
      drawCell(1, 1, "#e7dec9", (x, y, w, h) => {
        const labels = ["ВАЛЕРИАНА", "ЙОД 5%", "СПИРТ 70%"];
        const stripes = ["#8c7c48", "#8f5127", "#3d6b94"];
        labels.forEach((txt, i) => {
          const sy = y + i * (h / 3);
          g.strokeStyle = stripes[i]; g.lineWidth = 4; g.strokeRect(x + 10, sy + 8, w - 20, h / 3 - 16);
          g.fillStyle = "#1d1a16"; g.font = "bold 32px sans-serif"; g.textAlign = "center";
          g.fillText(txt, x + w / 2, sy + h / 6 + 11);
        });
      });
      drawCell(2, 1, "#382419", (x, y, w, h) => {
        for (let gx = x + 8; gx < x + w; gx += 18) { g.fillStyle = "#1c100a"; g.fillRect(gx, y, 7, h); }
      });
      drawCell(0, 2, "#d8d1c3", (x, y, w, h) => {
        g.fillStyle = "#b0322a";
        g.fillRect(x + w / 2 - 22, y + 34, 44, 14); g.fillRect(x + w / 2 - 7, y + 19, 14, 44);
        g.fillStyle = "#2a4459"; g.font = "bold 30px sans-serif"; g.textAlign = "center";
        g.fillText("БИНТ СТЕРИЛЬНЫЙ", x + w / 2, y + h * 0.62);
      });
      drawCell(1, 2, "#cfc6b4", (x, y, w, h) => {
        g.strokeStyle = "rgba(90,78,60,0.32)"; g.lineWidth = 1;
        for (let gx = x; gx < x + w; gx += 8) { g.beginPath(); g.moveTo(gx, y); g.lineTo(gx, y + h); g.stroke(); }
        for (let gy = y; gy < y + h; gy += 8) { g.beginPath(); g.moveTo(x, gy); g.lineTo(x + w, gy); g.stroke(); }
      });
      drawCell(2, 2, "#e8eef2", (x, y, w, h) => {
        g.fillStyle = "#1d6c9e"; g.fillRect(x, y + 16, w, h * 0.25); g.fillRect(x, y + h * 0.72, w, h * 0.22);
        g.fillStyle = "#14496e"; g.font = "bold 28px sans-serif"; g.textAlign = "center";
        g.fillText("СГУЩЁННОЕ", x + w / 2, y + h * 0.48); g.fillText("МОЛОКО", x + w / 2, y + h * 0.63);
      });
      return c;
    }

    function buildPlaceholderTrim2() {
      const c = makeCanvas(1280, 720);
      const g = c.getContext("2d");
      g.fillStyle = "#000"; g.fillRect(0, 0, 1280, 720);
      const cw = 1280 / 3, ch = 720 / 3;
      const drawCell = (col, row, bg, fn) => {
        const x = col * cw + 4, y = row * ch + 4, w = cw - 8, h = ch - 8;
        g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
        g.fillStyle = bg; g.fillRect(x, y, w, h); fn(x, y, w, h); g.restore();
      };
      drawCell(0, 0, "#dfd2b4", (x, y, w, h) => {
        g.strokeStyle = "#3a3124"; g.lineWidth = 3; g.strokeRect(x + 14, y + 14, w - 28, h - 28);
        g.fillStyle = "#1c1914"; g.font = "bold 44px sans-serif"; g.textAlign = "center";
        g.fillText("КЕРОСИН", x + w / 2, y + h * 0.56);
      });
      drawCell(1, 0, "#541c09", (x, y, w, h) => { g.fillStyle = "rgba(255,190,140,0.18)"; g.fillRect(x + w * 0.24, y, w * 0.14, h); });
      drawCell(2, 0, "#a9b7b0", (x, y, w, h) => { g.fillStyle = "rgba(255,255,255,0.28)"; g.fillRect(x + w * 0.24, y, w * 0.14, h); });
      drawCell(0, 1, "#5c5115", (x, y, w, h) => { g.fillStyle = "rgba(255,240,160,0.18)"; g.fillRect(x + w * 0.24, y, w * 0.14, h); });
      drawCell(1, 1, "#4b2c1d", (x, y, w, h) => {
        for (let r = 86; r >= 24; r -= 24) {
          g.beginPath(); g.arc(x + w / 2, y + h / 2, r, 0, Math.PI * 2);
          g.strokeStyle = "#1f110a"; g.lineWidth = 5; g.stroke();
        }
      });
      drawCell(2, 1, "#b48c60", (x, y, w, h) => {
        g.strokeStyle = "#3a2515"; g.lineWidth = 4; g.strokeRect(x + 90, y + 36, w - 180, h - 72);
        g.fillStyle = "#2b190d"; g.font = "bold 40px sans-serif"; g.textAlign = "center";
        g.fillText("КОФЕ", x + w / 2, y + h * 0.54);
        g.font = "bold 16px sans-serif"; g.fillText("НАТУРАЛЬНЫЙ", x + w / 2, y + h * 0.67);
      });
      drawCell(0, 2, "#ecebe8", () => {});
      drawCell(1, 2, "#87bcc2", () => {});
      drawCell(2, 2, "#354014", (x, y, w, h) => { g.fillStyle = "rgba(220,245,160,0.16)"; g.fillRect(x + w * 0.24, y, w * 0.14, h); });
      return c;
    }

    function buildPlaceholderContainer(slotKey) {
      const c = makeCanvas(760, 520);
      const g = c.getContext("2d");
      if (slotKey === "medkitClosed") {
        g.fillStyle = "#d96523"; g.strokeStyle = "#1b120d"; g.lineWidth = 8;
        g.beginPath(); g.roundRect(120, 55, 520, 410, 34); g.fill(); g.stroke();
        g.fillStyle = "#2b160a"; g.font = "bold 52px Georgia, serif"; g.textAlign = "center";
        g.fillText("АПТЕЧКА АИ-2", 380, 250);
        g.font = "bold 20px sans-serif"; g.fillText("КЛИКНИТЕ ЧТОБЫ ОТКРЫТЬ", 380, 305);
      } else if (slotKey === "medkitOpen") {
        // Flipped-up lid at top + single open square orange cavity (no divider)
        g.fillStyle = "#b84f18"; g.strokeStyle = "#1a110b"; g.lineWidth = 6;
        g.beginPath(); g.roundRect(165, 16, 430, 88, [22, 22, 6, 6]); g.fill(); g.stroke();
        g.fillStyle = "#d96523"; g.lineWidth = 8;
        g.beginPath(); g.roundRect(150, 102, 460, 396, 26); g.fill(); g.stroke();
        g.fillStyle = "#8a360d";
        g.beginPath(); g.roundRect(184, 134, 392, 332, 16); g.fill();
        g.strokeStyle = "#e88042"; g.lineWidth = 5;
        g.strokeRect(184, 134, 392, 332);
      } else if (slotKey === "notebookCover") {
        g.fillStyle = "#3b4738"; g.strokeStyle = "#141812"; g.lineWidth = 8;
        g.beginPath(); g.roundRect(190, 30, 380, 460, 14); g.fill(); g.stroke();
        g.fillStyle = "#d6cca8"; g.font = "bold 36px Georgia, serif"; g.textAlign = "center";
        g.fillText("БЛОКНОТ", 380, 240);
        g.font = "18px Georgia, serif"; g.fillText("1986 • КОЛЬСКИЙ", 380, 282);
      } else if (slotKey === "notebookSpread") {
        g.fillStyle = "#ded3b4"; g.strokeStyle = "#28231a"; g.lineWidth = 6;
        g.fillRect(40, 35, 680, 450); g.strokeRect(40, 35, 680, 450);
        g.strokeStyle = "rgba(80,95,120,0.25)"; g.lineWidth = 1;
        for (let y = 75; y < 465; y += 26) { g.beginPath(); g.moveTo(60, y); g.lineTo(700, y); g.stroke(); }
        g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 4;
        g.beginPath(); g.moveTo(380, 35); g.lineTo(380, 485); g.stroke();
        g.fillStyle = "#2a2620"; g.font = "20px Georgia, serif"; g.fillText("Записи наблюдения...", 90, 120);
      } else if (slotKey === "diceBoxClosed") {
        g.fillStyle = "#5c3b22"; g.strokeStyle = "#1a1008"; g.lineWidth = 8;
        g.beginPath(); g.roundRect(110, 65, 540, 390, 16); g.fill(); g.stroke();
        g.fillStyle = "#dfc399"; g.font = "bold 38px Georgia, serif"; g.textAlign = "center";
        g.fillText("ЯЩИК КУБИКОВ", 380, 265);
      } else if (slotKey === "diceBoxOpen") {
        g.fillStyle = "#4f311b"; g.strokeStyle = "#1a1008"; g.lineWidth = 8;
        g.fillRect(60, 40, 640, 440); g.strokeRect(60, 40, 640, 440);
        for (let r = 0; r < 2; r++) {
          for (let col = 0; col < 4; col++) {
            const x = 84 + col * 150, y = 66 + r * 198;
            g.fillStyle = "#2b190d"; g.fillRect(x, y, 136, 182);
            g.strokeStyle = "#7a5130"; g.lineWidth = 3; g.strokeRect(x, y, 136, 182);
            g.fillStyle = "#c9ab80"; g.font = "bold 16px Georgia, serif"; g.textAlign = "center";
            g.fillText(`Ячейка ${r * 4 + col + 1}`, x + 68, y + 96);
          }
        }
      } else if (slotKey === "adminPillsTex") {
        c.width = 512; c.height = 280;
        g.fillStyle = "#d9d4c4"; g.fillRect(0, 0, 512, 280);
        g.strokeStyle = "#5d5a50"; g.lineWidth = 6; g.strokeRect(10, 10, 492, 260);
        for (let i = 0; i < 4; i++) {
          const cx = 86 + i * 112;
          const gr = g.createRadialGradient(cx - 8, 132, 6, cx, 140, 42);
          gr.addColorStop(0, "#f2efe4"); gr.addColorStop(1, "#ada694");
          g.fillStyle = gr; g.beginPath(); g.arc(cx, 140, 40, 0, Math.PI * 2); g.fill();
          g.strokeStyle = "#7d7768"; g.lineWidth = 2; g.stroke();
        }
        g.fillStyle = "#3a3832"; g.font = "bold 20px monospace"; g.textAlign = "center";
        g.fillText("ТАБЛЕТКИ №4 • ПРОФИЛАКТИКА", 256, 46);
      }
      return c;
    }


    function cropSourceToCanvas(sourceImg, cropPct) {
      const sw = sourceImg.naturalWidth || sourceImg.width;
      const sh = sourceImg.naturalHeight || sourceImg.height;
      const [x1p, y1p, x2p, y2p] = cropPct || [0, 0, 100, 100];
      const sx = Math.max(0, Math.min(sw - 2, Math.round((x1p / 100) * sw)));
      const sy = Math.max(0, Math.min(sh - 2, Math.round((y1p / 100) * sh)));
      const ex = Math.max(sx + 2, Math.min(sw, Math.round((x2p / 100) * sw)));
      const ey = Math.max(sy + 2, Math.min(sh, Math.round((y2p / 100) * sh)));
      const cw = ex - sx, ch = ey - sy;
      const maxDim = 1400;
      const scaleDown = Math.min(1, maxDim / Math.max(cw, ch));
      const dw = Math.max(2, Math.round(cw * scaleDown));
      const dh = Math.max(2, Math.round(ch * scaleDown));
      const c = makeCanvas(dw, dh);
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(sourceImg, sx, sy, cw, ch, 0, 0, dw, dh);
      return c;
    }

    function processSpriteWhiteKeyBFS(canvas, tolerance) {
      const w = canvas.width, h = canvas.height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      let imgData; try { imgData = ctx.getImageData(0, 0, w, h); } catch (e) { return canvas; }
      const data = imgData.data;

      const corners = [0, (w - 1) * 4, ((h - 1) * w) * 4, ((h - 1) * w + (w - 1)) * 4];
      let transparentCorners = 0, whiteOpaqueCorners = 0;
      for (const idx of corners) {
        const r = data[idx], g = data[idx + 1], b = data[idx + 2], a = data[idx + 3];
        if (a < 10) transparentCorners++;
        if (a >= 240 && Math.min(r, g, b) >= 225) whiteOpaqueCorners++;
      }
      if (transparentCorners >= 2 || whiteOpaqueCorners < 2) return canvas;

      const minThresh = Math.max(170, 255 - tolerance);
      const maxChroma = tolerance * 1.15;
      const visited = new Uint8Array(w * h);
      const removed = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0, tail = 0;

      const isOuterWhite = (p) => {
        const i = p * 4;
        if (data[i + 3] < 20) return true;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const mn = Math.min(r, g, b), mx = Math.max(r, g, b);
        return mn >= minThresh && (mx - mn) <= maxChroma;
      };
      const enqueue = (p) => {
        if (visited[p] || !isOuterWhite(p)) return;
        visited[p] = 1; queue[tail++] = p;
      };
      for (let x = 0; x < w; x++) { enqueue(x); enqueue((h - 1) * w + x); }
      for (let y = 1; y < h - 1; y++) { enqueue(y * w); enqueue(y * w + (w - 1)); }

      while (head < tail) {
        const p = queue[head++];
        removed[p] = 1;
        data[p * 4 + 3] = 0;
        const x = p % w, y = (p - x) / w;
        if (x > 0) enqueue(p - 1);
        if (x < w - 1) enqueue(p + 1);
        if (y > 0) enqueue(p - w);
        if (y < h - 1) enqueue(p + w);
      }

      const softThresh = minThresh - 28;
      for (let y = 1; y < h - 1; y++) {
        const rowOff = y * w;
        for (let x = 1; x < w - 1; x++) {
          const p = rowOff + x;
          if (removed[p]) continue;
          if (removed[p - 1] || removed[p + 1] || removed[p - w] || removed[p + w]) {
            const i = p * 4;
            const r = data[i], g = data[i + 1], b = data[i + 2];
            const mn = Math.min(r, g, b), mx = Math.max(r, g, b);
            if (mn >= softThresh && (mx - mn) <= maxChroma + 22) {
              const t = Math.min(1, Math.max(0, (mn - softThresh) / (255 - softThresh)));
              data[i + 3] = Math.round(data[i + 3] * (1 - t * 0.72));
              data[i] = Math.round(r * (1 - t * 0.2));
              data[i + 1] = Math.round(g * (1 - t * 0.2));
              data[i + 2] = Math.round(b * (1 - t * 0.2));
            }
          }
        }
      }
      ctx.putImageData(imgData, 0, 0);
      return canvas;
    }



  /* ==================== ASSET STATE (ONE-TIME BFS & MASK CACHE) ==================== */
  const assetState = {
    raw: {
      closed: null, handSheet: null,
      trim1: null, trim2: null, trim3: null,
      medkitClosed: null, medkitOpen: null,
      notebookCover: null, notebookSpread: null,
      diceBoxClosed: null, diceBoxOpen: null, adminPillsTex: null
    },
    closedUrl: "", closedAspect: 640 / 720,
    handOpenUrl: "", handOpenAspect: 380 / 420,
    handGrabUrl: "", handGrabAspect: 380 / 420,
    trim1Source: null, trim2Source: null, trim3Source: null,
    containerUrls: {
      medkitClosed: "", medkitOpen: "",
      notebookCover: "", notebookSpread: "",
      diceBoxClosed: "", diceBoxOpen: ""
    },
    pockets: {}
  };

  POCKET_ORDER.forEach((pid) => {
    assetState.pockets[pid] = {
      raw: { openFlap: null, turnedClosed: null, insideBg: null },
      openFlapUrl: "", openFlapAspect: 640 / 720,
      turnedClosedUrl: "", turnedClosedAspect: 640 / 720,
      insideBgUrl: "", insideBgSource: null,
      generatedMaskCanvas: null,
      extractedContoursCache: []
    };
  });

  const MAX_BFS_SIDE = 1200;

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function downscaleToCanvas(src, maxSide = MAX_BFS_SIDE) {
    const sw = src.naturalWidth || src.width || 1;
    const sh = src.naturalHeight || src.height || 1;
    const scale = Math.min(1, maxSide / Math.max(sw, sh));
    const dw = Math.max(1, Math.round(sw * scale));
    const dh = Math.max(1, Math.round(sh * scale));
    const c = makeCanvas(dw, dh);
    c.getContext("2d").drawImage(src, 0, 0, sw, sh, 0, 0, dw, dh);
    return { canvas: c, aspect: sw / sh };
  }

  function revokeBlobUrl(url) {
    if (url && typeof url === "string" && url.startsWith("blob:")) {
      try { URL.revokeObjectURL(url); } catch (_) {}
    }
  }

  function canvasToBlobUrl(canvas, prevUrl, fallbackSrc) {
    return new Promise((resolve) => {
      try {
        if (typeof canvas.toBlob === "function") {
          canvas.toBlob((blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              if (prevUrl && prevUrl !== url) revokeBlobUrl(prevUrl);
              resolve(url);
            } else {
              resolve(fallbackSrc || "");
            }
          }, "image/png");
          return;
        }
      } catch (_) {}
      try {
        resolve(canvas.toDataURL("image/png"));
      } catch (_) {
        resolve(fallbackSrc || "");
      }
    });
  }

  function safeCanvasToDataUrl(canvas, fallbackSrc) {
    try {
      return canvas.toDataURL("image/png");
    } catch (e) {
      return fallbackSrc || "";
    }
  }

  function applyNormalizedImgDimensions(imgEl, baseH, aspect) {
    if (!imgEl) return;
    const w = Math.max(10, Math.round(baseH * (aspect || 1)));
    imgEl.style.height = `${baseH}px`;
    imgEl.style.width = `${w}px`;
  }

  function showToast(msg, ms = 2400) {
    if (!dom || !dom.stageToast || !msg) return;
    dom.stageToast.textContent = msg;
    dom.stageToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (dom && dom.stageToast) dom.stageToast.classList.remove("show");
    }, ms);
  }

  async function rebuildClosedBagSprite() {
    const src = assetState.raw.closed;
    if (!src) return;
    const { canvas: c, aspect } = downscaleToCanvas(src, MAX_BFS_SIDE);
    processSpriteWhiteKeyBFS(c, cfg.assets.whiteTolerance);
    assetState.closedAspect = aspect;
    assetState.closedUrl = await canvasToBlobUrl(c, assetState.closedUrl, src.src || "");
    if (dom && dom.bagClosedImg) {
      dom.bagClosedImg.src = assetState.closedUrl;
      applyNormalizedImgDimensions(dom.bagClosedImg, BAG_BASE_H, assetState.closedAspect);
    }
  }

  async function rebuildPocketOpenFlap(pid) {
    const ps = assetState.pockets[pid];
    const src = ps.raw.openFlap || buildPlaceholderBag(pid);
    const { canvas: c, aspect } = downscaleToCanvas(src, MAX_BFS_SIDE);
    processSpriteWhiteKeyBFS(c, cfg.assets.whiteTolerance);
    ps.openFlapAspect = aspect;
    ps.openFlapUrl = await canvasToBlobUrl(c, ps.openFlapUrl, src.src || "");
    if (pid === appState.activePocket && dom && dom.bagOpenFlapImg) {
      dom.bagOpenFlapImg.src = ps.openFlapUrl;
      applyNormalizedImgDimensions(dom.bagOpenFlapImg, BAG_BASE_H, ps.openFlapAspect);
    }
  }

  async function rebuildPocketTurnedClosed(pid) {
    const ps = assetState.pockets[pid];
    if (!ps.raw.turnedClosed) {
      revokeBlobUrl(ps.turnedClosedUrl);
      ps.turnedClosedUrl = "";
      ps.turnedClosedAspect = assetState.closedAspect;
      return;
    }
    const src = ps.raw.turnedClosed;
    const { canvas: c, aspect } = downscaleToCanvas(src, MAX_BFS_SIDE);
    processSpriteWhiteKeyBFS(c, cfg.assets.whiteTolerance);
    ps.turnedClosedAspect = aspect;
    ps.turnedClosedUrl = await canvasToBlobUrl(c, ps.turnedClosedUrl, src.src || "");
    if (dom && dom.bagTurnedImg && pid === "dice") {
      dom.bagTurnedImg.src = ps.turnedClosedUrl;
      applyNormalizedImgDimensions(dom.bagTurnedImg, BAG_BASE_H, ps.turnedClosedAspect);
    }
  }

  async function rebuildCroppedHandSprites() {
    const src = assetState.raw.handSheet || buildPlaceholderHandSheet();
    const rawOpen = cropSourceToCanvas(src, (cfg.assets.crops && cfg.assets.crops.handHover) || [0, 0, 50, 100]);
    const { canvas: openC, aspect: openAsp } = downscaleToCanvas(rawOpen, MAX_BFS_SIDE);
    processSpriteWhiteKeyBFS(openC, cfg.assets.whiteTolerance);
    assetState.handOpenAspect = openAsp;
    assetState.handOpenUrl = await canvasToBlobUrl(openC, assetState.handOpenUrl, src.src || "");

    const rawGrab = cropSourceToCanvas(src, (cfg.assets.crops && cfg.assets.crops.handGrab) || [50, 0, 100, 100]);
    const { canvas: grabC, aspect: grabAsp } = downscaleToCanvas(rawGrab, MAX_BFS_SIDE);
    processSpriteWhiteKeyBFS(grabC, cfg.assets.whiteTolerance);
    assetState.handGrabAspect = grabAsp;
    assetState.handGrabUrl = await canvasToBlobUrl(grabC, assetState.handGrabUrl, src.src || "");
  }

  async function rebuildContainerAssetUrl(key) {
    const src = assetState.raw[key] || buildPlaceholderContainer(key);
    const { canvas: c } = downscaleToCanvas(src, MAX_BFS_SIDE);
    processSpriteWhiteKeyBFS(c, cfg.assets.whiteTolerance);
    assetState.containerUrls[key] = await canvasToBlobUrl(c, assetState.containerUrls[key], src.src || "");
  }

  function applyContainerDomAssets() {
    if (!dom) return;
    const cm = CONTAINER_META[appState.activeContainer];
    dom.containerClosedImg.src = assetState.containerUrls[cm.closedSlot] || "";
    dom.containerOpenImg.src = assetState.containerUrls[cm.openSlot] || "";
  }

  function buildMaskFromPolygonsOnce(pid) {
    const ps = assetState.pockets[pid];
    const pCfg = cfg.pockets[pid];
    const polys = (pCfg.maskPolygons || []).filter((p) => p.length >= 3);
    const strokes = pCfg.maskStrokes || [];

    if (polys.length === 0 && strokes.length === 0) {
      ps.generatedMaskCanvas = null;
      ps.extractedContoursCache = [];
      return;
    }

    const w = 1280, h = 720;
    const outC = makeCanvas(w, h);
    const octx = outC.getContext("2d");

    const src = ps.insideBgSource;
    const sw = src.naturalWidth || src.width;
    const sh = src.naturalHeight || src.height;
    const srcAsp = sw / sh, dstAsp = w / h;
    let sx = 0, sy = 0, cw = sw, ch = sh;
    if (srcAsp > dstAsp) { cw = sh * dstAsp; sx = (sw - cw) * 0.5; }
    else { ch = sw / dstAsp; sy = (sh - ch) * 0.5; }
    octx.drawImage(src, sx, sy, cw, ch, 0, 0, w, h);

    const cutC = makeCanvas(w, h);
    const cctx = cutC.getContext("2d");
    cctx.filter = "blur(1.5px)";
    cctx.fillStyle = "#ffffff";
    cctx.strokeStyle = "#ffffff";
    cctx.lineCap = "round";
    cctx.lineJoin = "round";

    polys.forEach((poly) => {
      cctx.beginPath();
      cctx.moveTo(poly[0].x, poly[0].y);
      for (let i = 1; i < poly.length; i++) cctx.lineTo(poly[i].x, poly[i].y);
      cctx.closePath();
      cctx.fill();
    });

    strokes.forEach((st) => {
      if (!st.points || !st.points.length) return;
      cctx.lineWidth = st.radius * 2;
      cctx.beginPath();
      cctx.moveTo(st.points[0].x, st.points[0].y);
      if (st.points.length === 1) cctx.lineTo(st.points[0].x + 0.1, st.points[0].y + 0.1);
      else for (let i = 1; i < st.points.length; i++) cctx.lineTo(st.points[i].x, st.points[i].y);
      cctx.stroke();
    });

    octx.globalCompositeOperation = "destination-out";
    octx.drawImage(cutC, 0, 0);
    octx.globalCompositeOperation = "source-over";

    ps.generatedMaskCanvas = outC;
    ps.extractedContoursCache = polys.map((poly) =>
      poly.map((pt) => ({ x: Math.round(pt.x), y: Math.round(pt.y) }))
    );
    if (pid === appState.activePocket) applyActivePocketDomAssets();
  }

  function applyActivePocketDomAssets() {
    if (!dom) return;
    const pid = appState.activePocket;
    const ps = assetState.pockets[pid];
    dom.bagOpenFlapImg.src = ps.openFlapUrl;
    applyNormalizedImgDimensions(dom.bagOpenFlapImg, BAG_BASE_H, ps.openFlapAspect);
    dom.topdownBgImg.src = ps.insideBgUrl;

    const mctx = dom.topdownMaskCanvas.getContext("2d");
    mctx.clearRect(0, 0, 1280, 720);
    if (ps.generatedMaskCanvas && cfg.assets.showTopDownMask) {
      mctx.drawImage(ps.generatedMaskCanvas, 0, 0);
      dom.topdownMaskCanvas.style.display = "block";
      dom.topdownMaskCanvas.style.opacity = String(cfg.assets.maskOpacity / 100);
    } else {
      dom.topdownMaskCanvas.style.display = "none";
    }
  }

  function initPlaceholderAssets() {
    assetState.trim1Source = buildPlaceholderTrim1();
    assetState.trim2Source = buildPlaceholderTrim2();
    ["medkitClosed", "medkitOpen", "notebookCover", "notebookSpread", "diceBoxClosed", "diceBoxOpen"].forEach((k) => { rebuildContainerAssetUrl(k); });

    POCKET_ORDER.forEach((pid) => {
      const ps = assetState.pockets[pid];
      const bgC = buildPlaceholderTopDown(pid);
      ps.insideBgSource = bgC;
      ps.insideBgUrl = safeCanvasToDataUrl(bgC, "");
      rebuildPocketOpenFlap(pid);
      buildMaskFromPolygonsOnce(pid);
    });
    applyActivePocketDomAssets();
    applyContainerDomAssets();
  }

  function loadImageUrl(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Failed to load " + url));
      img.src = encodeURI(url);
    });
  }

  function expandExtCandidates(url) {
    const m = String(url || "").match(/^(.*)\.([a-zA-Z0-9]+)$/);
    if (!m) return [url];
    const base = m[1];
    const isDiceBoxClosed = /dice_box_closed$/i.test(base);
    const order = isDiceBoxClosed
      ? ["png", "jpg", "jpeg", "webp"]
      : ["jpg", "jpeg", "png", "webp"];
    const seen = new Set();
    const out = [];
    for (const ext of order) {
      if (seen.has(ext)) continue;
      seen.add(ext);
      out.push(base + "." + ext);
    }
    return out;
  }

  async function loadFirstAvailableImage(candidates) {
    for (const url of candidates) {
      try {
        const img = await loadImageUrl(url);
        return img;
      } catch (e) {
        // try next
      }
    }
    return null;
  }

  function loadImageSmart(url) {
    return loadFirstAvailableImage(expandExtCandidates(url));
  }

  function preloadCore() {
    if (corePreloadPromise) return corePreloadPromise;
    if (window.AudioSystem && typeof window.AudioSystem.prewarmSfx === "function") {
      window.AudioSystem.prewarmSfx("достал рюкзак", BACKPACK_AUDIO_FOLDERS);
      window.AudioSystem.prewarmSfx("одел рюкзак", BACKPACK_AUDIO_FOLDERS);
      window.AudioSystem.prewarmSfx("поворот рюкзака", BACKPACK_AUDIO_FOLDERS);
      window.AudioSystem.prewarmSfx(["растегнул карман", "расстегнул карман"], BACKPACK_AUDIO_FOLDERS);
    }
    corePreloadPromise = Promise.all([
      loadImageSmart(ASSET_PATHS.closed).then(async (img) => {
        if (!img) return;
        assetState.raw.closed = img;
        await rebuildClosedBagSprite();
      }).catch(() => {}),
      loadImageSmart(ASSET_PATHS.handSheet).then(async (img) => {
        if (!img) return;
        assetState.raw.handSheet = img;
        await rebuildCroppedHandSprites();
      }).catch(() => {})
    ]).then(() => true);
    return corePreloadPromise;
  }

  function loadAllAssetsOnce() {
    if (assetsStarted) return;
    assetsStarted = true;

    preloadCore();

    const loadGlobal = (key, url) => {
      loadImageSmart(url).then(async (img) => {
        if (!img) return;
        assetState.raw[key] = img;
        if (key === "trim1") {
          assetState.trim1Source = img;
          updateThreeSlotTexture("trimSheet1", img);
        } else if (key === "trim2") {
          assetState.trim2Source = img;
          updateThreeSlotTexture("trimSheet2", img);
        } else if (key === "trim3") {
          assetState.trim3Source = img;
          updateThreeSlotTexture("trimSheet3", img);
        } else if (["medkitClosed", "medkitOpen", "diceBoxClosed"].includes(key)) {
          await rebuildContainerAssetUrl(key);
          applyContainerDomAssets();
          updateThreeSlotTexture(key, img);
        }
      }).catch(() => { /* keep fallback placeholder */ });
    };

    loadGlobal("trim1", ASSET_PATHS.trim1);
    loadGlobal("trim2", ASSET_PATHS.trim2);
    loadGlobal("trim3", ASSET_PATHS.trim3);
    loadGlobal("medkitClosed", ASSET_PATHS.medkitClosed);
    loadGlobal("medkitOpen", ASSET_PATHS.medkitOpen);

    loadFirstAvailableImage(ASSET_PATHS.notebookCoverCandidates).then(async (img) => {
      if (!img) return;
      assetState.raw.notebookCover = img;
      await rebuildContainerAssetUrl("notebookCover");
      applyContainerDomAssets();
      updateThreeSlotTexture("notebookCover", img);
    });

    loadFirstAvailableImage(ASSET_PATHS.diceBoxClosedCandidates).then(async (img) => {
      if (!img) return;
      assetState.raw.diceBoxClosed = img;
      await rebuildContainerAssetUrl("diceBoxClosed");
      applyContainerDomAssets();
      updateThreeSlotTexture("diceBoxClosed", img);
    });

    POCKET_ORDER.forEach((pid) => {
      const paths = ASSET_PATHS.pockets[pid];
      if (!paths) return;
      if (paths.openFlap) {
        loadImageSmart(paths.openFlap).then((img) => {
          if (!img) return;
          assetState.pockets[pid].raw.openFlap = img;
          rebuildPocketOpenFlap(pid);
        }).catch(() => {});
      }
      if (paths.turnedClosed) {
        loadImageSmart(paths.turnedClosed).then((img) => {
          if (!img) return;
          assetState.pockets[pid].raw.turnedClosed = img;
          rebuildPocketTurnedClosed(pid);
        }).catch(() => {});
      }
      if (paths.insideBg) {
        loadImageSmart(paths.insideBg).then((img) => {
          if (!img) return;
          const ps = assetState.pockets[pid];
          ps.raw.insideBg = img;
          ps.insideBgSource = img;
          ps.insideBgUrl = img.src;
          buildMaskFromPolygonsOnce(pid);
          if (pid === appState.activePocket) applyActivePocketDomAssets();
          if (rapierReady && pocketWorlds[pid]) {
            rebuildPocketWalls(pid);
            pullBodiesInsidePocket(pid);
          }
        }).catch(() => {});
      }
    });
  }

  /* ==================== EASING & 2.5D POSE EVALUATION ==================== */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function easeOutQuad(t) { const x = clamp01(t); return 1 - (1 - x) * (1 - x); }
  function easeInQuad(t) { const x = clamp01(t); return x * x; }
  function easeOutCubic(t) { return 1 - Math.pow(1 - clamp01(t), 3); }
  function easeOutQuart(t) { return 1 - Math.pow(1 - clamp01(t), 4); }
  function easeInOutCubic(t) {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }
  function easeOutBack(t, s = 1.35) {
    const x = clamp01(t) - 1;
    return 1 + (s + 1) * x * x * x + s * x * x;
  }
  function lerpPose(a, b, t, extra = {}) {
    const s = lerp(a.scale ?? 1, b.scale ?? 1, t);
    return {
      x: lerp(a.x, b.x, t) + (extra.dx || 0),
      y: lerp(a.y, b.y, t) + (extra.dy || 0),
      z: lerp(a.z || 0, b.z || 0, t) + (extra.dz || 0),
      scale: s * (extra.scaleMul || 1),
      scaleX: lerp(a.scaleX ?? 1, b.scaleX ?? 1, t),
      scaleY: lerp(a.scaleY ?? 1, b.scaleY ?? 1, t),
      rotX: lerp(a.rotX || 0, b.rotX || 0, t) + (extra.dRotX || 0),
      rotY: lerp(a.rotY || 0, b.rotY || 0, t) + (extra.dRotY || 0),
      rotZ: lerp(a.rotZ || 0, b.rotZ || 0, t) + (extra.dRotZ || 0),
      pivotX: lerp(a.pivotX ?? 50, b.pivotX ?? 50, t),
      pivotY: lerp(a.pivotY ?? 50, b.pivotY ?? 50, t),
      flipX: t < 0.5 ? Boolean(a.flipX) : Boolean(b.flipX),
      opacity: lerp(a.opacity ?? 1, b.opacity ?? 1, t) * (extra.opMul ?? 1)
    };
  }

  function setClosedBagImageVariant(useTurned, pid = appState.activePocket, playTurnSfx = false) {
    if (!dom) return;
    const ps = assetState.pockets[pid];
    const hasTurned = Boolean(useTurned && ps && ps.turnedClosedUrl);
    const wasTurned = bagTurnedActive;
    bagTurnedActive = hasTurned;
    if (playTurnSfx && !wasTurned && hasTurned && pid === "dice") {
      const nowMs = performance.now();
      if (nowMs - lastTurnSoundAt > 260) {
        lastTurnSoundAt = nowMs;
        playBackpackSfx("поворот рюкзака", 0.85);
      }
    }
    if (hasTurned && dom.bagTurnedImg) {
      if (dom.bagTurnedImg.dataset.pid !== pid || dom.bagTurnedImg.src !== ps.turnedClosedUrl) {
        dom.bagTurnedImg.dataset.pid = pid;
        dom.bagTurnedImg.src = ps.turnedClosedUrl;
        applyNormalizedImgDimensions(dom.bagTurnedImg, BAG_BASE_H, ps.turnedClosedAspect);
      }
    }
    if (dom.bagClosedImg && assetState.closedUrl && dom.bagClosedImg.src !== assetState.closedUrl) {
      dom.bagClosedImg.src = assetState.closedUrl;
      applyNormalizedImgDimensions(dom.bagClosedImg, BAG_BASE_H, assetState.closedAspect);
    }
  }

  function applyBagPoseToDOM(pose, flapAlpha = 0) {
    if (!dom) return;
    dom.bagViewport.style.perspective = `${cfg.bag.perspective}px`;
    const isTurned = bagTurnedActive && flapAlpha < 0.99;
    const px = isTurned ? 50 : (pose.pivotX ?? 50);
    const py = isTurned ? 12 : (pose.pivotY ?? 50);
    const w = 498, h = 560;
    const basePx = pose.pivotX ?? 50, basePy = pose.pivotY ?? 50;
    const left = pose.x - (w * basePx) / 100;
    const top = pose.y - (h * basePy) / 100;
    const sx = (pose.scale ?? 1) * (pose.scaleX ?? 1) * (pose.flipX ? -1 : 1);
    const sy = (pose.scale ?? 1) * (pose.scaleY ?? 1);
    const turnRotY = isTurned ? -10 : 0;
    const turnRotZ = isTurned ? 2.5 : 0;

    dom.bagRig.style.transformOrigin = `${px}% ${py}%`;
    dom.bagRig.style.opacity = String(clamp01(pose.opacity ?? 1));
    dom.bagRig.style.transform =
      `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, ${(pose.z || 0).toFixed(1)}px) ` +
      `rotateX(${(pose.rotX || 0).toFixed(2)}deg) rotateY(${((pose.rotY || 0) + turnRotY).toFixed(2)}deg) rotateZ(${((pose.rotZ || 0) + turnRotZ).toFixed(2)}deg) ` +
      `scale3d(${sx.toFixed(4)}, ${sy.toFixed(4)}, 1)`;

    const fa = clamp01(flapAlpha);
    if (bagTurnedActive && dom.bagTurnedImg) {
      dom.bagClosedImg.style.opacity = "0";
      dom.bagTurnedImg.style.opacity = String(1 - fa);
    } else {
      dom.bagClosedImg.style.opacity = String(1 - fa);
      if (dom.bagTurnedImg) dom.bagTurnedImg.style.opacity = "0";
    }
    dom.bagOpenFlapImg.style.opacity = String(fa);

    const pCfg = cfg.pockets[appState.activePocket];
    const fc = pCfg.openFlapOffset || pCfg.flapCorrection || { dx: 0, dy: 0, scale: 1, rotZ: 0 };
    dom.bagClosedImg.style.transform = "translate(-50%, -50%)";
    if (dom.bagTurnedImg) dom.bagTurnedImg.style.transform = "translate(-50%, -50%)";
    dom.bagOpenFlapImg.style.transform =
      `translate(-50%, -50%) translate(${fc.dx}px, ${fc.dy}px) rotate(${fc.rotZ}deg) scale(${fc.scale})`;
  }

  function applyHandPoseToDOM(pose, useGrabSprite) {
    if (!dom) return;
    if (!pose || (pose.opacity ?? 0) <= 0.005) {
      dom.secondHandRig.style.opacity = "0";
      return;
    }
    const url = useGrabSprite ? assetState.handGrabUrl : assetState.handOpenUrl;
    const asp = useGrabSprite ? assetState.handGrabAspect : assetState.handOpenAspect;
    if (dom.secondHandImg.dataset.curUrl !== url) {
      dom.secondHandImg.dataset.curUrl = url;
      dom.secondHandImg.src = url;
      applyNormalizedImgDimensions(dom.secondHandImg, HAND_BASE_H, asp);
    }
    const px = pose.pivotX ?? 50, py = pose.pivotY ?? 50;
    const w = 380, h = 420;
    const left = pose.x - (w * px) / 100;
    const top = pose.y - (h * py) / 100;
    const sx = (pose.scale ?? 1) * (pose.scaleX ?? 1) * (pose.flipX ? -1 : 1);
    const sy = (pose.scale ?? 1) * (pose.scaleY ?? 1);
    dom.secondHandRig.style.transformOrigin = `${px}% ${py}%`;
    dom.secondHandRig.style.opacity = String(clamp01(pose.opacity ?? 1));
    dom.secondHandRig.style.transform =
      `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, ${(pose.z || 0).toFixed(1)}px) ` +
      `rotateX(${(pose.rotX || 0).toFixed(2)}deg) rotateY(${(pose.rotY || 0).toFixed(2)}deg) rotateZ(${(pose.rotZ || 0).toFixed(2)}deg) ` +
      `scale3d(${sx.toFixed(4)}, ${sy.toFixed(4)}, 1)`;
  }

  function setContainerLayerVisible(visible) {
    if (!dom) return;
    const show = Boolean(visible);
    dom.containerLayer.classList.toggle("visible-layer", show);
    if (!show) dom.containerLayer.style.opacity = "0";
    if (dom.containerBackBtn) dom.containerBackBtn.classList.toggle("visible", show && appState.phase === "container");
    if (dom.containerHint) dom.containerHint.classList.toggle("visible", show && appState.phase === "container");
    if (!show && dom.containerCloseLidBtn) dom.containerCloseLidBtn.classList.remove("visible");
  }

  function applyContainerLidVisual() {
    if (!dom) return;
    const cid = appState.activeContainer;
    const cCfg = cfg.containers[cid];
    const axis = cCfg.lidAxis === "rotateX" ? "X" : (cCfg.hingeAxis || "Y");
    const hingeSide = cCfg.hingeSide || (axis === "X" ? "top" : "left");
    const openAngle = cCfg.openAngle !== undefined ? cCfg.openAngle : (axis === "X" ? -145 : -135);
    const angle = appState.containerOpen ? openAngle : 0;
    const originMap = { left: "0% 50%", right: "100% 50%", top: "50% 0%", bottom: "50% 100%" };
    dom.containerLidPivot.style.transformOrigin = originMap[hingeSide] || "50% 0%";
    dom.containerLidPivot.style.transform = axis === "X" ? `rotateX(${angle}deg)` : `rotateY(${angle}deg)`;
    dom.containerLidBack.classList.toggle("axis-x", axis === "X");
    dom.containerLidPivot.style.opacity = appState.containerOpen ? "0" : "1";
    dom.containerLidPivot.style.pointerEvents = appState.containerOpen ? "none" : "auto";
    dom.containerOpenBase.style.opacity = appState.containerOpen ? "1" : "0";
    dom.containerOpenBase.style.pointerEvents = appState.containerOpen ? "auto" : "none";
    dom.containerOpenBase.style.transform = appState.containerOpen ? "scale(1)" : "scale(0.96)";
    dom.containerCloseLidBtn.classList.toggle("visible", appState.phase === "container" && appState.containerOpen);
    const showMk3d = (cid === "medkit" && appState.containerOpen);
    dom.medkitCanvas.style.display = showMk3d ? "block" : "none";
    if (showMk3d && appState.phase === "container") {
      ensureMedkitRenderer();
      mkNeedsRender = true;
      startMedkit3DLoop();
    } else {
      stopMedkit3DLoop();
    }
  }

  function setPhase(nextPhase) {
    appState.phase = nextPhase;
    if (!dom) return;
    const isClosed = nextPhase === "closed";
    const isTop = nextPhase === "open_top";
    const isCont = nextPhase === "container";

    dom.rightMenuPanel.classList.toggle("hidden-panel", !isClosed);
    dom.hotspotsLayer.style.display = isClosed ? "block" : "none";
    dom.topdownHud.classList.toggle("visible", isTop);
    dom.topdownLayer.classList.toggle("interactive", isTop);
    dom.containerLayer.classList.toggle("interactive", isCont);
    if (dom.containerBackBtn) dom.containerBackBtn.classList.toggle("visible", isCont);
    if (dom.containerHint) dom.containerHint.classList.toggle("visible", isCont);
    if (dom.containerCloseLidBtn) dom.containerCloseLidBtn.classList.toggle("visible", isCont && appState.containerOpen);
    if (isCont) setContainerLayerVisible(true);
    else if (nextPhase !== "animating") setContainerLayerVisible(false);

    if (!isTop && !isCont) hideInspectCard();
    if (isTop) {
      startThreeLoop();
    } else {
      stopThreeLoop();
    }
    if (isCont && appState.activeContainer === "medkit" && appState.containerOpen) {
      startMedkit3DLoop();
    } else {
      stopMedkit3DLoop();
    }
  }

  function syncSecondHandVisual(nowMs = performance.now()) {
    if (appState.phase !== "closed") {
      applyHandPoseToDOM(null, false);
      return;
    }
    if (appState.handHoverAmount > 0.005) {
      const pid = appState.hoveredPocket || appState.activePocket;
      evaluateHandEnter(appState.handHoverAmount, pid, true, nowMs);
    } else {
      applyHandPoseToDOM(null, false);
    }
  }

  function renderCurrentVisualState(preserveHand = false) {
    if (!dom) return;
    dom.darkCutOverlay.style.opacity = "0";
    if (appState.phase === "hidden") {
      setClosedBagImageVariant(false, appState.activePocket);
      applyBagPoseToDOM(cfg.bag.poses.hidden, 0);
      dom.topdownLayer.style.opacity = "0";
      setContainerLayerVisible(false);
      applyHandPoseToDOM(null, false);
    } else if (appState.phase === "closed") {
      setClosedBagImageVariant(false, appState.activePocket);
      applyBagPoseToDOM(cfg.bag.poses.closed, 0);
      dom.topdownLayer.style.opacity = "0";
      setContainerLayerVisible(false);
      if (!preserveHand) syncSecondHandVisual();
    } else if (appState.phase === "flap_open") {
      const pid = appState.activePocket;
      setClosedBagImageVariant(true, pid);
      applyBagPoseToDOM(cfg.bag.poses.closed, 1);
      dom.topdownLayer.style.opacity = "0";
      setContainerLayerVisible(false);
      applyHandPoseToDOM(null, false);
    } else if (appState.phase === "open_top") {
      dom.bagRig.style.opacity = "0";
      dom.topdownLayer.style.opacity = "1";
      dom.topdownLayer.style.transform = "scale(1)";
      setContainerLayerVisible(false);
      applyHandPoseToDOM(null, false);
      renderAll3DOnce();
    } else if (appState.phase === "container") {
      dom.bagRig.style.opacity = "0";
      dom.topdownLayer.style.opacity = "0";
      setContainerLayerVisible(true);
      dom.containerLayer.style.opacity = "1";
      applyContainerDomAssets();
      applyContainerLidVisual();
      applyHandPoseToDOM(null, false);
    }
  }

  /* ==================== ANIMATION EVALUATORS ==================== */
  function evaluateRaise(t) {
      t = clamp01(t);
      const r = cfg.animations.raise;
      const from = cfg.bag.poses.hidden;
      const to = cfg.bag.poses.closed;
      const arcSin = Math.sin(t * Math.PI);
      let pose;

      if (r.preset === "swing_from_shoulder") {
        const e = easeOutBack(t, 0.55);
        pose = lerpPose(from, to, e);
      } else if (r.preset === "heavy_heft") {
        const e = easeOutBack(t, r.overshoot);
        pose = lerpPose(from, to, clamp01(t * 1.15), {
          dx: r.arcX * arcSin,
          dy: (lerp(from.y, to.y, e) - lerp(from.y, to.y, clamp01(t * 1.15))) + r.arcY * arcSin,
          dRotX: arcSin * 13
        });
      } else if (r.preset === "depth_tilt_up") {
        const e = easeInOutCubic(t);
        pose = lerpPose(from, to, e, {
          dx: r.arcX * arcSin * 0.4,
          dy: r.arcY * arcSin * 0.4,
          dz: lerp(-240, 0, e),
          dRotX: lerp(34, 0, e),
          scaleMul: lerp(0.78, 1, e)
        });
      } else if (r.preset === "drop_from_top") {
        const e = easeOutBack(t, r.overshoot * 0.85);
        const topStart = { ...to, y: to.y - 340, opacity: 0 };
        pose = lerpPose(topStart, to, t, {
          dx: r.arcX * arcSin * 0.5,
          dy: lerp(topStart.y, to.y, e) - lerp(topStart.y, to.y, t),
          dRotZ: Math.sin(t * Math.PI * 2) * (1 - t) * 9
        });
      } else {
        // snappy_direct
        const e = easeOutQuart(t);
        pose = lerpPose(from, to, e, { dx: r.arcX * arcSin * 0.25, dy: r.arcY * arcSin * 0.25 });
      }

      pose.opacity = clamp01(lerp(from.opacity, to.opacity, Math.min(1, t * 2.4)));
      dom.topdownLayer.style.opacity = "0";
      setContainerLayerVisible(false);
      dom.darkCutOverlay.style.opacity = "0";
      stopThreeLoop();
      setClosedBagImageVariant(false);
      applyBagPoseToDOM(pose, 0);
      applyHandPoseToDOM({ ...cfg.pockets[appState.activePocket].handPoses.entry, opacity: 0 }, false, 0);
    }

    // 2. Second Hand Enter (5 presets)
    function evaluateHandEnter(t, pid = appState.activePocket, hoverOnly = false, nowMs = performance.now()) {
      t = clamp01(t);
      const hp = cfg.pockets[pid].handPoses;
      const ha = cfg.animations.handAnim;
      const A = hp.entry, B = hp.hover;
      const arc = ha.arcLift;
      let p;

      if (ha.preset === "high_arc") {
        const e = easeOutCubic(t);
        p = lerpPose(A, B, e, { dy: Math.sin(t * Math.PI) * arc, dRotZ: Math.sin(t * Math.PI) * -16 });
        p.opacity = clamp01(t * 3.0) * B.opacity;
      } else if (ha.preset === "vertical_rise") {
        const e = easeOutQuart(t);
        p = lerpPose({ ...B, y: B.y + 310, rotX: B.rotX + 22, opacity: 0 }, B, e);
        p.opacity = clamp01(t * 2.6) * B.opacity;
      } else if (ha.preset === "side_glide") {
        const e = easeOutCubic(t);
        p = lerpPose({ ...B, x: 1460, rotZ: B.rotZ + 14, opacity: 0 }, B, e);
        p.opacity = clamp01(t * 2.8) * B.opacity;
      } else if (ha.preset === "fast_aim") {
        const e = t < 0.65 ? easeOutQuart(t / 0.65) * 0.86 : 0.86 + easeInOutCubic((t - 0.65) / 0.35) * 0.14;
        p = lerpPose(A, B, e, { dy: Math.sin(t * Math.PI) * arc * 0.4 });
        p.opacity = clamp01(t * 4.0) * B.opacity;
      } else {
        // depth_reach
        const e = easeOutCubic(t);
        p = lerpPose({ ...A, z: 220, scale: B.scale * 1.42, y: B.y + 170, opacity: 0 }, B, e);
        p.opacity = clamp01(t * 2.8) * B.opacity;
      }

      if (hoverOnly && t >= 0.99 && ha.handBreathAmp > 0) {
        p.y += Math.sin(nowMs * 0.0026) * ha.handBreathAmp;
      }

      setClosedBagImageVariant(t > 0.35, pid, true);
      if (!hoverOnly) {
        dom.topdownLayer.style.opacity = "0";
        setContainerLayerVisible(false);
        dom.darkCutOverlay.style.opacity = "0";
        stopThreeLoop();
        applyBagPoseToDOM(cfg.bag.poses.closed, 0);
      }
      applyHandPoseToDOM(p, false, 0);
    }

    // 3. Flap Open / Step 1->2 (5 presets)
    function evaluateHandFullAction(t, pid = appState.activePocket, withFlap = false) {
      t = clamp01(t);
      const hp = cfg.pockets[pid].handPoses;
      const ha = cfg.animations.handAnim;
      const fl = cfg.animations.flapOpen;

      const t1 = Math.max(10, ha.toGrabMs);
      const t2 = Math.max(0, ha.grabHoldMs);
      const t3 = Math.max(10, withFlap ? Math.max(ha.pullMs, fl.durationMs) : ha.pullMs);
      const t4 = Math.max(10, ha.exitMs);
      const total = t1 + t2 + t3 + t4;
      const ms = t * total;

      let flapAlpha = 0;
      let bagExtra = { dx: 0, dy: 0, dz: 0, dRotX: 0, dRotZ: 0 };
      let handP = hp.hover;
      let useGrab = false;

      const cfFrac = Math.min(0.85, fl.crossfadeMs / Math.max(100, t3));
      const calcFlapFade = (u) => cfFrac < 0.02 ? (u >= fl.switchAt ? 1 : 0) : easeInOutCubic((u - fl.switchAt + cfFrac * 0.5) / Math.max(0.02, cfFrac));

      if (ms < t1) {
        const u = ms / t1;
        const targetGrab = fl.preset === "flip_up_sweep" ? { ...hp.grab, y: hp.grab.y + 34 } : hp.grab;
        handP = lerpPose(hp.hover, targetGrab, easeOutQuad(u), { dy: Math.sin(u * Math.PI) * ha.arcLift * 0.25 });
        useGrab = u > 0.52;
        if (fl.preset === "press_and_slide") bagExtra.dz = -u * 38;
      } else if (ms < t1 + t2) {
        const u = t2 > 0 ? (ms - t1) / t2 : 1;
        handP = { ...hp.grab };
        useGrab = true;
        if (fl.preset === "press_and_slide") bagExtra.dz = -38;
        if (fl.preset === "instant_rip") {
          handP.x += Math.sin(u * 36) * 3;
        }
      } else if (ms < t1 + t2 + t3) {
        const u = (ms - t1 - t2) / t3;
        useGrab = true;
        if (fl.preset === "unbuckle_tug") {
          handP = lerpPose(hp.grab, hp.pull, easeOutCubic(u));
          const s = Math.sin(u * Math.PI);
          bagExtra.dx = fl.recoilX * s; bagExtra.dy = fl.recoilY * s;
          bagExtra.dRotX = fl.recoilRotX * s; bagExtra.dRotZ = fl.recoilRotZ * s;
          if (withFlap) flapAlpha = calcFlapFade(u);
        } else if (fl.preset === "flip_up_sweep") {
          const fromG = { ...hp.grab, y: hp.grab.y + 34 };
          const toP = { ...hp.pull, y: hp.pull.y - 52, rotZ: hp.pull.rotZ + 20 };
          handP = lerpPose(fromG, toP, easeOutCubic(u));
          useGrab = u < 0.72;
          const s = Math.sin(u * Math.PI);
          bagExtra.dy = -Math.abs(fl.recoilY) * s;
          bagExtra.dRotX = -(Math.abs(fl.recoilRotX) + 4) * s;
          if (withFlap) flapAlpha = calcFlapFade(u);
        } else if (fl.preset === "double_yank") {
          if (u < 0.44) {
            const k = Math.sin((u / 0.44) * Math.PI);
            handP = lerpPose(hp.grab, hp.pull, k * 0.48);
            bagExtra.dy = fl.recoilY * 0.65 * k;
            bagExtra.dRotZ = fl.recoilRotZ * 1.1 * k;
          } else {
            const k = easeOutBack((u - 0.44) / 0.56, 0.9);
            handP = lerpPose(hp.grab, hp.pull, Math.min(1.08, k));
            const s = Math.sin(((u - 0.44) / 0.56) * Math.PI);
            bagExtra.dx = fl.recoilX * s; bagExtra.dy = fl.recoilY * 1.25 * s;
            bagExtra.dRotX = fl.recoilRotX * s;
            if (withFlap) flapAlpha = calcFlapFade((u - 0.44) / 0.56);
          }
        } else if (fl.preset === "press_and_slide") {
          const k = easeOutCubic(u);
          handP = lerpPose(hp.grab, { ...hp.pull, x: hp.pull.x + 58 }, k);
          bagExtra.dz = lerp(-38, 0, k);
          bagExtra.dx = fl.recoilX * Math.sin(u * Math.PI);
          if (withFlap) flapAlpha = calcFlapFade(u);
        } else {
          // instant_rip
          const k = easeOutQuart(u);
          handP = lerpPose(hp.grab, hp.pull, k);
          const shake = (1 - k) * Math.sin(u * 55) * 6;
          handP.x += shake;
          bagExtra.dx = -shake * 0.45 + fl.recoilX * (1 - k);
          bagExtra.dy = fl.recoilY * (1 - k);
          if (withFlap) flapAlpha = u >= Math.min(fl.switchAt, 0.25) ? 1 : 0;
        }
      } else {
        const u = (ms - t1 - t2 - t3) / t4;
        if (withFlap) flapAlpha = 1;
        handP = lerpPose(hp.pull, { ...hp.entry, opacity: 0 }, easeInQuad(u));
        useGrab = false;
      }

      dom.topdownLayer.style.opacity = "0";
      setContainerLayerVisible(false);
      dom.darkCutOverlay.style.opacity = "0";
      stopThreeLoop();
      setClosedBagImageVariant(true, pid);
      const base = cfg.bag.poses.closed;
      applyBagPoseToDOM({
        ...base,
        x: base.x + bagExtra.dx,
        y: base.y + bagExtra.dy,
        z: base.z + bagExtra.dz,
        rotX: base.rotX + bagExtra.dRotX,
        rotZ: base.rotZ + bagExtra.dRotZ
      }, withFlap ? flapAlpha : 0);
      applyHandPoseToDOM(handP, useGrab, 0);
    }

    // 4. Dive to 3D Pocket Step 2->3 (5 presets, strictly bag.poses.closed -> pockets[pid].diveEnd)
    function evaluateDiveToTop(t, pid = appState.activePocket) {
      t = clamp01(t);
      const d = cfg.animations.diveToTop;
      const A = cfg.bag.poses.closed;
      const B = cfg.pockets[pid].diveEnd;
      const cfs = Math.min(d.crossfadeStart, d.crossfadeEnd - 0.05);
      const cfe = Math.max(d.crossfadeEnd, cfs + 0.05);
      let bagP, crossT = clamp01((t - cfs) / (cfe - cfs)), darkOp = 0;

      if (d.preset === "lower_tilt_direct") {
        bagP = lerpPose(A, B, easeInOutCubic(t));
      } else if (d.preset === "two_stage_aim_zoom") {
        if (t < 0.45) {
          const k = easeOutCubic(t / 0.45);
          bagP = {
            ...A,
            x: lerp(A.x, B.x, k), y: lerp(A.y, B.y, k),
            rotX: lerp(A.rotX, B.rotX, k), rotY: lerp(A.rotY, B.rotY, k), rotZ: lerp(A.rotZ, B.rotZ, k),
            pivotX: lerp(A.pivotX, B.pivotX, k), pivotY: lerp(A.pivotY, B.pivotY, k)
          };
        } else {
          const k = easeInQuad((t - 0.45) / 0.55);
          bagP = {
            ...B,
            scale: lerp(A.scale, B.scale, k),
            scaleX: lerp(A.scaleX, B.scaleX, k),
            scaleY: lerp(A.scaleY, B.scaleY, k),
            z: lerp(A.z, B.z, k)
          };
        }
      } else if (d.preset === "arc_turn_reveal") {
        const e = easeInOutCubic(t);
        const arc = Math.sin(t * Math.PI);
        bagP = lerpPose(A, B, e, { dy: -arc * 36, dRotY: arc * 16, dRotZ: -arc * 9 });
      } else if (d.preset === "fast_dive_dark_cut") {
        const e = easeOutQuart(Math.min(1, t * 1.25));
        bagP = lerpPose(A, B, e);
        darkOp = 0;
      } else {
        // set_down_jolt
        const e = easeOutBack(Math.min(1, t * 1.05), 0.85);
        bagP = lerpPose(A, B, Math.min(1.06, e), { dy: Math.sin(t * Math.PI) * 44 });
      }

      const bagOp = 1 - easeInOutCubic(crossT);
      const topOp = easeInOutCubic(crossT);
      const topSc = d.preset === "set_down_jolt"
        ? lerp(d.topStartScale, 1, easeOutBack(crossT, 0.85))
        : lerp(d.topStartScale, 1, easeOutCubic(crossT));

      setContainerLayerVisible(false);
      dom.darkCutOverlay.style.opacity = String(darkOp);
      applyBagPoseToDOM({ ...bagP, opacity: bagP.opacity * bagOp }, 1);
      dom.topdownLayer.style.opacity = String(topOp);
      dom.topdownLayer.style.transform = `scale(${topSc.toFixed(4)})`;
      applyHandPoseToDOM({ ...cfg.pockets[pid].handPoses.entry, opacity: 0 }, false, 0);

      if (topOp > 0.01) startThreeLoop();
      else stopThreeLoop();
    }

    // 5. Close Back (5 presets; exact_reverse has ZERO pose jump at t > 0.85)
    function evaluateCloseBack(t, pid = appState.activePocket) {
      t = clamp01(t);
      const cb = cfg.animations.closeBack;
      const A = cfg.pockets[pid].diveEnd;
      const B = cfg.bag.poses.closed;
      setContainerLayerVisible(false);
      dom.darkCutOverlay.style.opacity = "0";

      if (cb.preset === "exact_reverse") {
        evaluateDiveToTop(1 - t, pid);
        setClosedBagImageVariant(t < 0.85, pid);
        const flapFade = clamp01(1 - Math.max(0, (t - 0.82) / 0.18));
        dom.bagOpenFlapImg.style.opacity = String(flapFade);
        dom.bagClosedImg.style.opacity = String(1 - flapFade);
        return;
      }
      setClosedBagImageVariant(t < 0.72, pid);

      let bagP, topOp, flapOp;
      if (cb.preset === "quick_snap_back") {
        const e = easeOutQuart(t);
        bagP = lerpPose(A, B, e);
        topOp = clamp01(1 - t * 3.0);
        flapOp = t < 0.72 ? 1 : 0;
        if (t >= 0.72 && t < 0.92) bagP.y += Math.sin(((t - 0.72) / 0.20) * Math.PI) * 10;
      } else if (cb.preset === "lift_back_to_hand") {
        topOp = clamp01(1 - t * 2.8);
        const e = easeOutBack(t, 0.9);
        bagP = lerpPose({ ...B, y: B.y + 230, rotX: B.rotX + 16 }, B, Math.min(1.06, e));
        flapOp = 0;
      } else if (cb.preset === "turn_away_reset") {
        const e = easeInOutCubic(t);
        bagP = lerpPose(A, B, e, { dRotY: Math.sin(t * Math.PI) * -22 });
        topOp = clamp01(1 - t * 2.2);
        flapOp = clamp01(1 - t * 1.5);
      } else {
        // calm_crossfade
        bagP = { ...B };
        topOp = 1 - easeInOutCubic(t);
        flapOp = 0;
      }
      applyBagPoseToDOM(bagP, flapOp);
      dom.topdownLayer.style.opacity = String(topOp);
      dom.topdownLayer.style.transform = "scale(1)";
      if (topOp > 0.01) startThreeLoop();
      else stopThreeLoop();
    }

    // Container Extract (2 presets: fly_to_camera / pocket_drop_rise)
    function evaluateContainerExtract(t, cid = appState.activeContainer) {
      t = clamp01(t);
      if (!appState.containerOpen) {
        dom.containerOpenBase.style.opacity = "0";
        dom.containerOpenBase.style.pointerEvents = "none";
        dom.containerLidPivot.style.opacity = "1";
        dom.containerLidPivot.style.transform = "rotateX(0deg) rotateY(0deg)";
      }
      const cCfg = cfg.containers[cid];
      const cm = CONTAINER_META[cid];
      const list = pocketBodies[cm.pocketId] || [];
      const body = list.find((b) => b.type === cm.itemType);

      if (t > 0.01 && dom && dom.topdownMaskCanvas) {
        dom.topdownMaskCanvas.style.opacity = String((1 - clamp01(t * 4.5)) * (cfg.assets.maskOpacity / 100));
      }
      if (cCfg.extractPreset === "fly_to_camera") {
        if (body && camera && THREE) {
          const activeFly = t > 0.001 && t < 0.999;
          if (!activeFly && body.frozenForExtract) {
            unfreezeAllBodies();
          }
          if (activeFly) {
            if (!body.frozenForExtract) {
              body.frozenForExtract = true;
              if (rapierReady && body.rb) {
                const tp = body.rb.translation(), rp = body.rb.rotation();
                body.extractOrigPos = { x: tp.x, y: tp.y, z: tp.z };
                body.extractOrigRot = { x: rp.x, y: rp.y, z: rp.z, w: rp.w };
                body.rb.setBodyType(RAPIER.RigidBodyType.KinematicPositionBased, true);
              } else {
                body.extractOrigPos = { x: body.mesh.position.x, y: body.mesh.position.y, z: body.mesh.position.z };
                body.extractOrigRot = { x: body.mesh.quaternion.x, y: body.mesh.quaternion.y, z: body.mesh.quaternion.z, w: body.mesh.quaternion.w };
              }
            }
            const origP = body.extractOrigPos || { x: body.mesh.position.x, y: body.mesh.position.y, z: body.mesh.position.z };
            const origR = body.extractOrigRot || { x: body.mesh.quaternion.x, y: body.mesh.quaternion.y, z: body.mesh.quaternion.z, w: body.mesh.quaternion.w };
            const e = easeOutCubic(t);
            const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
            const flyDist = Math.max(6.2, getBodyScale(body) * 2.25);
            const tgt = camera.position.clone().addScaledVector(fwd, flyDist);
            const nx = lerp(origP.x, tgt.x, e), ny = lerp(origP.y, tgt.y, e), nz = lerp(origP.z, tgt.z, e);
            const qStart = new THREE.Quaternion(origR.x, origR.y, origR.z, origR.w);
            const qEnd = new THREE.Quaternion();
            qStart.slerp(qEnd, e);
            if (rapierReady && body.rb) {
              body.rb.setNextKinematicTranslation({ x: nx, y: ny, z: nz });
              body.rb.setNextKinematicRotation({ x: qStart.x, y: qStart.y, z: qStart.z, w: qStart.w });
            }
            body.mesh.position.set(nx, ny, nz);
            body.mesh.quaternion.copy(qStart);
          }
          if (renderer && scene) renderer.render(scene, camera);
        }
        const opCont = clamp01((t - 0.55) / 0.45);
        dom.topdownLayer.style.opacity = String(1 - opCont);
        setContainerLayerVisible(opCont > 0.005);
        dom.containerLayer.style.opacity = String(opCont);
        dom.containerStageBox.style.transform = `scale(${lerp(0.72, 1, easeOutCubic(opCont)).toFixed(4)})`;
      } else {
        // pocket_drop_rise
        const opCont = clamp01((t - 0.42) / 0.42);
        dom.topdownLayer.style.opacity = String(1 - opCont);
        setContainerLayerVisible(opCont > 0.005);
        dom.containerLayer.style.opacity = String(opCont);
        dom.containerStageBox.style.transform = `translateY(${lerp(260, 0, easeOutBack(opCont, 0.85)).toFixed(1)}px)`;
      }
      applyContainerDomAssets();
    }

    function evaluateFullCycle(t, pid = appState.activePocket) {
      t = clamp01(t);
      if (t < 0.25) evaluateRaise(t / 0.25);
      else if (t < 0.40) evaluateHandEnter((t - 0.25) / 0.15, pid);
      else if (t < 0.72) evaluateHandFullAction((t - 0.40) / 0.32, pid, true);
      else evaluateDiveToTop((t - 0.72) / 0.28, pid);
    }

    /* ==================== ANIMATION RUNNER ==================== */
    

  function stopIdleLoop() {
    if (idleRafId) {
      cancelAnimationFrame(idleRafId);
      idleRafId = null;
    }
  }

  function startIdleLoop() {
    if (idleRafId) return;
    function tick(now) {
      if (!isOpenFlag) {
        idleRafId = null;
        return;
      }
      if (appState.phase === "closed" && !activeAnimCancel) {
        const basePose = cfg.bag.poses.closed;
        const breathY = Math.sin(now * 0.002) * 3.5;
        applyBagPoseToDOM({ ...basePose, y: basePose.y + breathY }, 0);
        if (appState.hoveredPocket && appState.handHoverAmount >= 0.99) {
          evaluateHandEnter(1, appState.hoveredPocket, true, now);
        }
      }
      idleRafId = requestAnimationFrame(tick);
    }
    idleRafId = requestAnimationFrame(tick);
  }

  function clearHoverState() {
    appState.hoveredPocket = null;
    appState.handHoverAmount = 0;
    if (typeof syncHoverHighlights === "function") syncHoverHighlights();
    applyHandPoseToDOM(null, false);
  }

  function unfreezeAllBodies() {
    for (const pid of POCKET_ORDER) {
      const list = pocketBodies[pid];
      if (!list) continue;
      for (const b of list) {
        if (b.frozenForExtract) {
          b.frozenForExtract = false;
          if (rapierReady && RAPIER && b.rb) {
            try {
              b.rb.setBodyType(b.isPinned ? RAPIER.RigidBodyType.Fixed : RAPIER.RigidBodyType.Dynamic, true);
              if (b.extractOrigPos) b.rb.setTranslation(b.extractOrigPos, true);
              if (b.extractOrigRot) b.rb.setRotation(b.extractOrigRot, true);
              if (!b.isPinned) {
                b.rb.setLinvel({ x: 0, y: 0, z: 0 }, true);
                b.rb.setAngvel({ x: 0, y: 0, z: 0 }, true);
                b.rb.wakeUp();
              }
            } catch (_) {}
          } else if (b.mesh) {
            if (b.extractOrigPos) b.mesh.position.set(b.extractOrigPos.x, b.extractOrigPos.y, b.extractOrigPos.z);
            if (b.extractOrigRot) b.mesh.quaternion.set(b.extractOrigRot.x, b.extractOrigRot.y, b.extractOrigRot.z, b.extractOrigRot.w);
          }
          syncBodyMesh(b);
          pocketNeedsRender = true;
          b.extractOrigPos = null;
          b.extractOrigRot = null;
        }
      }
    }
  }

  function stopAllAnimationsAndLoops() {
    if (activeAnimCancel) {
      const fn = activeAnimCancel;
      activeAnimCancel = null;
      fn();
    }
    if (hoverRafId) {
      cancelAnimationFrame(hoverRafId);
      hoverRafId = null;
    }
    stopThreeLoop();
    stopMedkit3DLoop();
  }

  function runTween(rawDurationMs, onFrame) {
    if (activeAnimCancel) activeAnimCancel();
    const durationMs = Math.max(16, rawDurationMs / Math.max(0.1, appState.playbackSpeed));
    return new Promise((resolve) => {
      const start = performance.now();
      let cancelled = false;
      activeAnimCancel = () => { cancelled = true; resolve(false); };
      const step = (now) => {
        if (cancelled) return;
        const t = Math.min(1, (now - start) / durationMs);
        onFrame(t);
        if (t < 1) requestAnimationFrame(step);
        else { activeAnimCancel = null; resolve(true); }
      };
      requestAnimationFrame(step);
    });
  }

  async function animateRaiseFromHidden() {
    stopAllAnimationsAndLoops();
    unfreezeAllBodies();
    clearHoverState();
    SoundFX.unlock();
    playBackpackSfx("достал рюкзак", 0.88, () => SoundFX.playCanvasRustle(0.55, false));
    setPhase("animating");
    const ok = await runTween(cfg.animations.raise.raiseMs, (t) => evaluateRaise(t));
    if (ok && isOpenFlag) { setPhase("closed"); renderCurrentVisualState(); }
    return ok;
  }

  async function animateLowerToHidden() {
    stopAllAnimationsAndLoops();
    unfreezeAllBodies();
    clearHoverState();
    SoundFX.unlock();
    playBackpackSfx("одел рюкзак", 0.88, () => SoundFX.playCanvasRustle(0.45, false));
    setPhase("animating");
    const ok = await runTween(cfg.animations.raise.lowerMs, (t) => evaluateRaise(1 - t));
    if (ok) { setPhase("hidden"); renderCurrentVisualState(); }
    return ok;
  }

  async function animateStep1To2(pid = appState.activePocket) {
    stopAllAnimationsAndLoops();
    unfreezeAllBodies();
    clearHoverState();
    SoundFX.unlock();
    playBackpackSfx(["растегнул карман", "расстегнул карман"], 0.9, () => SoundFX.playCanvasRustle(0.85, true));
    setPhase("animating");
    const ha = cfg.animations.handAnim;
    const fl = cfg.animations.flapOpen;
    const totalMs = ha.toGrabMs + ha.grabHoldMs + Math.max(ha.pullMs, fl.durationMs) + ha.exitMs;
    const ok = await runTween(totalMs, (t) => evaluateHandFullAction(t, pid, true));
    if (ok) { setPhase("flap_open"); renderCurrentVisualState(); }
    return ok;
  }

  async function animateStep2To3(pid = appState.activePocket) {
    stopAllAnimationsAndLoops();
    unfreezeAllBodies();
    clearHoverState();
    SoundFX.unlock();
    SoundFX.playCanvasRustle(0.7, false);
    setPhase("animating");
    // Ensure 3D engine is ready before showing the pocket interior
    if (!threeReady && threeInitPromise) {
      try { await Promise.race([threeInitPromise, delay(4000)]); } catch (e) {}
    }
    if (threeReady) {
      swapActivePocket3DScene(pid);
    }
    const ok = await runTween(cfg.animations.diveToTop.durationMs, (t) => evaluateDiveToTop(t, pid));
    if (ok) {
      dom.darkCutOverlay.style.opacity = "0";
      dom.bagRig.style.opacity = "0";
      dom.topdownLayer.style.opacity = "1";
      dom.topdownLayer.style.transform = "scale(1)";
      setPhase("open_top");
      const mult = cfg.animations.diveToTop.preset === "set_down_jolt" ? 1.5 : 1.0;
      applyJoltToItems(pocketBodies[pid], cfg.animations.diveToTop.joltImpulse * mult);
    }
    return ok;
  }

  async function animateCloseBackToClosed() {
    stopAllAnimationsAndLoops();
    unfreezeAllBodies();
    clearHoverState();
    SoundFX.unlock();
    if (appState.phase === "closed") { renderCurrentVisualState(); return true; }
    if (appState.phase === "container") {
      appState.containerOpen = false;
      applyContainerLidVisual();
      setContainerLayerVisible(false);
      dom.topdownLayer.style.opacity = "1";
      applyActivePocketDomAssets();
      setPhase("open_top");
      return true;
    }
    if (appState.phase === "flap_open") {
      SoundFX.playCanvasRustle(0.5, true);
      setPhase("animating");
      const ok = await runTween(Math.min(cfg.animations.closeBack.closeMs, 320), (t) => {
        const e = easeInOutCubic(t);
        setClosedBagImageVariant(t < 0.5, appState.activePocket);
        applyBagPoseToDOM(cfg.bag.poses.closed, 1 - e);
        dom.topdownLayer.style.opacity = "0";
        setContainerLayerVisible(false);
      });
      if (ok) {
        setClosedBagImageVariant(false, appState.activePocket);
        setPhase("closed");
        renderCurrentVisualState();
      }
      return ok;
    }
    SoundFX.playCanvasRustle(0.6, true);
    setPhase("animating");
    const ok = await runTween(cfg.animations.closeBack.closeMs, (t) => evaluateCloseBack(t, appState.activePocket));
    if (ok) {
      dom.topdownLayer.style.opacity = "0";
      setPhase("closed");
      renderCurrentVisualState();
    }
    return ok;
  }

  async function playContainerExtract(cid = appState.activeContainer) {
    stopAllAnimationsAndLoops();
    unfreezeAllBodies();
    clearHoverState();
    appState.activeContainer = cid;
    appState.containerOpen = false;
    hideInspectCard();
    const cm = CONTAINER_META[cid];
    if (appState.activePocket !== cm.pocketId) selectPocket(cm.pocketId, true);

    SoundFX.unlock();
    SoundFX.playCanvasRustle(0.55, false);
    applyContainerDomAssets();
    applyContainerLidVisual();
    setContainerLayerVisible(true);
    dom.containerLayer.style.opacity = "0";
    dom.bagRig.style.opacity = "0";
    dom.topdownLayer.style.opacity = "1";
    setPhase("animating");
    const ok = await runTween(cfg.containers[cid].extractMs, (t) => evaluateContainerExtract(t, cid));
    unfreezeAllBodies();
    dom.containerStageBox.style.transform = "";
    if (!ok) {
      setContainerLayerVisible(false);
      return false;
    }

    // External modals: notebook -> DiaryModule, diceBox -> Ochko box
    if (cid === "notebook") {
      setContainerLayerVisible(false);
      dom.topdownLayer.style.opacity = "1";
      applyActivePocketDomAssets();
      setPhase("open_top");
      stopThreeLoop();
      pausedForExternalModal = true;
      if (bridge && typeof bridge.openDiary === "function") {
        bridge.openDiary();
      }
      return true;
    }

    if (cid === "diceBox") {
      setContainerLayerVisible(false);
      dom.topdownLayer.style.opacity = "1";
      applyActivePocketDomAssets();
      setPhase("open_top");
      stopThreeLoop();
      pausedForExternalModal = true;
      if (bridge && typeof bridge.openOchkoBox === "function") {
        bridge.openOchkoBox();
      }
      return true;
    }

    // Medkit AI-2: stay inside backpack_module.js with 3D tray
    dom.topdownLayer.style.opacity = "0";
    setContainerLayerVisible(true);
    dom.containerLayer.style.opacity = "1";
    setPhase("container");
    applyContainerDomAssets();
    applyContainerLidVisual();
    // Automatically open AI-2 lid slightly after extract so player sees the 3D tray right away
    setTimeout(() => {
      if (appState.phase === "container" && appState.activeContainer === "medkit" && !appState.containerOpen) {
        appState.containerOpen = true;
        SoundFX.playImpact("tin", 1.1);
        applyContainerLidVisual();
      }
    }, 220);
    return true;
  }

  /* ==================== POCKET SELECTION & HOTSPOTS ==================== */
  function selectPocket(pid, preserveHand = false) {
    if (!POCKET_META[pid]) return;
    appState.activePocket = pid;
    applyActivePocketDomAssets();
    if (threeReady) swapActivePocket3DScene(pid);
    renderCurrentVisualState(preserveHand);
  }

  function animateHandHoverTo(targetAmount, pid) {
    if (hoverRafId) cancelAnimationFrame(hoverRafId);
    const startVal = appState.handHoverAmount;
    const startTime = performance.now();
    const dur = Math.max(40, (targetAmount > startVal ? cfg.animations.handAnim.enterMs : cfg.animations.handAnim.exitMs) / Math.max(0.1, appState.playbackSpeed));
    const step = (now) => {
      if (appState.phase !== "closed" || !isOpenFlag) { hoverRafId = null; return; }
      const u = Math.min(1, (now - startTime) / dur);
      appState.handHoverAmount = lerp(startVal, targetAmount, easeOutCubic(u));
      if (appState.handHoverAmount > 0.005) {
        evaluateHandEnter(appState.handHoverAmount, pid, true, now);
      } else {
        applyHandPoseToDOM(null, false);
      }
      if (u < 1) hoverRafId = requestAnimationFrame(step);
      else hoverRafId = null;
    };
    hoverRafId = requestAnimationFrame(step);
  }

  function syncHoverHighlights() {
    if (!dom) return;
    dom.hotspotsLayer.querySelectorAll(".bp-hotspot-dot").forEach((d) => {
      d.classList.toggle("hovered", d.dataset.pid === appState.hoveredPocket);
    });
    dom.rightMenuPanel.querySelectorAll(".bp-rm-item[data-pocket]").forEach((b) => {
      b.classList.toggle("hovered", b.dataset.pocket === appState.hoveredPocket);
    });
  }

  function onPocketHoverEnter(pid) {
    if (appState.phase !== "closed") return;
    if (appState.activePocket !== pid) selectPocket(pid, true);
    appState.hoveredPocket = pid;
    syncHoverHighlights();
    animateHandHoverTo(1, pid);
  }

  function onPocketHoverLeave(pid) {
    if (appState.hoveredPocket !== pid) return;
    appState.hoveredPocket = null;
    syncHoverHighlights();
    if (appState.phase === "closed") animateHandHoverTo(0, pid);
  }

  async function triggerPocketActivation(pid) {
    if (appState.phase !== "closed") return;
    const alreadyHovered = (appState.hoveredPocket === pid && appState.handHoverAmount > 0.75);
    if (appState.activePocket !== pid) selectPocket(pid, true);
    appState.hoveredPocket = null;
    appState.handHoverAmount = 0;
    syncHoverHighlights();

    if (!alreadyHovered) {
      stopAllAnimationsAndLoops();
      setPhase("animating");
      const okApproach = await runTween(cfg.animations.handAnim.enterMs, (t) => evaluateHandEnter(t, pid));
      if (!okApproach) return;
    }
    const ok1 = await animateStep1To2(pid);
    if (ok1) await animateStep2To3(pid);
  }

  function buildHotspots() {
    dom.hotspotsLayer.innerHTML = "";
    POCKET_ORDER.forEach((pid) => {
      const pCfg = cfg.pockets[pid];
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "bp-hotspot-dot";
      dot.dataset.pid = pid;
      const dotPos = pCfg.dot || pCfg.hotspot || { x: 640, y: 360 };
      dot.style.left = `${dotPos.x}px`;
      dot.style.top = `${dotPos.y}px`;
      dot.innerHTML = `<span class="ring"></span><span class="core"></span><span class="tooltip">${POCKET_META[pid].short}</span>`;

      dot.addEventListener("pointerenter", (e) => {
        if (e && e.pointerType === "touch") return;
        onPocketHoverEnter(pid);
      });
      dot.addEventListener("pointerleave", (e) => {
        if (e && e.pointerType === "touch") return;
        onPocketHoverLeave(pid);
      });
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerPocketActivation(pid);
      });
      dom.hotspotsLayer.appendChild(dot);
    });
  }

  /* ==================== THREE.JS + RAPIER3D ENGINE (LAZY) ==================== */
  let renderer = null, scene = null, camera = null;
  let mkRenderer = null, mkScene = null, mkCamera = null;
  let raycaster = null, pointerNDC = null, floorPlane = null, hitPoint = null;
  let tmpAxis = null, tmpDeltaQ = null, tmpAxisX = null, tmpQTgt = null, tmpQCur = null, tmpQErr = null;

  const texStore = {
    trim1: null, trim2: null, trim3: null, potatoColor: null, potatoBump: null,
    candleColor: null, candleBump: null,
    medkitClosed: null, notebookCover: null, diceBoxClosed: null, adminPills: null
  };
  const mats = {
    trim1: null, trim1Metal: null, trim2: null, trim3: null, glass: null,
    potato: [], candle: null, candleBurnt: null, wick: null,
    darkRim: null, outline: null,
    medkitTop: null, medkitSide: null,
    notebookTop: null, notebookSpine: null, notebookPages: null,
    notePaper: null, coffeeSide: null,
    diceBoxTop: null, diceBoxWood: null, adminPills: null
  };

  const pocketBodies = { food_light: [], meds: [], notes: [], dice: [] };
  const mkBodies = [];
  let nextBodyId = 1;
  let selectedBodyId = null;
  let selectedBodySource = "pocket";

  // Rapier3D world & collider maps declared below in extracted physics block

  let lastThreeTime = 0;
  const pocketAccum = { acc: 0 };
  const medkitAccum = { acc: 0 };

  // Procedural 3D mesh builders & textures (from editor)
    function makeSafeTexture(source, isColor = true) {
      const tex = new THREE.Texture(source);
      tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      tex.anisotropy = 4;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.needsUpdate = true;
      return tex;
    }

    function buildPotatoTextures(trim1Src) {
      const W = 256, H = 256;
      const rawC = makeCanvas(W, H);
      const rg = rawC.getContext("2d", { willReadFrequently: true });
      const sw = trim1Src.naturalWidth || trim1Src.width;
      const sh = trim1Src.naturalHeight || trim1Src.height;
      const cellW = sw / 3, cellH = sh / 3;
      const insetX = cellW * 0.08, insetY = cellH * 0.08;
      rg.drawImage(trim1Src, Math.floor(cellW * 2 + insetX), Math.floor(insetY), Math.floor(cellW - insetX * 2), Math.floor(cellH - insetY * 2), 0, 0, W, H);
      const rawData = rg.getImageData(0, 0, W, H).data;

      // Average peel color for smooth pole blending
      let sumR = 0, sumG = 0, sumB = 0;
      const totalPx = W * H;
      for (let i = 0; i < rawData.length; i += 4) {
        sumR += rawData[i]; sumG += rawData[i + 1]; sumB += rawData[i + 2];
      }
      const avgR = sumR / totalPx, avgG = sumG / totalPx, avgB = sumB / totalPx;

      const colC = makeCanvas(W, H);
      const cg = colC.getContext("2d");
      const colIm = cg.createImageData(W, H);
      const cd = colIm.data;

      const bumpC = makeCanvas(W, H);
      const bg = bumpC.getContext("2d");
      const bumpIm = bg.createImageData(W, H);
      const bd = bumpIm.data;

      const halfW = W >> 1;
      const blendHalf = Math.round(W * 0.07); // 14% total cosine blend across horizontal seam
      const poleBand = Math.round(H * 0.12);  // 12% top & bottom fade to average peel color

      for (let y = 0; y < H; y++) {
        let poleFade = 0;
        if (y < poleBand) {
          const u = 1 - y / poleBand;
          poleFade = 0.5 - 0.5 * Math.cos(u * Math.PI);
        } else if (y >= H - poleBand) {
          const u = (y - (H - poleBand) + 1) / poleBand;
          poleFade = 0.5 - 0.5 * Math.cos(u * Math.PI);
        }

        for (let x = 0; x < W; x++) {
          // Half-shifted source + 14% cosine cross-blend around x = halfW
          const sxA = (x + halfW) % W;
          const idxA = (y * W + sxA) * 4;
          let r = rawData[idxA], g = rawData[idxA + 1], b = rawData[idxA + 2];

          const distSeam = Math.abs(x - halfW);
          if (distSeam < blendHalf) {
            const wB = 0.5 * (1 + Math.cos((distSeam / blendHalf) * Math.PI)); // 1 at seam -> 0 at edge
            const idxB = (y * W + x) * 4;
            const mix = wB;
            r = r * (1 - mix) + rawData[idxB] * mix;
            g = g * (1 - mix) + rawData[idxB + 1] * mix;
            b = b * (1 - mix) + rawData[idxB + 2] * mix;
          }

          if (poleFade > 0) {
            r = r * (1 - poleFade) + avgR * poleFade;
            g = g * (1 - poleFade) + avgG * poleFade;
            b = b * (1 - poleFade) + avgB * poleFade;
          }

          const o = (y * W + x) * 4;
          cd[o] = Math.round(r);
          cd[o + 1] = Math.round(g);
          cd[o + 2] = Math.round(b);
          cd[o + 3] = 255;

          let lum = 0.299 * r + 0.587 * g + 0.114 * b;
          lum = Math.max(0, Math.min(255, (lum - 128) * 1.85 + 128));
          bd[o] = bd[o + 1] = bd[o + 2] = Math.round(lum);
          bd[o + 3] = 255;
        }
      }
      cg.putImageData(colIm, 0, 0);
      bg.putImageData(bumpIm, 0, 0);
      return { colC, bumpC };
    }

    function buildCandleCanvases() {
      const cl = cfg.assets.candleLook;
      const colC = makeCanvas(256, 256);
      const cg = colC.getContext("2d", { willReadFrequently: true });
      if (assetState.raw.candleTex) {
        cg.drawImage(assetState.raw.candleTex, 0, 0, 256, 256);
      } else {
        const t1 = assetState.trim1Source;
        const sw = t1.naturalWidth || t1.width;
        const sh = t1.naturalHeight || t1.height;
        cg.drawImage(t1, 0, Math.floor(sh / 3), Math.floor(sw / 3), Math.floor(sh / 3), 0, 0, 256, 256);
      }
      const im = cg.getImageData(0, 0, 256, 256);
      const d = im.data;
      const bumpC = makeCanvas(256, 256);
      const bg = bumpC.getContext("2d");
      const bim = bg.createImageData(256, 256);
      const bd = bim.data;

      let seed = 1337;
      const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
      const contrast = cl.contrast;
      for (let i = 0; i < d.length; i += 4) {
        const grain = (rand() - 0.5) * 14;
        const r = Math.max(0, Math.min(255, (d[i] - 128) * contrast + 128 + grain));
        const gr = Math.max(0, Math.min(255, (d[i + 1] - 128) * contrast + 128 + grain));
        const b = Math.max(0, Math.min(255, (d[i + 2] - 128) * contrast + 128 + grain));
        d[i] = r; d[i + 1] = gr; d[i + 2] = b; d[i + 3] = 255;
        const lum = Math.max(0, Math.min(255, ((0.3 * r + 0.59 * gr + 0.11 * b) - 128) * 1.7 + 128));
        bd[i] = bd[i + 1] = bd[i + 2] = lum; bd[i + 3] = 255;
      }
      cg.putImageData(im, 0, 0);
      bg.putImageData(bim, 0, 0);
      return { colC, bumpC };
    }

    function getWaxToneHex(t) {
      const r = Math.round(lerp(0xd8, 0xf4, t));
      const g = Math.round(lerp(0xc8, 0xec, t));
      const b = Math.round(lerp(0xac, 0xe0, t));
      return (r << 16) | (g << 8) | b;
    }
    function waxToneCss(t) { return "#" + getWaxToneHex(t).toString(16).padStart(6, "0"); }

    function rebuildCandleMaterials() {
      if (!threeReady || !mats.candle) return;
      const { colC, bumpC } = buildCandleCanvases();
      const newCol = makeSafeTexture(colC, true);
      const newBump = makeSafeTexture(bumpC, false);
      newCol.wrapS = newCol.wrapT = THREE.RepeatWrapping;
      newBump.wrapS = newBump.wrapT = THREE.RepeatWrapping;

      const oldCol = texStore.candleColor, oldBump = texStore.candleBump;
      texStore.candleColor = newCol;
      texStore.candleBump = newBump;

      mats.candle.map = newCol;
      mats.candle.bumpMap = newBump;
      mats.candle.color.setHex(getWaxToneHex(cfg.assets.candleLook.tone));
      mats.candle.bumpScale = cfg.assets.candleLook.bumpScale;
      mats.candle.roughness = cfg.assets.candleLook.roughness;
      mats.candle.needsUpdate = true;

      if (oldCol) oldCol.dispose();
      if (oldBump) oldBump.dispose();
      renderAll3DOnce();
    }

    function updateThreeSlotTexture(slotKey, source) {
      if (!threeReady) return;
      if (slotKey === "trimSheet1") {
        const src = source || buildPlaceholderTrim1();
        const newTex = makeSafeTexture(src, true);
        const { colC: pColC, bumpC: pBumpC } = buildPotatoTextures(src);
        const newPCol = makeSafeTexture(pColC, true);
        newPCol.wrapS = THREE.RepeatWrapping; newPCol.wrapT = THREE.ClampToEdgeWrapping;
        const newPBump = makeSafeTexture(pBumpC, false);
        newPBump.wrapS = THREE.RepeatWrapping; newPBump.wrapT = THREE.ClampToEdgeWrapping;
        const oldT = texStore.trim1, oldPC = texStore.potatoColor, oldB = texStore.potatoBump;
        texStore.trim1 = newTex;
        texStore.potatoColor = newPCol;
        texStore.potatoBump = newPBump;
        mats.trim1.map = newTex; mats.trim1.needsUpdate = true;
        mats.trim1Metal.map = newTex; mats.trim1Metal.needsUpdate = true;
        mats.potato.forEach((pm) => { pm.map = newPCol; pm.bumpMap = newPBump; pm.needsUpdate = true; });
        if (oldT) oldT.dispose();
        if (oldPC) oldPC.dispose();
        if (oldB) oldB.dispose();
        if (!assetState.raw.candleTex) rebuildCandleMaterials();
      } else if (slotKey === "trimSheet2") {
        const src = source || buildPlaceholderTrim2();
        const newTex = makeSafeTexture(src, true);
        const oldT = texStore.trim2;
        texStore.trim2 = newTex;
        mats.trim2.map = newTex; mats.trim2.needsUpdate = true;
        mats.glass.map = newTex; mats.glass.needsUpdate = true;
        if (oldT) oldT.dispose();
      } else if (slotKey === "trimSheet3") {
        if (!source) return;
        const newTex = makeSafeTexture(source, true);
        const oldT = texStore.trim3;
        texStore.trim3 = newTex;
        mats.trim3.map = newTex; mats.trim3.needsUpdate = true;
        if (oldT) oldT.dispose();
        pocketNeedsRender = true;
        mkNeedsRender = true;
      } else if (slotKey === "candleTex") {
        rebuildCandleMaterials();
      } else if (slotKey === "medkitClosed") {
        const src = source || buildPlaceholderContainer("medkitClosed");
        const newTex = makeSafeTexture(src, true);
        const oldT = texStore.medkitClosed;
        texStore.medkitClosed = newTex;
        mats.medkitTop.map = newTex; mats.medkitTop.needsUpdate = true;
        if (oldT) oldT.dispose();
      } else if (slotKey === "notebookCover") {
        const src = source || buildPlaceholderContainer("notebookCover");
        const newTex = makeSafeTexture(src, true);
        const oldT = texStore.notebookCover;
        texStore.notebookCover = newTex;
        mats.notebookTop.map = newTex; mats.notebookTop.needsUpdate = true;
        if (oldT) oldT.dispose();
      } else if (slotKey === "diceBoxClosed") {
        const src = source || buildPlaceholderContainer("diceBoxClosed");
        const newTex = makeSafeTexture(src, true);
        const oldT = texStore.diceBoxClosed;
        texStore.diceBoxClosed = newTex;
        mats.diceBoxTop.map = newTex; mats.diceBoxTop.needsUpdate = true;
        if (oldT) oldT.dispose();
      } else if (slotKey === "adminPillsTex") {
        const src = source || buildPlaceholderContainer("adminPillsTex");
        const newTex = makeSafeTexture(src, true);
        const oldT = texStore.adminPills;
        texStore.adminPills = newTex;
        mats.adminPills.map = newTex; mats.adminPills.needsUpdate = true;
        if (oldT) oldT.dispose();
      }
      renderAll3DOnce();
    }

    function remapUVSubRect(geo, col, row, u0, u1, v0, v1) {
      const uv = geo.attributes.uv;
      if (!uv) return;
      const U0 = (col + u0) / 3, U1 = (col + u1) / 3;
      const V_top = 1 - (row + v0) / 3, V_bot = 1 - (row + v1) / 3;
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, lerp(U0, U1, uv.getX(i)), lerp(V_bot, V_top, uv.getY(i)));
      }
      uv.needsUpdate = true;
    }

    function remapUVCell(geo, col, row, insetX = 0.015, insetY = 0.015) {
      remapUVSubRect(geo, col, row, insetX, 1 - insetX, insetY, 1 - insetY);
    }

    function remapBoxFaceUV(geo, faceIdx, col, row, insetX = 0.02, insetY = 0.02) {
      const uv = geo.attributes.uv;
      if (!uv) return;
      const U0 = (col + insetX) / 3, U1 = (col + 1 - insetX) / 3;
      const V_top = 1 - (row + insetY) / 3, V_bot = 1 - (row + 1 - insetY) / 3;
      const start = faceIdx * 4;
      for (let i = start; i < start + 4 && i < uv.count; i++) {
        uv.setXY(i, lerp(U0, U1, uv.getX(i)), lerp(V_bot, V_top, uv.getY(i)));
      }
      uv.needsUpdate = true;
    }

    function remapUVMedLabel(geo, stripIdx) {
      const uv = geo.attributes.uv;
      const u0 = (1 + 0.04) / 3, u1 = (2 - 0.04) / 3;
      const cellTop = 1 - 1 / 3, cellH = 1 / 3;
      const v1 = cellTop - (stripIdx / 3) * cellH - 0.012;
      const v0 = cellTop - ((stripIdx + 1) / 3) * cellH + 0.012;
      for (let i = 0; i < uv.count; i++) {
        uv.setXY(i, lerp(u0, u1, uv.getX(i)), lerp(v0, v1, uv.getY(i)));
      }
      uv.needsUpdate = true;
    }

    function addOutlineToMesh(mesh, thickness) {
      if (!mesh.geometry) return;
      const out = new THREE.Mesh(mesh.geometry, mats.outline);
      out.name = "__outline__";
      out.scale.setScalar(1 + thickness);
      out.visible = thickness > 0.0005;
      mesh.add(out);
    }

    function setGroupOutlineThickness(group, thickness) {
      group.traverse((obj) => {
        if (obj.name === "__outline__") {
          obj.visible = thickness > 0.0005;
          obj.scale.setScalar(1 + thickness);
        }
      });
    }

    // Weld vertex normals across cube seams so spherified-cube potato has ZERO facets & ZERO seams!
    function weldSharedVertexNormals(geo) {
      geo.computeVertexNormals();
      const pos = geo.attributes.position;
      const norm = geo.attributes.normal;
      const map = new Map();
      for (let i = 0; i < pos.count; i++) {
        const key = `${Math.round(pos.getX(i) * 1000)},${Math.round(pos.getY(i) * 1000)},${Math.round(pos.getZ(i) * 1000)}`;
        let acc = map.get(key);
        if (!acc) { acc = [0, 0, 0, []]; map.set(key, acc); }
        acc[0] += norm.getX(i);
        acc[1] += norm.getY(i);
        acc[2] += norm.getZ(i);
        acc[3].push(i);
      }
      for (const acc of map.values()) {
        const len = Math.hypot(acc[0], acc[1], acc[2]) || 1;
        const nx = acc[0] / len, ny = acc[1] / len, nz = acc[2] / len;
        for (const idx of acc[3]) norm.setXYZ(idx, nx, ny, nz);
      }
      norm.needsUpdate = true;
    }

    function buildPotatoMesh(variantIdx) {
      const geo = new THREE.SphereGeometry(0.32, 24, 18);
      const pos = geo.attributes.position;
      const shapes = [
        { sx: 1.12, sy: 0.92, sz: 0.98, bend: 0.04, lump: 0.032, p1: 3.2, p2: 4.1 },
        { sx: 1.05, sy: 0.96, sz: 1.03, bend: -0.02, lump: 0.028, p1: 4.0, p2: 3.5 },
        { sx: 1.14, sy: 0.90, sz: 0.95, bend: 0.06, lump: 0.035, p1: 2.8, p2: 4.5 },
        { sx: 0.97, sy: 0.92, sz: 0.96, bend: -0.03, lump: 0.025, p1: 3.7, p2: 3.9 }
      ];
      const sh = shapes[variantIdx % shapes.length];
      for (let i = 0; i < pos.count; i++) {
        const x0 = pos.getX(i), y0 = pos.getY(i), z0 = pos.getZ(i);
        const n1 = Math.sin(x0 * 7.5 + sh.p1) * Math.cos(y0 * 6.5 + sh.p2) * Math.sin(z0 * 7.0 + 1.1);
        const n2 = Math.cos((x0 + z0) * 5.2 - sh.p2) * Math.sin((y0 - x0) * 5.8);
        const disp = 1.0 + (n1 * 0.65 + n2 * 0.35) * (sh.lump / 0.32);
        pos.setXYZ(i, x0 * sh.sx * disp, (y0 * sh.sy + sh.bend * (x0 * x0) * 1.4) * disp, z0 * sh.sz * disp);
      }
      pos.needsUpdate = true;
      weldSharedVertexNormals(geo);
      const mesh = new THREE.Mesh(geo, mats.potato[variantIdx % mats.potato.length]);
      mesh.castShadow = true; mesh.receiveShadow = true;
      addOutlineToMesh(mesh, cfg.pocket3d.visuals.outlineThickness);
      const g = new THREE.Group();
      g.add(mesh);
      // Store deformed vertices for exact Rapier3D convexHull collider
      const uniqMap = new Map();
      const hullArr = [];
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
        const key = `${Math.round(vx * 500)},${Math.round(vy * 500)},${Math.round(vz * 500)}`;
        if (!uniqMap.has(key)) {
          uniqMap.set(key, true);
          hullArr.push(vx, vy, vz);
        }
      }
      g.userData.hullPoints = new Float32Array(hullArr);
      return g;
    }

    function buildCandleMesh(type) {
      const g = new THREE.Group();
      const specs = {
        candle:    { len: 1.38, halfLen: 0.69, r: 0.165, burnt: 0 },
        candle_75: { len: 1.04, halfLen: 0.52, r: 0.165, burnt: 1 },
        candle_50: { len: 0.70, halfLen: 0.35, r: 0.168, burnt: 2 },
        candle_25: { len: 0.38, halfLen: 0.19, r: 0.175, burnt: 3 }
      };
      const sp = specs[type] || specs.candle;
      const r = sp.r, half = sp.halfLen;
      const bodyTop = half - 0.045, bodyBot = -half;

      let bodyGeo;
      if (sp.burnt === 0) {
        const pts = [
          new THREE.Vector2(0.0, bodyBot), new THREE.Vector2(r, bodyBot),
          new THREE.Vector2(r, bodyTop - 0.03), new THREE.Vector2(r * 0.92, bodyTop),
          new THREE.Vector2(0.0, bodyTop)
        ];
        bodyGeo = new THREE.LatheGeometry(pts, 20);
      } else {
        const cupDepth = sp.burnt === 1 ? 0.045 : sp.burnt === 2 ? 0.07 : 0.065;
        const flare = sp.burnt === 3 ? 1.12 : 1.03;
        const pts = [
          new THREE.Vector2(0.0, bodyBot), new THREE.Vector2(r * flare, bodyBot),
          new THREE.Vector2(r * (sp.burnt === 3 ? 1.08 : 1.0), bodyTop - 0.05),
          new THREE.Vector2(r * 0.98, bodyTop), new THREE.Vector2(r * 0.62, bodyTop - cupDepth * 0.55),
          new THREE.Vector2(r * 0.20, bodyTop - cupDepth), new THREE.Vector2(0.0, bodyTop - cupDepth)
        ];
        bodyGeo = new THREE.LatheGeometry(pts, 22);
      }

      const bodyMesh = new THREE.Mesh(bodyGeo, mats.candle);
      bodyMesh.castShadow = true; bodyMesh.receiveShadow = true;
      g.add(bodyMesh);

      // Outline ONLY on separate convex CylinderGeometry (never concave LatheGeometry!)
      const outCylH = Math.max(0.08, bodyTop - bodyBot - 0.02);
      const outCylGeo = new THREE.CylinderGeometry(r * 1.01, r * (sp.burnt === 3 ? 1.12 : 1.01), outCylH, 18);
      const outMesh = new THREE.Mesh(outCylGeo, mats.outline);
      outMesh.name = "__outline__";
      outMesh.position.y = (bodyTop + bodyBot) * 0.5;
      outMesh.scale.setScalar(1 + cfg.pocket3d.visuals.outlineThickness);
      outMesh.visible = cfg.pocket3d.visuals.outlineThickness > 0.0005;
      g.add(outMesh);

      if (sp.burnt >= 1) {
        const rimGeo = new THREE.RingGeometry(r * 0.16, r * 0.52, 18);
        const rim = new THREE.Mesh(rimGeo, mats.candleBurnt);
        rim.rotation.x = -Math.PI / 2;
        rim.position.y = bodyTop - (sp.burnt === 1 ? 0.032 : 0.052);
        g.add(rim);

        const dripCount = sp.burnt === 1 ? 2 : sp.burnt === 2 ? 4 : 5;
        for (let i = 0; i < dripCount; i++) {
          const ang = (i / dripCount) * Math.PI * 2 + sp.burnt * 0.7;
          const dLen = Math.min(sp.len * 0.38, 0.12 + (i % 3) * 0.06);
          const dGeo = new THREE.CapsuleGeometry(0.022, dLen, 4, 8);
          const drip = new THREE.Mesh(dGeo, mats.candle);
          drip.position.set(Math.cos(ang) * (r * 0.96), bodyTop - dLen * 0.5 - 0.02, Math.sin(ang) * (r * 0.96));
          g.add(drip);
        }
      }

      // Crisp wick strictly within halfLen
      const wickH = 0.042;
      const wickGeo = new THREE.CylinderGeometry(0.015, 0.019, wickH, 8);
      const wick = new THREE.Mesh(wickGeo, mats.wick);
      wick.position.y = Math.min(bodyTop + wickH * 0.35, half - wickH * 0.5 - 0.004);
      if (sp.burnt >= 1) wick.rotation.z = 0.28;
      g.add(wick);

      const root = new THREE.Group();
      g.rotation.z = Math.PI / 2;
      root.add(g);
      return root;
    }

    // Elongated bandage: r=0.23, len=1.08, gauze (1,2), center label len=0.56 with 2 arcs of PI*0.65 & UV rot (u,v)->(v,1-u)
    function buildBandageMesh() {
      const g = new THREE.Group();
      const r = 0.23, len = 1.08;
      const bodyGeo = new THREE.CylinderGeometry(r, r, len, 22, 1, false);
      remapUVCell(bodyGeo, 1, 2, 0.02, 0.02);
      const body = new THREE.Mesh(bodyGeo, mats.trim1);
      body.castShadow = true; body.receiveShadow = true;
      addOutlineToMesh(body, cfg.pocket3d.visuals.outlineThickness);
      g.add(body);

      const arcLen = Math.PI * 0.65;
      for (let side = 0; side < 2; side++) {
        const thetaStart = side * Math.PI - arcLen * 0.5;
        const lblGeo = new THREE.CylinderGeometry(r + 0.006, r + 0.006, 0.56, 16, 1, true, thetaStart, arcLen);
        const uv = lblGeo.attributes.uv;
        for (let i = 0; i < uv.count; i++) {
          const u = uv.getX(i), v = uv.getY(i);
          uv.setXY(i, v, 1 - u);
        }
        uv.needsUpdate = true;
        remapUVCell(lblGeo, 0, 2, 0.03, 0.04);
        g.add(new THREE.Mesh(lblGeo, mats.trim1));
      }

      const root = new THREE.Group();
      g.rotation.z = Math.PI / 2;
      root.add(g);
      return root;
    }

    function buildCanMesh(r, h, col, row) {
      const g = new THREE.Group();
      for (let side = 0; side < 2; side++) {
        const sideGeo = new THREE.CylinderGeometry(r, r, h, 18, 1, true, side * Math.PI, Math.PI);
        remapUVCell(sideGeo, col, row, 0.02, 0.03);
        const m = new THREE.Mesh(sideGeo, mats.trim1);
        m.castShadow = true; m.receiveShadow = true;
        g.add(m);
      }
      const lidGeo = new THREE.CircleGeometry(r * 0.995, 24);
      remapUVSubRect(lidGeo, 1, 0, 0.272, 0.728, 0.088, 0.912);
      const top = new THREE.Mesh(lidGeo, mats.trim1Metal);
      top.rotation.x = -Math.PI / 2; top.position.y = h / 2;
      g.add(top);
      const bot = new THREE.Mesh(lidGeo, mats.trim1Metal);
      bot.rotation.x = Math.PI / 2; bot.position.y = -h / 2;
      g.add(bot);

      const rimGeo = new THREE.TorusGeometry(r - 0.004, 0.006, 8, 24);
      const rimTop = new THREE.Mesh(rimGeo, mats.darkRim);
      rimTop.rotation.x = Math.PI / 2; rimTop.position.y = h / 2; g.add(rimTop);
      const rimBot = new THREE.Mesh(rimGeo, mats.darkRim);
      rimBot.rotation.x = Math.PI / 2; rimBot.position.y = -h / 2; g.add(rimBot);

      const shellGeo = new THREE.CylinderGeometry(r, r, h * 0.995, 20);
      const out = new THREE.Mesh(shellGeo, mats.outline);
      out.name = "__outline__";
      out.scale.setScalar(1 + cfg.pocket3d.visuals.outlineThickness);
      out.visible = cfg.pocket3d.visuals.outlineThickness > 0.0005;
      g.add(out);
      return g;
    }

    function buildBottleMesh(type) {
      const g = new THREE.Group();
      const inset = cfg.assets.glassCropInset / 100;
      const specs = {
        kerosene: { r: 0.41, h: 1.60, glassCell: [2, 2], labelMode: "trim2_00", neckR: 0.14, neckH: 0.34, lblH: 0.56, lblY: -0.05 },
        alcohol:  { r: 0.30, h: 1.24, glassCell: [2, 0], labelMode: "med_2",    neckR: 0.12, neckH: 0.24, lblH: 0.44, lblY: -0.04 },
        iodine:   { r: 0.25, h: 0.88, glassCell: [1, 0], labelMode: "med_1",    neckR: 0.11, neckH: 0.18, lblH: 0.34, lblY: -0.02 },
        valerian: { r: 0.25, h: 0.92, glassCell: [0, 1], labelMode: "med_0",    neckR: 0.11, neckH: 0.19, lblH: 0.36, lblY: -0.02 }
      };
      const sp = specs[type];
      const y0 = -sp.h / 2, shoulderY = sp.h / 2 - sp.neckH - 0.14, neckTopY = sp.h / 2 - 0.11;
      const pts = [
        new THREE.Vector2(0, y0), new THREE.Vector2(sp.r * 0.94, y0),
        new THREE.Vector2(sp.r, y0 + 0.05), new THREE.Vector2(sp.r, shoulderY),
        new THREE.Vector2(sp.neckR, shoulderY + 0.14), new THREE.Vector2(sp.neckR, neckTopY),
        new THREE.Vector2(0, neckTopY)
      ];
      const bodyGeo = new THREE.LatheGeometry(pts, 20);
      remapUVCell(bodyGeo, sp.glassCell[0], sp.glassCell[1], Math.max(0.02, inset), Math.max(0.02, inset));
      const body = new THREE.Mesh(bodyGeo, mats.glass);
      body.castShadow = true; body.receiveShadow = true;
      addOutlineToMesh(body, cfg.pocket3d.visuals.outlineThickness);
      g.add(body);

      const lblGeo = new THREE.CylinderGeometry(sp.r + 0.008, sp.r + 0.008, sp.lblH, 16, 1, true, -Math.PI * 0.575, Math.PI * 1.15);
      let lblMat = mats.trim1;
      if (sp.labelMode === "trim2_00") { remapUVCell(lblGeo, 0, 0, 0.03, 0.04); lblMat = mats.trim2; }
      else remapUVMedLabel(lblGeo, Number(sp.labelMode.split("_")[1]));
      const lbl = new THREE.Mesh(lblGeo, lblMat);
      lbl.position.y = sp.lblY;
      g.add(lbl);

      const capH = 0.12;
      const capGeo = new THREE.CylinderGeometry(sp.neckR * 1.14, sp.neckR * 1.14, capH, 16, 1, true);
      remapUVCell(capGeo, 2, 1, 0.02, 0.02);
      const cap = new THREE.Mesh(capGeo, mats.trim1);
      cap.position.y = sp.h / 2 - capH / 2;
      g.add(cap);

      const capTopGeo = new THREE.CircleGeometry(sp.neckR * 1.14, 16);
      remapUVSubRect(capTopGeo, 1, 1, 0.27, 0.73, 0.08, 0.92);
      const capTop = new THREE.Mesh(capTopGeo, mats.trim2);
      capTop.rotation.x = -Math.PI / 2; capTop.position.y = sp.h / 2;
      g.add(capTop);
      return g;
    }

    function buildBoxedItemMesh(type, variantIdx = 0) {
      const g = new THREE.Group();
      if (type === "coffee") {
        const geo = new THREE.BoxGeometry(1.16, 0.20, 0.74, 6, 2, 6);
        const pos = geo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const nx = pos.getX(i) / 0.58, nz = pos.getZ(i) / 0.37;
          const pillow = Math.max(0.18, 1 - 0.55 * (nx * nx * 0.6 + nz * nz * 0.65));
          pos.setY(i, pos.getY(i) * pillow);
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
        remapUVCell(geo, 2, 1, 0.02, 0.03);
        const coffeeMats = [mats.coffeeSide, mats.coffeeSide, mats.trim2, mats.trim2, mats.coffeeSide, mats.coffeeSide];
        const m = new THREE.Mesh(geo, coffeeMats);
        m.castShadow = true; m.receiveShadow = true;
        addOutlineToMesh(m, cfg.pocket3d.visuals.outlineThickness);
        g.add(m);
      } else if (type === "admin_pills") {
        // trim3: top (0,2) front, bottom & sides (1,1) back
        const baseGeo = new THREE.BoxGeometry(0.84, 0.08, 0.48);
        remapBoxFaceUV(baseGeo, 2, 0, 2, 0.03, 0.03);
        for (const fIdx of [0, 1, 3, 4, 5]) remapBoxFaceUV(baseGeo, fIdx, 1, 1, 0.03, 0.03);
        const base = new THREE.Mesh(baseGeo, mats.trim3);
        base.castShadow = true; base.receiveShadow = true;
        addOutlineToMesh(base, cfg.pocket3d.visuals.outlineThickness);
        g.add(base);
        const bumpGeo = new THREE.SphereGeometry(0.076, 12, 8);
        bumpGeo.scale(1, 0.42, 1);
        remapUVCell(bumpGeo, 0, 2, 0.2, 0.2);
        for (let i = 0; i < 4; i++) {
          const b = new THREE.Mesh(bumpGeo, mats.trim3);
          b.position.set(-0.27 + i * 0.18, 0.042, 0);
          g.add(b);
        }
      } else if (type === "medkit_ai2") {
        // Detailed AI-2 body: sides & bottom trim3 (0,1), top medkitClosed, relief rim & front latch
        const geo = new THREE.BoxGeometry(1.00, 0.26, 1.00);
        for (const fIdx of [0, 1, 3, 4, 5]) remapBoxFaceUV(geo, fIdx, 0, 1, 0.03, 0.03);
        const boxMats = [mats.trim3, mats.trim3, mats.medkitTop, mats.trim3, mats.trim3, mats.trim3];
        const m = new THREE.Mesh(geo, boxMats);
        m.castShadow = true; m.receiveShadow = true;
        addOutlineToMesh(m, cfg.pocket3d.visuals.outlineThickness);
        g.add(m);
        // Relief seam rim around middle
        const rimGeo = new THREE.BoxGeometry(1.03, 0.04, 1.03);
        remapUVCell(rimGeo, 0, 1, 0.08, 0.08);
        const rim = new THREE.Mesh(rimGeo, mats.trim3);
        rim.position.y = 0.02;
        g.add(rim);
        // Front latch clasp (+Z)
        const latchGeo = new THREE.BoxGeometry(0.22, 0.10, 0.05);
        remapUVCell(latchGeo, 0, 1, 0.12, 0.12);
        const latch = new THREE.Mesh(latchGeo, mats.trim3);
        latch.position.set(0, 0.01, 0.51);
        g.add(latch);
      } else if (type === "notebook") {
        // top/bottom notebookCover, spine -X (face 1) trim3 (2,0), 3 page edges +X,+Z,-Z (faces 0,4,5) trim3 (1,0)
        const geo = new THREE.BoxGeometry(0.96, 0.22, 1.48);
        remapBoxFaceUV(geo, 1, 2, 0, 0.03, 0.03);
        for (const fIdx of [0, 4, 5]) remapBoxFaceUV(geo, fIdx, 1, 0, 0.03, 0.03);
        const boxMats = [mats.trim3, mats.trim3, mats.notebookTop, mats.notebookTop, mats.trim3, mats.trim3];
        const m = new THREE.Mesh(geo, boxMats);
        m.castShadow = true; m.receiveShadow = true;
        addOutlineToMesh(m, cfg.pocket3d.visuals.outlineThickness);
        g.add(m);
      } else if (type === "note") {
        const geo = new THREE.BoxGeometry(0.96, 0.045, 0.68);
        const m = new THREE.Mesh(geo, mats.notePaper);
        m.castShadow = true; m.receiveShadow = true;
        addOutlineToMesh(m, cfg.pocket3d.visuals.outlineThickness);
        g.add(m);
      } else if (type === "dice_box") {
        // sides & bottom trim3 (0,0) wood, top diceBoxClosed
        const geo = new THREE.BoxGeometry(1.24, 0.42, 0.96);
        for (const fIdx of [0, 1, 3, 4, 5]) remapBoxFaceUV(geo, fIdx, 0, 0, 0.03, 0.03);
        const boxMats = [mats.trim3, mats.trim3, mats.diceBoxTop, mats.trim3, mats.trim3, mats.trim3];
        const m = new THREE.Mesh(geo, boxMats);
        m.castShadow = true; m.receiveShadow = true;
        addOutlineToMesh(m, cfg.pocket3d.visuals.outlineThickness);
        g.add(m);
      } else if (type === "pills") {
        const geo = new THREE.CylinderGeometry(0.14, 0.14, 0.075, 14);
        remapUVCell(geo, (variantIdx % 2) === 0 ? 1 : 0, 2, 0.12, 0.12);
        const m = new THREE.Mesh(geo, mats.trim2);
        m.castShadow = true; m.receiveShadow = true;
        addOutlineToMesh(m, cfg.pocket3d.visuals.outlineThickness);
        g.add(m);
      }
      return g;
    }

    function buildTapeMesh() {
      const g = new THREE.Group();
      const outerR = 0.44, innerR = 0.25, h = 0.30;
      // Outer cylinder: trim3 (2,1)
      const outerGeo = new THREE.CylinderGeometry(outerR, outerR, h, 26, 1, true);
      remapUVCell(outerGeo, 2, 1, 0.03, 0.04);
      const outerMesh = new THREE.Mesh(outerGeo, mats.trim3);
      outerMesh.castShadow = true; outerMesh.receiveShadow = true;
      g.add(outerMesh);

      // Inner hollow core cylinder: trim3 (2,1) viewed from inside
      const innerGeo = new THREE.CylinderGeometry(innerR, innerR, h, 22, 1, true);
      innerGeo.scale(-1, 1, 1);
      remapUVCell(innerGeo, 2, 1, 0.08, 0.08);
      const innerMesh = new THREE.Mesh(innerGeo, mats.trim3);
      g.add(innerMesh);

      // Top & bottom flat rings: trim3 (2,2)
      const ringGeoTop = new THREE.RingGeometry(innerR, outerR, 26);
      remapUVSubRect(ringGeoTop, 2, 2, 0.24, 0.76, 0.04, 0.96);
      const topRing = new THREE.Mesh(ringGeoTop, mats.trim3);
      topRing.rotation.x = -Math.PI / 2;
      topRing.position.y = h * 0.5;
      g.add(topRing);

      const ringGeoBot = new THREE.RingGeometry(innerR, outerR, 26);
      remapUVSubRect(ringGeoBot, 2, 2, 0.24, 0.76, 0.04, 0.96);
      const botRing = new THREE.Mesh(ringGeoBot, mats.trim3);
      botRing.rotation.x = Math.PI / 2;
      botRing.position.y = -h * 0.5;
      g.add(botRing);

      // Outline shell
      const shellGeo = new THREE.CylinderGeometry(outerR, outerR, h * 0.99, 24);
      const out = new THREE.Mesh(shellGeo, mats.outline);
      out.name = "__outline__";
      out.scale.setScalar(1 + cfg.pocket3d.visuals.outlineThickness);
      out.visible = cfg.pocket3d.visuals.outlineThickness > 0.0005;
      g.add(out);
      return g;
    }

    function buildItemMesh(type, variantIdx = 0) {
      if (type === "potato") return buildPotatoMesh(variantIdx);
      if (type === "candle" || type === "candle_75" || type === "candle_50" || type === "candle_25") return buildCandleMesh(type);
      if (type === "bandage") return buildBandageMesh();
      if (type === "tape") return buildTapeMesh();
      if (type === "stew") return buildCanMesh(0.56, 0.62, 0, 0);
      if (type === "sweets") return buildCanMesh(0.45, 0.76, 2, 2);
      if (type === "kerosene" || type === "alcohol" || type === "iodine" || type === "valerian") return buildBottleMesh(type);
      return buildBoxedItemMesh(type, variantIdx);
    }

    /* ==================== RAPIER3D PHYSICS & 3D PERSPECTIVE MASK WALLS ==================== */
    const FIXED_DT = 1 / 60;
    const CG_FLOOR = (0x0001 << 16) | 0xFFFF;
    const CG_LEFT  = (0x0002 << 16) | 0x0003;
    const CG_RIGHT = (0x0004 << 16) | 0x0005;
    const CG_ALL   = (0x0006 << 16) | 0xFFFF;


    const pocketWorlds = { food_light: null, meds: null, notes: null, dice: null };
    const pocketEventQueues = { food_light: null, meds: null, notes: null, dice: null };
    const pocketWallRbs = { food_light: null, meds: null, notes: null, dice: null };
    const pocketColliderMaps = { food_light: new Map(), meds: new Map(), notes: new Map(), dice: new Map() };
    const pocketWallCache = { food_light: null, meds: null, notes: null, dice: null };

    let medkitWorld = null, medkitEventQueue = null, medkitWallRb = null;
    const medkitColliderMap = new Map();



  // Rapier3D physics solver, wall contours & perspective collision walls
    function configureWorldSolver(world) {
      if (!world) return;
      const g = cfg.pocket3d.physics.gravity;
      if (world.gravity) { world.gravity.x = 0; world.gravity.y = -g; world.gravity.z = 0; }
      if ("timestep" in world) world.timestep = FIXED_DT;
      if (world.integrationParameters) {
        if ("dt" in world.integrationParameters) world.integrationParameters.dt = FIXED_DT;
        if ("numSolverIterations" in world.integrationParameters) world.integrationParameters.numSolverIterations = 8;
        if ("numAdditionalFrictionIterations" in world.integrationParameters) world.integrationParameters.numAdditionalFrictionIterations = 4;
      }
      if ("numSolverIterations" in world) world.numSolverIterations = 8;
      if ("numAdditionalFrictionIterations" in world) world.numAdditionalFrictionIterations = 4;
    }

    function updateAllWorldGravities() {
      if (!rapierReady) return;
      const g = cfg.pocket3d.physics.gravity;
      for (const pid of POCKET_ORDER) {
        const w = pocketWorlds[pid];
        if (w && w.gravity) { w.gravity.x = 0; w.gravity.y = -g; w.gravity.z = 0; }
      }
      if (medkitWorld && medkitWorld.gravity) {
        medkitWorld.gravity.x = 0; medkitWorld.gravity.y = -g; medkitWorld.gravity.z = 0;
      }
    }

    function getDampingForType(type) {
      const d = cfg.pocket3d.physics.damping;
      const isContainerItem = (type === "notebook" || type === "dice_box" || type === "medkit_ai2");
      const linDamp = isContainerItem ? (0.85 + d * 3.0) : (0.4 + d * 2.4);
      const angDamp = isContainerItem ? (2.8 + d * 5.6) : (type === "potato" ? (1.8 + d * 4.8) : (0.6 + d * 3.0));
      return { linDamp, angDamp };
    }

    function updateAllBodiesDamping() {
      if (!rapierReady) return;
      const applyList = (list) => {
        for (let i = 0; i < list.length; i++) {
          const b = list[i];
          if (!b.rb) continue;
          const { linDamp, angDamp } = getDampingForType(b.type);
          b.rb.setLinearDamping(linDamp);
          b.rb.setAngularDamping(angDamp);
        }
      };
      for (const pid of POCKET_ORDER) applyList(pocketBodies[pid]);
      applyList(mkBodies);
    }

    function getBodyScale(b) {
      return cfg.pocket3d.itemScales[ITEM_CATALOG[b.type].scaleKey] || 1.0;
    }

    function getBodyApproxRadius(b) {
      const def = ITEM_CATALOG[b.type];
      const s = getBodyScale(b);
      if (def.shape === "cyl") return Math.hypot(def.r, def.h * 0.5) * s;
      if (def.shape === "potato") return def.r * 1.15 * s;
      if (def.shape === "pill") return def.r * s;
      if (def.shape === "capsule") return (def.halfLen + def.r) * s;
      return Math.hypot(def.hx, def.hz) * s;
    }

    function wakeBody(b) {
      if (!b) return;
      b.calmTimer = 0;
      if (rapierReady && b.rb) b.rb.wakeUp();
      pocketNeedsRender = true;
      mkNeedsRender = true;
    }
    function wakeAllBodies(list) {
      if (!list) return;
      for (let i = 0; i < list.length; i++) wakeBody(list[i]);
      pocketNeedsRender = true;
      mkNeedsRender = true;
    }

    function getPocketCollisionGroupForComp(pid, comp) {
      const cache = pocketWallCache[pid];
      if (cache && cache.mode === "mask" && cache.polys.length >= 2) {
        return comp === "right" ? CG_RIGHT : CG_LEFT;
      }
      if (cfg.pockets[pid] && cfg.pockets[pid].box.dividerEnabled) {
        return comp === "right" ? CG_RIGHT : CG_LEFT;
      }
      return CG_ALL;
    }

    function createItemColliderDesc(type, s, hullPoints, collisionGroups) {
      const def = ITEM_CATALOG[type];
      let desc = null;
      let friction = 0.68, restitution = 0.04;

      if (def.shape === "cyl") {
        desc = RAPIER.ColliderDesc.cylinder(def.h * 0.5 * s, def.r * s);
        friction = 0.68; restitution = 0.04;
      } else if (def.shape === "potato") {
        if (hullPoints && hullPoints.length >= 12) {
          const scaled = new Float32Array(hullPoints.length);
          for (let i = 0; i < hullPoints.length; i++) scaled[i] = hullPoints[i] * s;
          desc = RAPIER.ColliderDesc.convexHull(scaled);
        }
        if (!desc) desc = RAPIER.ColliderDesc.ball(def.r * s);
        friction = 0.78; restitution = 0.03;
      } else if (def.shape === "capsule") {
        const r = def.r * s;
        const halfSeg = Math.max(0.01, (def.halfLen - def.r) * s);
        // Capsule visual meshes lie along local X (rotation.z = PI/2), Rapier capsule defaults to Y
        desc = RAPIER.ColliderDesc.capsule(halfSeg, r)
          .setRotation({ x: 0, y: 0, z: Math.SQRT1_2, w: Math.SQRT1_2 });
        friction = 0.66; restitution = 0.04;
      } else if (def.shape === "pill") {
        desc = RAPIER.ColliderDesc.cylinder(0.0375 * s, 0.14 * s);
        friction = 0.65; restitution = 0.05;
      } else {
        desc = RAPIER.ColliderDesc.cuboid(def.hx * s, def.hy * s, def.hz * s);
        const isContainerItem = (type === "notebook" || type === "dice_box" || type === "medkit_ai2");
        friction = isContainerItem ? 0.92 : 0.72;
        restitution = isContainerItem ? 0.02 : 0.04;
      }

      desc.setMass(def.mass || 1.0)
        .setFriction(friction)
        .setRestitution(restitution)
        .setCollisionGroups(collisionGroups)
        .setActiveEvents(RAPIER.ActiveEvents.COLLISION_EVENTS);
      return desc;
    }

    function applyPocketCameraTo(cam, pid) {
      const c = cfg.pockets[pid].camera;
      cam.fov = c.fov;
      cam.aspect = 1280 / 720;
      cam.updateProjectionMatrix();
      const pitchRad = (c.pitchDeg * Math.PI) / 180;
      cam.position.set(c.offsetX, Math.sin(pitchRad) * c.dist, c.offsetY + Math.cos(pitchRad) * c.dist);
      cam.lookAt(c.offsetX, 0, c.offsetY);
      cam.updateMatrixWorld(true);
    }

    // 2D polygon helpers (screen coords: X right, Y down)
    function signedArea2D(poly) {
      let a = 0;
      for (let i = 0; i < poly.length; i++) {
        const p = poly[i], q = poly[(i + 1) % poly.length];
        a += p.x * q.y - q.x * p.y;
      }
      return a * 0.5;
    }

    function polyCentroid2D(poly) {
      let cx = 0, cy = 0;
      for (let i = 0; i < poly.length; i++) { cx += poly[i].x; cy += poly[i].y; }
      const inv = 1 / Math.max(1, poly.length);
      return { x: cx * inv, y: cy * inv };
    }

    function offsetPolygon2D(rawPoly, insetPx) {
      // Ensure clockwise winding in screen coords (Y down) so outward normal of (dx,dy) is (dy, -dx)/len
      const poly = signedArea2D(rawPoly) < 0 ? rawPoly.slice().reverse() : rawPoly.slice();
      const n = poly.length;
      if (Math.abs(insetPx) < 0.01) return poly;

      const edges = [];
      for (let i = 0; i < n; i++) {
        const a = poly[i], b = poly[(i + 1) % n];
        const dx = b.x - a.x, dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = dy / len, ny = -dx / len; // outward normal for CW screen polygon
        edges.push({
          ax: a.x + nx * insetPx, ay: a.y + ny * insetPx,
          dx: dx / len, dy: dy / len, nx, ny
        });
      }

      const maxMiter = Math.max(Math.abs(insetPx) * 2.5, 22);
      const out = [];
      for (let i = 0; i < n; i++) {
        const e1 = edges[(i - 1 + n) % n];
        const e2 = edges[i];
        const det = e1.dx * e2.dy - e1.dy * e2.dx;
        let px, py;
        if (Math.abs(det) > 1e-4) {
          const rx = e2.ax - e1.ax, ry = e2.ay - e1.ay;
          const t = (rx * e2.dy - ry * e2.dx) / det;
          px = e1.ax + e1.dx * t;
          py = e1.ay + e1.dy * t;
          const orig = poly[i];
          const md = Math.hypot(px - orig.x, py - orig.y);
          if (md > maxMiter) {
            const k = maxMiter / md;
            px = orig.x + (px - orig.x) * k;
            py = orig.y + (py - orig.y) * k;
          }
        } else {
          const avgNx = e1.nx + e2.nx, avgNy = e1.ny + e2.ny;
          const al = Math.hypot(avgNx, avgNy) || 1;
          px = poly[i].x + (avgNx / al) * insetPx;
          py = poly[i].y + (avgNy / al) * insetPx;
        }
        out.push({ x: px, y: py });
      }
      return out;
    }

    function projectStageToPlaneY(px, py, cam, planeY) {
      const ndc = new THREE.Vector2((px / 1280) * 2 - 1, 1 - (py / 720) * 2);
      const rc = new THREE.Raycaster();
      rc.setFromCamera(ndc, cam);
      const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -planeY);
      const out = new THREE.Vector3();
      return rc.ray.intersectPlane(pl, out) ? out : null;
    }

    function pointInPolyXZ(x, z, poly3D) {
      let inside = false;
      for (let i = 0, j = poly3D.length - 1; i < poly3D.length; j = i++) {
        const xi = poly3D[i].x, zi = poly3D[i].z;
        const xj = poly3D[j].x, zj = poly3D[j].z;
        const intersect = ((zi > z) !== (zj > z)) && (x < ((xj - xi) * (z - zi)) / ((zj - zi) || 1e-9) + xi);
        if (intersect) inside = !inside;
      }
      return inside;
    }

    function minDistToPolyEdgesXZ(x, z, poly3D) {
      let best = Infinity;
      for (let i = 0; i < poly3D.length; i++) {
        const a = poly3D[i], b = poly3D[(i + 1) % poly3D.length];
        const abx = b.x - a.x, abz = b.z - a.z;
        const lenSq = abx * abx + abz * abz || 1e-9;
        const t = Math.max(0, Math.min(1, ((x - a.x) * abx + (z - a.z) * abz) / lenSq));
        const px = a.x + abx * t, pz = a.z + abz * t;
        const d = Math.hypot(x - px, z - pz);
        if (d < best) best = d;
      }
      return best;
    }

    function polyBoundsXZ(poly3D) {
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity, cx = 0, cz = 0;
      for (let i = 0; i < poly3D.length; i++) {
        const p = poly3D[i];
        if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
        if (p.z < minZ) minZ = p.z; if (p.z > maxZ) maxZ = p.z;
        cx += p.x; cz += p.z;
      }
      const inv = 1 / Math.max(1, poly3D.length);
      return { minX, maxX, minZ, maxZ, cx: cx * inv, cz: cz * inv };
    }

    function getMaskPolyAtY(pObj, y) {
      if (!pObj || !pObj.floor || !pObj.ceil || pObj.floor.length !== pObj.ceil.length) {
        return pObj ? pObj.floor : [];
      }
      const fY = pObj.floorY ?? 0;
      const cY = pObj.projCeilY ?? (fY + 3.0);
      const t = clamp01((y - fY) / Math.max(0.01, cY - fY));
      const out = new Array(pObj.floor.length);
      for (let i = 0; i < pObj.floor.length; i++) {
        const a = pObj.floor[i], b = pObj.ceil[i];
        out[i] = { x: lerp(a.x, b.x, t), y: y, z: lerp(a.z, b.z, t) };
      }
      return out;
    }

    function closestPointOnPolyXZ(x, z, poly3D) {
      let bestDistSq = Infinity;
      let bestX = x, bestZ = z;
      for (let i = 0; i < poly3D.length; i++) {
        const a = poly3D[i], b = poly3D[(i + 1) % poly3D.length];
        const abx = b.x - a.x, abz = b.z - a.z;
        const lenSq = abx * abx + abz * abz || 1e-9;
        const t = Math.max(0, Math.min(1, ((x - a.x) * abx + (z - a.z) * abz) / lenSq));
        const px = a.x + abx * t, pz = a.z + abz * t;
        const dx = x - px, dz = z - pz;
        const dSq = dx * dx + dz * dz;
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestX = px;
          bestZ = pz;
        }
      }
      return { x: bestX, z: bestZ };
    }

    // ==================== BLOCK 1: ALPHA-CHANNEL CONTOUR EXTRACTION (PNG / CHROMAKEY / BRUSH) ====================
    function rdpSimplifyOpen(pts, eps) {
      if (pts.length <= 2) return pts.slice();
      const first = pts[0], last = pts[pts.length - 1];
      const dx = last.x - first.x, dy = last.y - first.y;
      const lenSq = dx * dx + dy * dy;
      let maxD = -1, maxIdx = 0;
      for (let i = 1; i < pts.length - 1; i++) {
        let d;
        if (lenSq < 1e-9) {
          d = Math.hypot(pts[i].x - first.x, pts[i].y - first.y);
        } else {
          const t = ((pts[i].x - first.x) * dx + (pts[i].y - first.y) * dy) / lenSq;
          const px = first.x + t * dx, py = first.y + t * dy;
          d = Math.hypot(pts[i].x - px, pts[i].y - py);
        }
        if (d > maxD) { maxD = d; maxIdx = i; }
      }
      if (maxD > eps) {
        const left = rdpSimplifyOpen(pts.slice(0, maxIdx + 1), eps);
        const right = rdpSimplifyOpen(pts.slice(maxIdx), eps);
        return left.slice(0, -1).concat(right);
      }
      return [first, last];
    }

    function rdpSimplifyClosed(loop, eps) {
      if (loop.length <= 4) return loop.slice();
      const p0 = loop[0];
      let farIdx = 1, farD = -1;
      for (let i = 1; i < loop.length; i++) {
        const d = (loop[i].x - p0.x) ** 2 + (loop[i].y - p0.y) ** 2;
        if (d > farD) { farD = d; farIdx = i; }
      }
      const part1 = rdpSimplifyOpen(loop.slice(0, farIdx + 1), eps);
      const part2 = rdpSimplifyOpen(loop.slice(farIdx).concat([p0]), eps);
      return part1.slice(0, -1).concat(part2.slice(0, -1));
    }

    function extractMaskContoursFromCanvas(maskCanvas) {
      if (!maskCanvas) return [];
      const W = 320, H = 180, SCALE = 4;
      const off = makeCanvas(W, H);
      const ctx = off.getContext("2d", { willReadFrequently: true });
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(maskCanvas, 0, 0, W, H);
      const data = ctx.getImageData(0, 0, W, H).data;

      const N = W * H;
      const isHole = new Uint8Array(N);
      for (let p = 0; p < N; p++) {
        isHole[p] = data[p * 4 + 3] < 128 ? 1 : 0;
      }

      // BFS from all 4 edges to mark outer transparent background
      const isOuter = new Uint8Array(N);
      const queue = new Int32Array(N);
      let head = 0, tail = 0;
      const enqOuter = (p) => {
        if (!isOuter[p] && isHole[p]) { isOuter[p] = 1; queue[tail++] = p; }
      };
      for (let x = 0; x < W; x++) { enqOuter(x); enqOuter((H - 1) * W + x); }
      for (let y = 1; y < H - 1; y++) { enqOuter(y * W); enqOuter(y * W + (W - 1)); }
      while (head < tail) {
        const p = queue[head++];
        const x = p % W, y = (p - x) / W;
        if (x > 0) enqOuter(p - 1);
        if (x < W - 1) enqOuter(p + 1);
        if (y > 0) enqOuter(p - W);
        if (y < H - 1) enqOuter(p + W);
      }

      // 4-connected components among internal holes
      const compId = new Int32Array(N);
      const components = [];
      let nextComp = 1;
      for (let p = 0; p < N; p++) {
        if (!isHole[p] || isOuter[p] || compId[p]) continue;
        const cid = nextComp++;
        head = 0; tail = 0;
        compId[p] = cid;
        queue[tail++] = p;
        const cells = [];
        while (head < tail) {
          const cur = queue[head++];
          cells.push(cur);
          const x = cur % W, y = (cur - x) / W;
          if (x > 0 && isHole[cur - 1] && !isOuter[cur - 1] && !compId[cur - 1]) { compId[cur - 1] = cid; queue[tail++] = cur - 1; }
          if (x < W - 1 && isHole[cur + 1] && !isOuter[cur + 1] && !compId[cur + 1]) { compId[cur + 1] = cid; queue[tail++] = cur + 1; }
          if (y > 0 && isHole[cur - W] && !isOuter[cur - W] && !compId[cur - W]) { compId[cur - W] = cid; queue[tail++] = cur - W; }
          if (y < H - 1 && isHole[cur + W] && !isOuter[cur + W] && !compId[cur + W]) { compId[cur + W] = cid; queue[tail++] = cur + W; }
        }
        if (cells.length >= 80) components.push({ cid, cells });
      }

      if (!components.length) return [];
      components.sort((a, b) => b.cells.length - a.cells.length);
      const topComps = components.slice(0, 4);

      const polygons = [];
      const keyOf = (vx, vy) => (vy << 10) | vx;

      for (const comp of topComps) {
        const cid = comp.cid;
        const edgeMap = new Map();
        const addEdge = (x0, y0, x1, y1) => {
          const k = keyOf(x0, y0);
          let arr = edgeMap.get(k);
          if (!arr) { arr = []; edgeMap.set(k, arr); }
          arr.push({ x: x1, y: y1, used: false });
        };

        for (let i = 0; i < comp.cells.length; i++) {
          const cur = comp.cells[i];
          const x = cur % W, y = (cur - x) / W;
          if (y === 0 || compId[cur - W] !== cid) addEdge(x, y, x + 1, y);
          if (x === W - 1 || compId[cur + 1] !== cid) addEdge(x + 1, y, x + 1, y + 1);
          if (y === H - 1 || compId[cur + W] !== cid) addEdge(x + 1, y + 1, x, y + 1);
          if (x === 0 || compId[cur - 1] !== cid) addEdge(x, y + 1, x, y);
        }

        let bestLoop = null;
        for (const [startKey, list] of edgeMap.entries()) {
          for (let ei = 0; ei < list.length; ei++) {
            const firstEdge = list[ei];
            if (firstEdge.used) continue;
            firstEdge.used = true;
            const startX = startKey & 1023, startY = startKey >> 10;
            const loop = [{ x: startX, y: startY }];
            let cx = firstEdge.x, cy = firstEdge.y;
            let guard = 0;
            while ((cx !== startX || cy !== startY) && guard < 20000) {
              guard++;
              loop.push({ x: cx, y: cy });
              const nextList = edgeMap.get(keyOf(cx, cy));
              if (!nextList) break;
              let picked = null;
              for (let j = 0; j < nextList.length; j++) {
                if (!nextList[j].used) { picked = nextList[j]; picked.used = true; break; }
              }
              if (!picked) break;
              cx = picked.x; cy = picked.y;
            }
            if (cx === startX && cy === startY && loop.length >= 4) {
              if (!bestLoop || loop.length > bestLoop.length) bestLoop = loop;
            }
          }
        }

        if (bestLoop && bestLoop.length >= 3) {
          const simplified = rdpSimplifyClosed(bestLoop, 1.6);
          if (simplified.length >= 3) {
            polygons.push(simplified.map((pt) => ({ x: pt.x * SCALE, y: pt.y * SCALE })));
          }
        }
      }
      return polygons;
    }


    function pullBodiesInsidePocket(pid) {
      if (!rapierReady) return;
      const list = pocketBodies[pid] || [];
      const cache = pocketWallCache[pid];
      const box = cfg.pockets[pid].box;
      const floorY = box.floorY || 0;
      const ceilY = floorY + (box.wallHeight || 2.65);
      let pulledIdx = 0;

      for (let i = 0; i < list.length; i++) {
        const b = list[i];
        if (!b.rb || b.frozenForExtract || b.isPinned) continue;
        const t = b.rb.translation();
        let nx = t.x, ny = t.y, nz = t.z;
        let moved = false;

        const r = b.rb.rotation();
        const uy = Math.abs(1 - 2 * (r.x * r.x + r.z * r.z));
        const bVert = uy < 0.6;
        const hh = getBodyHalfHeight(b.type, getBodyScale(b), bVert);
        const minBodyY = floorY + hh + 0.03;
        const maxBodyY = Math.max(minBodyY, ceilY - hh - 0.05);
        if (ny < minBodyY) { ny = minBodyY; moved = true; }
        else if (ny > maxBodyY) { ny = maxBodyY; moved = true; }

        if (cache && cache.mode === "mask" && cache.polys.length > 0) {
          const pIdx = (cache.polys.length >= 2 && b.comp === "right") ? 1 : 0;
          const pObj = cache.polys[Math.min(pIdx, cache.polys.length - 1)];
          const poly3D = getMaskPolyAtY(pObj, ny);
          if (!pointInPolyXZ(nx, nz, poly3D)) {
            const bnd = polyBoundsXZ(poly3D);
            nx = lerp(nx, bnd.cx, 0.55);
            nz = lerp(nz, bnd.cz, 0.55);
            if (!pointInPolyXZ(nx, nz, poly3D)) {
              const ang = pulledIdx * 2.399963229728653;
              const baseRad = Math.min(0.38, 0.08 + 0.065 * pulledIdx);
              let placed = false;
              for (const mult of [1.0, 0.6, 0.3]) {
                const cx = bnd.cx + Math.cos(ang) * baseRad * mult;
                const cz = bnd.cz + Math.sin(ang) * baseRad * mult;
                if (pointInPolyXZ(cx, cz, poly3D)) { nx = cx; nz = cz; placed = true; break; }
              }
              if (!placed) { nx = bnd.cx; nz = bnd.cz; }
              ny = Math.min(maxBodyY, Math.max(minBodyY, ny + pulledIdx * 0.14));
              pulledIdx++;
            }
            moved = true;
          }
          if (cfg.pockets[pid].useBackFloorWall && nz < box.minZ + 0.15) {
            nz = box.minZ + 0.22;
            moved = true;
          }
        } else {
          if (nx < box.minX + 0.15) { nx = box.minX + 0.28; moved = true; }
          if (nx > box.maxX - 0.15) { nx = box.maxX - 0.28; moved = true; }
          if (nz < box.minZ + 0.15) { nz = box.minZ + 0.28; moved = true; }
          if (nz > box.maxZ - 0.15) { nz = box.maxZ - 0.28; moved = true; }
        }

        if (moved) {
          b.rb.setTranslation({ x: nx, y: ny, z: nz }, true);
          b.rb.setLinvel({ x: 0, y: 0, z: 0 }, true);
        }
        // Update body collision groups in case mode switched between 1 and 2+ polygons
        if (b.collider) {
          b.collider.setCollisionGroups(getPocketCollisionGroupForComp(pid, b.comp));
        }
        b.rb.wakeUp();
      }
    }

    function rebuildPocketWalls(pid) {
      if (!threeReady || !rapierReady) return;
      const world = pocketWorlds[pid];
      if (!world) return;

      if (pocketWallRbs[pid]) {
        world.removeRigidBody(pocketWallRbs[pid]);
        pocketWallRbs[pid] = null;
      }

      const wallRb = world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
      pocketWallRbs[pid] = wallRb;

      const pCfg = cfg.pockets[pid];
      const box = pCfg.box;
      const floorY = box.floorY || 0;
      const wallH = box.wallHeight || 2.65;
      const slabThick = 1.20;

      // Solid thick floor & ceiling (group 0 -> collides with all)
      world.createCollider(
        RAPIER.ColliderDesc.cuboid(14, 0.5, 14)
          .setTranslation(0, floorY - 0.5, 0)
          .setFriction(0.65).setRestitution(0.06)
          .setCollisionGroups(CG_FLOOR),
        wallRb
      );
      world.createCollider(
        RAPIER.ColliderDesc.cuboid(14, 0.5, 14)
          .setTranslation(0, floorY + wallH + 0.5, 0)
          .setFriction(0.35).setRestitution(0.08)
          .setCollisionGroups(CG_FLOOR),
        wallRb
      );

      const ps = assetState.pockets[pid];
      const manualPolys = (pCfg.maskPolygons || []).filter((p) => Array.isArray(p) && p.length >= 3);
      let sourcePolys = [];
      const savedExtracted = (pCfg.extractedMaskContours || []).filter((p) => Array.isArray(p) && p.length >= 3);
      const getCachedContours = () => {
        if (!ps || !ps.generatedMaskCanvas) return [];
        return ps.extractedContoursCache || [];
      };
      if (pCfg.useMaskWalls) {
        if ((ps && ps.raw.insideMask) || (pCfg.maskStrokes && pCfg.maskStrokes.length > 0)) {
          sourcePolys = getCachedContours();
        } else if (manualPolys.length > 0) {
          sourcePolys = manualPolys;
        } else if (ps && ps.generatedMaskCanvas) {
          sourcePolys = getCachedContours();
        } else if (savedExtracted.length > 0) {
          sourcePolys = savedExtracted;
        }
      }

      if (pCfg.useMaskWalls && sourcePolys.length > 0) {
        // Sort polygons left-to-right by centroid X
        const sorted = sourcePolys
          .map((poly) => ({ poly, cx: polyCentroid2D(poly).x }))
          .sort((a, b) => a.cx - b.cx)
          .map((o) => o.poly);

        const tmpCam = new THREE.PerspectiveCamera(40, 1280 / 720, 0.1, 60);
        applyPocketCameraTo(tmpCam, pid);
        const projCeilY = Math.min(floorY + wallH, Math.max(floorY + 0.5, tmpCam.position.y - 1.2));

        const builtPolys = [];
        const useSplitGroups = sorted.length >= 2;

        sorted.forEach((rawPoly, pIdx) => {
          const offset2D = offsetPolygon2D(rawPoly, pCfg.maskWallInsetPx || 0);
          const floorPts = [];
          const ceilPts = [];
          let ok = true;
          for (let i = 0; i < offset2D.length; i++) {
            const fPt = projectStageToPlaneY(offset2D[i].x, offset2D[i].y, tmpCam, floorY);
            const cPt = projectStageToPlaneY(offset2D[i].x, offset2D[i].y, tmpCam, projCeilY);
            if (!fPt || !cPt) { ok = false; break; }
            floorPts.push(fPt);
            ceilPts.push(cPt);
          }
          if (!ok || floorPts.length < 3) return;

          const cGroup = useSplitGroups ? (pIdx === 0 ? CG_LEFT : CG_RIGHT) : CG_ALL;
          const n = floorPts.length;

          for (let i = 0; i < n; i++) {
            const j = (i + 1) % n;
            const A0 = floorPts[i], B0 = floorPts[j];
            const A1 = ceilPts[i], B1 = ceilPts[j];
            const ex = B0.x - A0.x, ez = B0.z - A0.z;
            const eLen = Math.hypot(ex, ez);
            if (eLen < 0.01) continue;

            // Verify 3D outward horizontal normal via 2D outward offset midpoint
            const pA = offset2D[i], pB = offset2D[j];
            const dx2 = pB.x - pA.x, dy2 = pB.y - pA.y;
            const l2 = Math.hypot(dx2, dy2) || 1;
            const out2X = (pA.x + pB.x) * 0.5 + (dy2 / l2) * 10;
            const out2Y = (pA.y + pB.y) * 0.5 + (-dx2 / l2) * 10;
            const out3 = projectStageToPlaneY(out2X, out2Y, tmpCam, floorY);

            let nx = -ez / eLen, nz = ex / eLen;
            if (out3) {
              const mx = (A0.x + B0.x) * 0.5, mz = (A0.z + B0.z) * 0.5;
              if ((out3.x - mx) * nx + (out3.z - mz) * nz < 0) {
                nx = -nx; nz = -nz;
              }
            }

            const ox = nx * slabThick, oz = nz * slabThick;
            const verts = new Float32Array([
              A0.x, A0.y, A0.z,
              B0.x, B0.y, B0.z,
              B1.x, B1.y, B1.z,
              A1.x, A1.y, A1.z,
              A0.x + ox, A0.y, A0.z + oz,
              B0.x + ox, B0.y, B0.z + oz,
              B1.x + ox, B1.y, B1.z + oz,
              A1.x + ox, A1.y, A1.z + oz
            ]);
            const colDesc = RAPIER.ColliderDesc.convexHull(verts);
            if (colDesc) {
              colDesc.setFriction(0.45).setRestitution(0.12).setCollisionGroups(cGroup);
              world.createCollider(colDesc, wallRb);
            }
            if (projCeilY < floorY + wallH - 0.05) {
              const topY = floorY + wallH;
              const extVerts = new Float32Array([
                A1.x, A1.y, A1.z,
                B1.x, B1.y, B1.z,
                B1.x, topY, B1.z,
                A1.x, topY, A1.z,
                A1.x + ox, A1.y, A1.z + oz,
                B1.x + ox, B1.y, B1.z + oz,
                B1.x + ox, topY, B1.z + oz,
                A1.x + ox, topY, A1.z + oz
              ]);
              const extDesc = RAPIER.ColliderDesc.convexHull(extVerts);
              if (extDesc) {
                extDesc.setFriction(0.45).setRestitution(0.12).setCollisionGroups(cGroup);
                world.createCollider(extDesc, wallRb);
              }
            }
          }

          builtPolys.push({ floor: floorPts, ceil: ceilPts, floorY, projCeilY, comp: useSplitGroups ? (pIdx === 0 ? "left" : "right") : "any" });
        });

        if (builtPolys.length > 0) {
          if (pCfg.useBackFloorWall) {
            world.createCollider(
              RAPIER.ColliderDesc.cuboid(8, wallH * 0.5, slabThick * 0.5)
                .setTranslation(0, floorY + wallH * 0.5, box.minZ - slabThick * 0.5)
                .setFriction(0.45).setRestitution(0.10)
                .setCollisionGroups(CG_FLOOR),
              wallRb
            );
          }
          pocketWallCache[pid] = { mode: "mask", polys: builtPolys };
          pullBodiesInsidePocket(pid);
          
          return;
        }
      }

      // Fallback: thick solid walls from cfg.pockets[pid].box + optional divider
      const w = box.maxX - box.minX, d = box.maxZ - box.minZ;
      const cx = (box.minX + box.maxX) * 0.5, cz = (box.minZ + box.maxZ) * 0.5;
      const hy = wallH * 0.5, cy = floorY + hy;
      const ht = slabThick * 0.5;

      const addWall = (hx, hy_, hz, tx, ty, tz, rotY = 0) => {
        const cd = RAPIER.ColliderDesc.cuboid(hx, hy_, hz)
          .setTranslation(tx, ty, tz)
          .setFriction(0.45).setRestitution(0.12)
          .setCollisionGroups(CG_FLOOR);
        if (Math.abs(rotY) > 1e-4) {
          cd.setRotation({ x: 0, y: Math.sin(rotY * 0.5), z: 0, w: Math.cos(rotY * 0.5) });
        }
        world.createCollider(cd, wallRb);
      };

      addWall(ht, hy, d * 0.5 + slabThick, box.minX - ht, cy, cz);
      addWall(ht, hy, d * 0.5 + slabThick, box.maxX + ht, cy, cz);
      addWall(w * 0.5 + slabThick, hy, ht, cx, cy, box.minZ - ht);
      addWall(w * 0.5 + slabThick, hy, ht, cx, cy, box.maxZ + ht);

      if (box.dividerEnabled) {
        const divRad = -((box.dividerAngleDeg || 0) * Math.PI) / 180;
        addWall((box.dividerThickness || 0.24) * 0.5, hy, d * 0.55, box.dividerX || 0, cy, cz, divRad);
      }

      pocketWallCache[pid] = { mode: "box", polys: [] };
      pullBodiesInsidePocket(pid);
      
    }

    function syncMedkitCamera() {
      if (!threeReady || !mkCamera) return;
      const tr = cfg.containers.medkit.tray;
      mkCamera.fov = tr.camFov;
      mkCamera.aspect = 760 / 520;
      mkCamera.updateProjectionMatrix();
      const pitchRad = (tr.camPitchDeg * Math.PI) / 180;
      mkCamera.position.set(tr.camOffsetX, Math.sin(pitchRad) * tr.camDist, tr.camOffsetY + Math.cos(pitchRad) * tr.camDist);
      mkCamera.lookAt(tr.camOffsetX, 0, tr.camOffsetY);
      mkCamera.updateMatrixWorld(true);
    }


    function pullMedkitBodiesInside() {
      if (!rapierReady) return;
      const tr = cfg.containers.medkit.tray;
      const floorY = tr.floorY || 0;
      const ceilY = floorY + (tr.wallHeight || 1.8);
      for (let i = 0; i < mkBodies.length; i++) {
        const b = mkBodies[i];
        if (!b.rb) continue;
        const t = b.rb.translation();
        const r = b.rb.rotation();
        const uy = Math.abs(1 - 2 * (r.x * r.x + r.z * r.z));
        const hh = getBodyHalfHeight(b.type, getBodyScale(b), uy < 0.6);
        let nx = t.x, ny = t.y, nz = t.z, moved = false;
        const minBodyY = floorY + hh + 0.03;
        const maxBodyY = Math.max(minBodyY, ceilY - hh - 0.05);
        if (ny < minBodyY) { ny = minBodyY; moved = true; }
        else if (ny > maxBodyY) { ny = maxBodyY; moved = true; }
        const margin = 0.14;
        const loX = Math.min((tr.minX + tr.maxX) * 0.5, tr.minX + margin);
        const hiX = Math.max((tr.minX + tr.maxX) * 0.5, tr.maxX - margin);
        const loZ = Math.min((tr.minZ + tr.maxZ) * 0.5, tr.minZ + margin);
        const hiZ = Math.max((tr.minZ + tr.maxZ) * 0.5, tr.maxZ - margin);
        if (nx < loX) { nx = loX; moved = true; }
        else if (nx > hiX) { nx = hiX; moved = true; }
        if (nz < loZ) { nz = loZ; moved = true; }
        else if (nz > hiZ) { nz = hiZ; moved = true; }
        if (moved) {
          b.rb.setTranslation({ x: nx, y: ny, z: nz }, true);
          b.rb.setLinvel({ x: 0, y: 0, z: 0 }, true);
        }
        b.rb.wakeUp();
      }
    }

    function buildMedkitTrayWalls() {
      if (!rapierReady || !medkitWorld) return;
      if (medkitWallRb) { medkitWorld.removeRigidBody(medkitWallRb); medkitWallRb = null; }
      medkitWallRb = medkitWorld.createRigidBody(RAPIER.RigidBodyDesc.fixed());
      const b = cfg.containers.medkit.tray;
      const floorY = b.floorY || 0;
      const wallH = b.wallHeight || 1.8;
      const w = Math.max(0.2, b.maxX - b.minX), d = Math.max(0.2, b.maxZ - b.minZ);
      const cx = (b.minX + b.maxX) * 0.5, cz = (b.minZ + b.maxZ) * 0.5;
      const hy = wallH * 0.5, cy = floorY + hy, ht = 0.35;

      const add = (hx, hy_, hz, tx, ty, tz, fr = 0.5) => {
        medkitWorld.createCollider(
          RAPIER.ColliderDesc.cuboid(hx, hy_, hz).setTranslation(tx, ty, tz).setFriction(fr).setRestitution(0.08),
          medkitWallRb
        );
      };
      add(6, 0.35, 6, 0, floorY - 0.35, 0, 0.68);
      add(6, 0.35, 6, 0, floorY + wallH + 0.35, 0, 0.35);
      add(ht, hy, d * 0.5 + 0.7, b.minX - ht, cy, cz, 0.45);
      add(ht, hy, d * 0.5 + 0.7, b.maxX + ht, cy, cz, 0.45);
      add(w * 0.5 + 0.7, hy, ht, cx, cy, b.minZ - ht, 0.45);
      add(w * 0.5 + 0.7, hy, ht, cx, cy, b.maxZ + ht, 0.45);
    }

    function getContainerTiltDeg(type) {
      if (type === "medkit_ai2") return 60;
      if (type === "notebook") return 72;
      if (type === "dice_box") return 58;
      return cfg.pocket3d.physics.containerTiltDeg || 78;
    }

    function stepRapierWorld(world, eventQueue, colliderMap, bodies, dtAccumObj, rawDt, pid = null) {
      if (!rapierReady || !world) return;
      dtAccumObj.acc += Math.min(0.033, rawDt);
      const stab = cfg.pocket3d.physics.uprightStability;
      const keepVert = cfg.pocket3d.physics.keepContainersVertical === true;
      const gFactor = Math.max(0.8, (cfg.pocket3d.physics.gravity || 18.0) / 18.0);
      const sqrtGFactor = Math.sqrt(gFactor);
      const wallCache = pid ? pocketWallCache[pid] : null;
      let steps = 0;

      while (dtAccumObj.acc >= FIXED_DT && steps < 3) {
        dtAccumObj.acc -= FIXED_DT;
        steps++;

        if (keepVert && tmpQTgt && tmpAxisX && tmpQCur && tmpQErr) {
          for (let i = 0; i < bodies.length; i++) {
            const b = bodies[i];
            if (b.frozenForExtract || b.isPinned || !b.rb || b.rb.isSleeping()) continue;
            if (b.type !== "notebook" && b.type !== "dice_box" && b.type !== "medkit_ai2") continue;
            tmpQTgt.setFromAxisAngle(tmpAxisX, (getContainerTiltDeg(b.type) * Math.PI) / 180);
            const r = b.rb.rotation();
            tmpQCur.set(r.x, r.y, r.z, r.w);
            tmpQErr.copy(tmpQTgt).multiply(tmpQCur.invert());
            if (tmpQErr.w < 0) {
              tmpQErr.x = -tmpQErr.x; tmpQErr.y = -tmpQErr.y; tmpQErr.z = -tmpQErr.z; tmpQErr.w = -tmpQErr.w;
            }
            const m = (ITEM_CATALOG[b.type] && ITEM_CATALOG[b.type].mass) || 1.0;
            const s = getBodyScale(b);
            const s2 = s * s;
            const k = m * 10.0 * s2 * gFactor;
            const d = m * 2.6 * s2 * sqrtGFactor;
            const av = b.rb.angvel();
            b.rb.applyTorqueImpulse({
              x: (tmpQErr.x * k - av.x * d) * FIXED_DT,
              y: (tmpQErr.y * k * 0.6 - av.y * d) * FIXED_DT,
              z: (tmpQErr.z * k - av.z * d) * FIXED_DT
            }, false);
          }
        }

        // Soft weighted-bottom restoring torque for upright cans (never wakes sleeping bodies!)
        if (stab > 0.005) {
          for (let i = 0; i < bodies.length; i++) {
            const b = bodies[i];
            if (b.frozenForExtract || b.isPinned || !b.rb || b.rb.isSleeping()) continue;
            const def = ITEM_CATALOG[b.type];
            if (def.shape !== "cyl") continue;
            const r = b.rb.rotation();
            // Local +Y rotated by quaternion r:
            const ux = 2 * (r.x * r.y - r.w * r.z);
            const uy = 1 - 2 * (r.x * r.x + r.z * r.z);
            const uz = 2 * (r.y * r.z + r.w * r.x);
            // Only apply gentle torque when leaning upright-ish; let fallen cans lie naturally
            if (uy > 0.25 && uy < 0.9995) {
              const av = b.rb.angvel();
              const k = stab * (def.mass || 1.0) * 3.2;
              const dampT = stab * (def.mass || 1.0) * 0.45;
              const tx = (-uz * k - av.x * dampT) * FIXED_DT;
              const tz = (ux * k - av.z * dampT) * FIXED_DT;
              b.rb.applyTorqueImpulse({ x: tx, y: 0, z: tz }, false);
            }
          }
        }

        world.step(eventQueue);

        // Hard mask boundary clamp so no body ever escapes pocket polygon
        if (wallCache && wallCache.mode === "mask" && wallCache.polys.length > 0) {
          for (let i = 0; i < bodies.length; i++) {
            const b = bodies[i];
            if (b.frozenForExtract || b.isPinned || !b.rb || b.rb.isSleeping()) continue;
            const pos = b.rb.translation();
            const pIdx = (wallCache.polys.length >= 2 && b.comp === "right") ? 1 : 0;
            const pObj = wallCache.polys[Math.min(pIdx, wallCache.polys.length - 1)];
            const polyAtY = getMaskPolyAtY(pObj, pos.y);
            if (polyAtY.length >= 3 && !pointInPolyXZ(pos.x, pos.z, polyAtY)) {
              const closest = closestPointOnPolyXZ(pos.x, pos.z, polyAtY);
              const bnd = polyBoundsXZ(polyAtY);
              const nx = lerp(closest.x, bnd.cx, 0.20);
              const nz = lerp(closest.z, bnd.cz, 0.20);
              b.rb.setTranslation({ x: nx, y: pos.y, z: nz }, false);
              const lv = b.rb.linvel();
              b.rb.setLinvel({ x: lv.x * 0.25, y: lv.y * 0.25, z: lv.z * 0.25 }, false);
            }
          }
        }

        // Collision audio events via EventQueue
        if (eventQueue) {
          eventQueue.drainCollisionEvents((h1, h2, started) => {
            if (!started) return;
            const b1 = colliderMap.get(h1);
            const b2 = colliderMap.get(h2);
            const primary = b1 || b2;
            if (!primary || !primary.rb) return;
            const v1 = b1 && b1.rb ? b1.rb.linvel() : { x: 0, y: 0, z: 0 };
            const v2 = b2 && b2.rb ? b2.rb.linvel() : { x: 0, y: 0, z: 0 };
            const relSpd = Math.hypot(v1.x - v2.x, v1.y - v2.y, v1.z - v2.z);
            if (relSpd > 0.85) {
              SoundFX.playImpact(primary.sound, Math.min(2.2, relSpd * 0.42));
            }
          });
        }

        // Soft sleep settling (zero micro-jitter) + speed cap
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          if (b.frozenForExtract || b.isPinned || !b.rb || b.rb.isSleeping()) continue;
          const lv = b.rb.linvel();
          const av = b.rb.angvel();
          const lSpd = Math.hypot(lv.x, lv.y, lv.z);
          const aSpd = Math.hypot(av.x, av.y, av.z);
          if (lSpd < 0.05 && aSpd < 0.08) {
            b.calmTimer = (b.calmTimer || 0) + FIXED_DT;
            if (b.calmTimer >= 0.35) {
              b.rb.setLinvel({ x: 0, y: 0, z: 0 }, false);
              b.rb.setAngvel({ x: 0, y: 0, z: 0 }, false);
              b.rb.sleep();
              b.calmTimer = 0;
            }
          } else {
            b.calmTimer = 0;
            if (lSpd > 14.0) {
              const k = 14.0 / lSpd;
              b.rb.setLinvel({ x: lv.x * k, y: lv.y * k, z: lv.z * k }, false);
            }
            if (aSpd > 18.0) {
              const k = 18.0 / aSpd;
              b.rb.setAngvel({ x: av.x * k, y: av.y * k, z: av.z * k }, false);
            }
          }
        }
      }

      // Sync visual meshes 1:1 from Rapier translation & full 3D quaternion
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (!b.frozenForExtract) syncBodyMesh(b);
      }
    }

    function syncBodyMesh(b) {
      if (!b || !b.mesh) return;
      const s = getBodyScale(b);
      b.mesh.scale.setScalar(s);
      if (rapierReady && b.rb) {
        const t = b.rb.translation();
        const r = b.rb.rotation();
        b.mesh.position.set(t.x, t.y, t.z);
        b.mesh.quaternion.set(r.x, r.y, r.z, r.w);
      }
    }

    function pickPointInPolyXZ(poly3D, margin = 0.25, minZLimit = -Infinity) {
      const bnd = polyBoundsXZ(poly3D);
      const effMinZ = Math.max(bnd.minZ + margin * 0.5, minZLimit);
      const zLo = Math.min(effMinZ, bnd.maxZ - 0.05);
      for (let tries = 0; tries < 32; tries++) {
        const tx = lerp(bnd.minX + margin * 0.5, bnd.maxX - margin * 0.5, Math.random());
        const tz = lerp(zLo, bnd.maxZ - margin * 0.5, Math.random());
        if (tz >= minZLimit && pointInPolyXZ(tx, tz, poly3D) && minDistToPolyEdgesXZ(tx, tz, poly3D) >= margin) {
          return { x: tx, z: tz };
        }
      }
      for (let tries = 0; tries < 22; tries++) {
        const tx = lerp(bnd.minX, bnd.maxX, Math.random());
        const tz = lerp(Math.min(Math.max(bnd.minZ, minZLimit), bnd.maxZ), bnd.maxZ, Math.random());
        if (pointInPolyXZ(tx, tz, poly3D)) return { x: tx, z: Math.max(tz, minZLimit) };
      }
      return { x: bnd.cx, z: Math.max(bnd.cz, minZLimit) };
    }

    function getBodyHalfHeight(type, s, isVertical = false) {
      const def = ITEM_CATALOG[type];
      if (!def) return 0.25 * s;
      if (def.shape === "cyl") return def.h * 0.5 * s;
      if (def.shape === "potato") return def.r * 1.05 * s;
      if (def.shape === "capsule") return def.r * s;
      if (def.shape === "pill") return 0.04 * s;
      if (isVertical && (type === "medkit_ai2" || type === "notebook" || type === "dice_box")) {
        const rad = (getContainerTiltDeg(type) * Math.PI) / 180;
        return (def.hy * Math.abs(Math.cos(rad)) + def.hz * Math.abs(Math.sin(rad))) * s;
      }
      return (isVertical ? def.hz : def.hy) * s;
    }

    function computeTopOfPileY(targetList, comp, box, hasSplit) {
      let topY = box.floorY || 0;
      if (!targetList || !targetList.length) return topY;
      for (let i = 0; i < targetList.length; i++) {
        const b = targetList[i];
        if (!b || !b.rb || b.frozenForExtract) continue;
        if (hasSplit && b.comp !== comp) continue;
        const pos = b.rb.translation();
        const r = b.rb.rotation();
        const uy = Math.abs(1 - 2 * (r.x * r.x + r.z * r.z));
        const bVert = uy < 0.6;
        const hh = getBodyHalfHeight(b.type, getBodyScale(b), bVert);
        if (pos.y + hh > topY) topY = pos.y + hh;
      }
      return topY;
    }

    const PINNED_CONTAINER_POSES = {
      medkit_ai2: { screenX: 560, screenY: 392, liftY: 0.72, rotXDeg: 17, rotYDeg: 0, rotZDeg: 0 },
      notebook:   { screenX: 642, screenY: 448, liftY: 1.05, rotXDeg: 52, rotYDeg: 0, rotZDeg: 0 },
      dice_box:   { screenX: 638, screenY: 425, liftY: 0.62, rotXDeg: 22, rotYDeg: 0, rotZDeg: 0 }
    };

    let lastRapierNotReadyToastTs = 0;
    function spawnItem(type, customPos = null, targetPid = null, inMedkitTray = false) {
      if (!threeReady || !rapierReady) {
        const now = Date.now();
        if (now - lastRapierNotReadyToastTs > 1500) {
          lastRapierNotReadyToastTs = now;
          showToast("3D/Rapier ещё не загружен");
        }
        return null;
      }
      const def = ITEM_CATALOG[type];
      if (!def) return null;
      const pid = targetPid || appState.activePocket;
      const targetScene = inMedkitTray ? mkScene : scene;
      const targetWorld = inMedkitTray ? medkitWorld : pocketWorlds[pid];
      const targetMap = inMedkitTray ? medkitColliderMap : pocketColliderMaps[pid];
      const targetList = inMedkitTray ? mkBodies : pocketBodies[pid];
      const box = inMedkitTray ? cfg.containers.medkit.tray : cfg.pockets[pid].box;
      if (!targetWorld) return null;

      const cache = inMedkitTray ? null : pocketWallCache[pid];
      const hasSplitPolys = cache && cache.mode === "mask" && cache.polys.length >= 2;
      const hasSplit = Boolean(hasSplitPolys || box.dividerEnabled);
      const comp = hasSplit ? (def.comp === "right" ? "right" : "left") : "any";
      const s = cfg.pocket3d.itemScales[def.scaleKey] || 1.0;
      const pinnedSpec = (!inMedkitTray && PINNED_CONTAINER_POSES[type]) ? PINNED_CONTAINER_POSES[type] : null;
      const willBeVertical = !inMedkitTray && !pinnedSpec && ["notebook", "dice_box", "medkit_ai2"].includes(type) && cfg.pocket3d.physics.keepContainersVertical === true;
      const id = nextBodyId++;
      const mesh = buildItemMesh(type, id);
      mesh.userData.bodyId = id;
      mesh.traverse((ch) => { ch.userData.bodyId = id; });
      if (inMedkitTray || pid === appState.activePocket) targetScene.add(mesh);

      let x, y, z, q;
      if (pinnedSpec && !customPos) {
        const tmpCam = new THREE.PerspectiveCamera(40, 1280 / 720, 0.1, 60);
        applyPocketCameraTo(tmpCam, pid);
        const planeY = (box.floorY || 0) + pinnedSpec.liftY;
        const pt = projectStageToPlaneY(pinnedSpec.screenX, pinnedSpec.screenY, tmpCam, planeY);
        x = pt ? pt.x : 0;
        y = planeY;
        z = pt ? pt.z : 0;
        q = new THREE.Quaternion().setFromEuler(new THREE.Euler(
          (pinnedSpec.rotXDeg * Math.PI) / 180,
          (pinnedSpec.rotYDeg * Math.PI) / 180,
          (pinnedSpec.rotZDeg * Math.PI) / 180
        ));
      } else {
        let spawnPoly3D = null, spawnMargin = 0.25, spawnMinZLim = -Infinity;
        if (customPos) {
          x = customPos.x; y = customPos.y; z = customPos.z;
        } else {
          const topY = computeTopOfPileY(targetList, comp, box, hasSplit);
          const myHalfH = getBodyHalfHeight(type, s, willBeVertical);
          const ceilY = (box.floorY || 0) + (box.wallHeight || 2.65);
          const desiredY = Math.max((box.floorY || 0) + myHalfH + 0.25, topY + myHalfH + 0.18 + Math.random() * 0.16);
          const minSafeY = (box.floorY || 0) + myHalfH + 0.06;
          const maxSafeY = Math.max(minSafeY, ceilY - myHalfH - 0.12);
          y = Math.max(minSafeY, Math.min(maxSafeY, desiredY));

          if (cache && cache.mode === "mask" && cache.polys.length > 0) {
            const pIdx = (hasSplitPolys && comp === "right") ? 1 : 0;
            const pObj = cache.polys[Math.min(pIdx, cache.polys.length - 1)];
            spawnPoly3D = getMaskPolyAtY(pObj, y);
            spawnMargin = def.shape === "capsule" ? Math.max(def.r * s, def.halfLen * s * 0.65) : Math.min(0.45, (def.r || def.hx || 0.3) * s);
            spawnMinZLim = cfg.pockets[pid].useBackFloorWall ? (box.minZ + 0.15 + spawnMargin * 0.5) : -Infinity;
            const pt = pickPointInPolyXZ(spawnPoly3D, spawnMargin, spawnMinZLim);
            x = pt.x; z = pt.z;
          } else {
            const halfW = Math.max(0.02, (box.maxX - box.minX) * 0.5);
            const halfD = Math.max(0.02, (box.maxZ - box.minZ) * 0.5);
            const rawMarginX = def.shape === "capsule" ? Math.max(def.r * s, def.halfLen * s * 0.75) : 0.4;
            const effMarginX = Math.min(rawMarginX, halfW * 0.85);
            const effMarginZ = Math.min(0.35, halfD * 0.85);
            const cx = (box.minX + box.maxX) * 0.5;
            const cz = (box.minZ + box.maxZ) * 0.5;
            let loX = Math.min(cx, box.minX + effMarginX);
            let hiX = Math.max(cx, box.maxX - effMarginX);
            if (box.dividerEnabled) {
              const halfTh = (box.dividerThickness || 0.24) * 0.5;
              if (comp === "left") {
                const limHi = (box.dividerX || 0) - halfTh - effMarginX;
                hiX = Math.max(box.minX, Math.min(hiX, limHi));
                if (loX > hiX) loX = hiX = (box.minX + Math.max(box.minX, (box.dividerX || 0) - halfTh)) * 0.5;
              } else {
                const limLo = (box.dividerX || 0) + halfTh + effMarginX;
                loX = Math.min(box.maxX, Math.max(loX, limLo));
                if (loX > hiX) loX = hiX = (Math.min(box.maxX, (box.dividerX || 0) + halfTh) + box.maxX) * 0.5;
              }
            }
            const loZ = Math.min(cz, box.minZ + effMarginZ);
            const hiZ = Math.max(cz, box.maxZ - effMarginZ);
            x = lerp(loX, hiX, Math.random());
            z = lerp(loZ, hiZ, Math.random());
          }

          if (pid === "meds" && !inMedkitTray && !pinnedSpec && !customPos) {
            const pinnedMedkit = targetList.find((it) => it.isPinned && it.rb);
            if (pinnedMedkit) {
              const mp = pinnedMedkit.rb.translation();
              let okClear = Math.abs(x - mp.x) >= 1.55 || Math.abs(z - mp.z) >= 1.55;
              if (!okClear && spawnPoly3D && spawnPoly3D.length >= 3) {
                for (let tries = 0; tries < 24; tries++) {
                  const pt = pickPointInPolyXZ(spawnPoly3D, spawnMargin, spawnMinZLim);
                  if (Math.abs(pt.x - mp.x) >= 1.55 || Math.abs(pt.z - mp.z) >= 1.55) {
                    x = pt.x; z = pt.z; okClear = true; break;
                  }
                }
              }
              if (!okClear) {
                x = mp.x + 1.85;
                z = mp.z;
                if (spawnPoly3D && spawnPoly3D.length >= 3 && !pointInPolyXZ(x, z, spawnPoly3D)) {
                  const cl = closestPointOnPolyXZ(x, z, spawnPoly3D);
                  x = cl.x; z = cl.z;
                }
              }
            }
          }
        }

        if (willBeVertical) {
          const tiltRad = (getContainerTiltDeg(type) * Math.PI) / 180;
          q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), tiltRad);
        } else {
          const initYaw = ["kerosene", "alcohol", "iodine", "valerian", "medkit_ai2", "notebook", "dice_box", "coffee", "admin_pills"].includes(type)
            ? (Math.random() - 0.5) * 0.5
            : (def.shape === "capsule" ? (Math.random() - 0.5) * 0.5 : Math.random() * Math.PI * 2);
          q = def.shape === "potato"
            ? new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6))
            : new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), initYaw);
        }
      }

      let rbDesc;
      if (pinnedSpec) {
        rbDesc = RAPIER.RigidBodyDesc.fixed()
          .setTranslation(x, y, z)
          .setRotation({ x: q.x, y: q.y, z: q.z, w: q.w });
      } else {
        const { linDamp, angDamp } = getDampingForType(type);
        rbDesc = RAPIER.RigidBodyDesc.dynamic()
          .setTranslation(x, y, z)
          .setRotation({ x: q.x, y: q.y, z: q.z, w: q.w })
          .setCanSleep(true)
          .setCcdEnabled(true)
          .setLinearDamping(linDamp)
          .setAngularDamping(angDamp);
      }
      const rb = targetWorld.createRigidBody(rbDesc);

      const cGroup = inMedkitTray ? CG_ALL : getPocketCollisionGroupForComp(pid, comp);
      const colDesc = createItemColliderDesc(type, s, mesh.userData.hullPoints, cGroup);
      const collider = targetWorld.createCollider(colDesc, rb);

      const b = {
        id, type, name: def.name, comp, sound: def.sound, mesh, rb, collider,
        isPinned: Boolean(pinnedSpec),
        calmTimer: 0, frozenForExtract: false, extractOrigPos: null, extractOrigRot: null
      };
      targetMap.set(collider.handle, b);
      syncBodyMesh(b);
      targetList.push(b);
      wakeAllBodies(targetList);
      
      renderAll3DOnce();
      return b;
    }

    function removeBodyFromList(list, idx, world, colliderMap) {
      const [removed] = list.splice(idx, 1);
      if (!removed) return null;
      if (removed._highlightTimer) {
        clearTimeout(removed._highlightTimer);
        removed._highlightTimer = null;
      }
      if (removed.mesh) {
        const geoms = new Set();
        removed.mesh.traverse((ch) => {
          if (ch.isMesh) {
            if (ch.userData && ch.userData.__origMat && ch.material && ch.material !== ch.userData.__origMat) {
              const oldClone = ch.material;
              ch.material = ch.userData.__origMat;
              if (typeof oldClone.dispose === "function") oldClone.dispose();
            }
            if (ch.geometry) geoms.add(ch.geometry);
          }
        });
        if (removed.mesh.parent) removed.mesh.parent.remove(removed.mesh);
        geoms.forEach((g) => { if (typeof g.dispose === "function") g.dispose(); });
      }
      if (removed.collider && colliderMap) colliderMap.delete(removed.collider.handle);
      if (rapierReady && world && removed.rb) world.removeRigidBody(removed.rb);
      return removed;
    }

    function clearPocketItems(pid = appState.activePocket) {
      const list = pocketBodies[pid];
      const world = pocketWorlds[pid];
      const cmap = pocketColliderMaps[pid];
      while (list.length > 0) removeBodyFromList(list, list.length - 1, world, cmap);
      selectedBodyId = null; hideInspectCard(); 
      renderAll3DOnce();
    }

    function clearMedkitItems() {
      while (mkBodies.length > 0) removeBodyFromList(mkBodies, mkBodies.length - 1, medkitWorld, medkitColliderMap);
      if (selectedBodySource === "medkit") hideInspectCard();
      if (mkRenderer && mkScene && mkCamera) mkRenderer.render(mkScene, mkCamera);
    }


    function applyJoltToItems(list, strength = 2.2) {
      if (!threeReady || !rapierReady || !list || strength <= 0.01) return;
      const s = Math.min(4.5, strength);
      wakeAllBodies(list);
      list.forEach((b) => {
        if (!b.rb || b.frozenForExtract || b.isPinned) return;
        const m = ITEM_CATALOG[b.type].mass || 1.0;
        b.rb.applyImpulse({
          x: (Math.random() - 0.5) * s * 1.45 * m,
          y: (0.28 + Math.random() * 0.65) * s * 0.85 * m,
          z: (Math.random() - 0.5) * s * 1.45 * m
        }, true);
        b.rb.applyTorqueImpulse({
          x: (Math.random() - 0.5) * s * 0.35 * m,
          y: (Math.random() - 0.5) * s * 0.55 * m,
          z: (Math.random() - 0.5) * s * 0.35 * m
        }, true);
      });
      SoundFX.playCanvasRustle(0.45, false);
    }

    function swapActivePocket3DScene(newPid) {
      if (!threeReady || !scene) return;
      for (const pid of POCKET_ORDER) {
        for (const b of pocketBodies[pid]) {
          if (pid === newPid) { if (b.mesh.parent !== scene) scene.add(b.mesh); }
          else { if (b.mesh.parent === scene) scene.remove(b.mesh); }
        }
      }
      syncThreeCamera();
      
      
      renderAll3DOnce();
    }

    function syncThreeCamera() {
      if (!threeReady || !camera) return;
      applyPocketCameraTo(camera, appState.activePocket);
    }



  function ensureMedkitRenderer() {
    if (mkRenderer || !threeReady || !THREE || !dom || !dom.medkitCanvas) return mkRenderer;
    const pr = IS_MOBILE ? Math.min(window.devicePixelRatio || 1, 1.5) : Math.min(window.devicePixelRatio || 1, 2);
    mkRenderer = new THREE.WebGLRenderer({ canvas: dom.medkitCanvas, alpha: true, antialias: true });
    mkRenderer.setSize(760, 520, false);
    mkRenderer.setPixelRatio(pr);
    mkRenderer.outputColorSpace = THREE.SRGBColorSpace;
    mkNeedsRender = true;
    return mkRenderer;
  }

  function hasAwakeBody(list) {
    if (!list || !rapierReady) return false;
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (b && (b.frozenForExtract || (b.rb && !b.rb.isSleeping()))) return true;
    }
    return false;
  }

  function renderAll3DOnce() {
    pocketNeedsRender = true;
    if (threeReady && renderer && scene && camera) {
      renderer.render(scene, camera);
      pocketNeedsRender = false;
    }
  }

  function threeLoop(now) {
    if (!threeReady || !isOpenFlag || appState.phase !== "open_top") {
      threeRafId = null;
      return;
    }
    threeRafId = requestAnimationFrame(threeLoop);
    const rawDt = Math.min(0.05, Math.max(0.001, (now - lastThreeTime) / 1000));
    lastThreeTime = now;

    const pid = appState.activePocket;
    const list = pocketBodies[pid];
    const awake = hasAwakeBody(list);
    if (awake && rapierReady && pocketWorlds[pid]) {
      stepRapierWorld(pocketWorlds[pid], pocketEventQueues[pid], pocketColliderMaps[pid], list, pocketAccum, rawDt, pid);
      pocketNeedsRender = true;
    }
    if (pocketNeedsRender) {
      renderer.render(scene, camera);
      pocketNeedsRender = false;
    }
  }

  function startThreeLoop() {
    if (!threeReady || !isOpenFlag) return;
    if (threeRafId) cancelAnimationFrame(threeRafId);
    lastThreeTime = performance.now();
    pocketAccum.acc = 0;
    pocketNeedsRender = true;
    threeRafId = requestAnimationFrame(threeLoop);
  }

  function stopThreeLoop() {
    if (threeRafId) {
      cancelAnimationFrame(threeRafId);
      threeRafId = null;
    }
  }

  function startMedkit3DLoop() {
    if (!threeReady || !isOpenFlag) return;
    ensureMedkitRenderer();
    if (!mkRenderer) return;
    if (mkRafId) cancelAnimationFrame(mkRafId);
    let lastT = performance.now();
    medkitAccum.acc = 0;
    mkNeedsRender = true;
    const tick = (now) => {
      if (!isOpenFlag || appState.phase !== "container" || appState.activeContainer !== "medkit" || !appState.containerOpen) {
        mkRafId = null;
        return;
      }
      mkRafId = requestAnimationFrame(tick);
      const rawDt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      const awake = hasAwakeBody(mkBodies);
      if (awake && rapierReady && medkitWorld) {
        stepRapierWorld(medkitWorld, medkitEventQueue, medkitColliderMap, mkBodies, medkitAccum, rawDt, null);
        mkNeedsRender = true;
      }
      if (mkNeedsRender) {
        mkRenderer.render(mkScene, mkCamera);
        mkNeedsRender = false;
      }
    };
    mkRafId = requestAnimationFrame(tick);
  }

  function stopMedkit3DLoop() {
    if (mkRafId) {
      cancelAnimationFrame(mkRafId);
      mkRafId = null;
    }
  }

  function ensureThreeEngine() {
    if (threeReady) return Promise.resolve(true);
    if (threeInitPromise) return threeInitPromise;

    threeInitPromise = (async () => {
      try {
        THREE = await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
      } catch (err) {
        console.warn("[BackpackModule] Failed to load Three.js:", err);
        return false;
      }

      try {
        let mod = null;
        try {
          mod = await import("https://cdn.jsdelivr.net/npm/@dimforge/rapier3d-compat@0.12.0/+esm");
        } catch (e1) {
          mod = await import("https://esm.sh/@dimforge/rapier3d-compat@0.12.0");
        }
        const rapierApi = (mod && typeof mod.init === "function") ? mod : (mod && mod.default ? mod.default : null);
        if (rapierApi && typeof rapierApi.init === "function") {
          await rapierApi.init();
          RAPIER = rapierApi;
          rapierReady = true;
        }
      } catch (err) {
        console.warn("[BackpackModule] Failed to load Rapier3D:", err);
        rapierReady = false;
      }

      const pr = IS_MOBILE ? Math.min(window.devicePixelRatio || 1, 1.5) : Math.min(window.devicePixelRatio || 1, 2);
      const shadowSize = IS_MOBILE ? 512 : 1024;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(pr);
      renderer.setSize(1280, 720, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      dom.threeHost.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(40, 1280 / 720, 0.1, 60);
      scene.add(new THREE.HemisphereLight(0xf6ead6, 0x261f18, 0.85));
      const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.02);
      keyLight.position.set(2.5, 11.5, 3.2);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(shadowSize, shadowSize);
      keyLight.shadow.camera.near = 2;
      keyLight.shadow.camera.far = 24;
      keyLight.shadow.camera.left = -5.5;
      keyLight.shadow.camera.right = 5.5;
      keyLight.shadow.camera.top = 5.5;
      keyLight.shadow.camera.bottom = -5.5;
      keyLight.shadow.bias = -0.0012;
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0xc8d8e8, 0.38);
      rimLight.position.set(-4.5, 6.0, -4.0);
      scene.add(rimLight);

      const shadowFloor = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.ShadowMaterial({ opacity: 0.38 }));
      shadowFloor.rotation.x = -Math.PI / 2;
      shadowFloor.receiveShadow = true;
      scene.add(shadowFloor);

      // Medkit tray scene (WebGLRenderer created lazily on first AI-2 lid open)
      mkScene = new THREE.Scene();
      mkCamera = new THREE.PerspectiveCamera(36, 760 / 520, 0.1, 30);
      mkScene.add(new THREE.HemisphereLight(0xf6ead6, 0x261f18, 0.85));
      const mkDir = new THREE.DirectionalLight(0xfff1dc, 0.95);
      mkDir.position.set(1.5, 6.0, 1.8);
      mkScene.add(mkDir);

      // Materials
      texStore.trim1 = makeSafeTexture(assetState.trim1Source, true);
      texStore.trim2 = makeSafeTexture(assetState.trim2Source, true);
      texStore.trim3 = assetState.trim3Source ? makeSafeTexture(assetState.trim3Source, true) : null;
      const { colC: initPotColC, bumpC: initPotBumpC } = buildPotatoTextures(assetState.trim1Source);
      texStore.potatoColor = makeSafeTexture(initPotColC, true);
      texStore.potatoColor.wrapS = THREE.RepeatWrapping; texStore.potatoColor.wrapT = THREE.ClampToEdgeWrapping;
      texStore.potatoBump = makeSafeTexture(initPotBumpC, false);
      texStore.potatoBump.wrapS = THREE.RepeatWrapping; texStore.potatoBump.wrapT = THREE.ClampToEdgeWrapping;
      texStore.medkitClosed = makeSafeTexture(assetState.raw.medkitClosed || buildPlaceholderContainer("medkitClosed"), true);
      texStore.notebookCover = makeSafeTexture(assetState.raw.notebookCover || buildPlaceholderContainer("notebookCover"), true);
      texStore.diceBoxClosed = makeSafeTexture(assetState.raw.diceBoxClosed || buildPlaceholderContainer("diceBoxClosed"), true);
      texStore.adminPills = makeSafeTexture(assetState.raw.adminPillsTex || buildPlaceholderContainer("adminPillsTex"), true);

      mats.trim1 = new THREE.MeshStandardMaterial({ map: texStore.trim1, roughness: 0.82, metalness: 0.04 });
      mats.trim1Metal = new THREE.MeshStandardMaterial({ map: texStore.trim1, roughness: 0.62, metalness: 0.08 });
      mats.trim2 = new THREE.MeshStandardMaterial({ map: texStore.trim2, roughness: 0.78, metalness: 0.04 });
      mats.trim3 = new THREE.MeshStandardMaterial({ map: texStore.trim3, color: 0xffffff, roughness: 0.78, metalness: 0.04 });
      mats.glass = new THREE.MeshStandardMaterial({ map: texStore.trim2, roughness: 0.28, metalness: 0.06 });
      mats.darkRim = new THREE.MeshStandardMaterial({ color: 0x73706a, roughness: 0.48, metalness: 0.32 });
      mats.wick = new THREE.MeshStandardMaterial({ color: 0x12100e, roughness: 0.96 });
      mats.candleBurnt = new THREE.MeshStandardMaterial({ color: 0x6b4b32, roughness: 0.92, transparent: true, opacity: 0.72 });
      mats.outline = new THREE.MeshBasicMaterial({ color: 0x0b0a09, side: THREE.BackSide });

      const potTints = [0xffffff, 0xe8d8bf, 0xd6c09e, 0xc8af8a];
      mats.potato = potTints.map((hex) => new THREE.MeshStandardMaterial({
        map: texStore.potatoColor, bumpMap: texStore.potatoBump, bumpScale: 0.028,
        roughness: 0.92, metalness: 0.02, color: hex
      }));
      mats.candle = new THREE.MeshStandardMaterial({
        color: getWaxToneHex(cfg.assets.candleLook.tone),
        roughness: cfg.assets.candleLook.roughness, metalness: 0.02,
        bumpScale: cfg.assets.candleLook.bumpScale
      });

      mats.medkitTop = new THREE.MeshStandardMaterial({ map: texStore.medkitClosed, roughness: 0.45, metalness: 0.05 });
      mats.medkitSide = new THREE.MeshStandardMaterial({ color: 0xd96422, roughness: 0.48, metalness: 0.04 });
      mats.notebookTop = new THREE.MeshStandardMaterial({ map: texStore.notebookCover, roughness: 0.82 });
      mats.notebookSpine = new THREE.MeshStandardMaterial({ color: 0x1c1a18, roughness: 0.82 });
      mats.notebookPages = new THREE.MeshStandardMaterial({ color: 0xd9cfb4, roughness: 0.9 });
      mats.notePaper = new THREE.MeshStandardMaterial({ color: 0xddd2b6, roughness: 0.92 });
      mats.coffeeSide = new THREE.MeshStandardMaterial({ color: 0x9f7a52, roughness: 0.88 });
      mats.diceBoxTop = new THREE.MeshStandardMaterial({ map: texStore.diceBoxClosed, roughness: 0.72 });
      mats.diceBoxWood = new THREE.MeshStandardMaterial({ color: 0x4b2f1a, roughness: 0.78 });
      mats.adminPills = new THREE.MeshStandardMaterial({ map: texStore.adminPills, roughness: 0.85 });

      raycaster = new THREE.Raycaster();
      pointerNDC = new THREE.Vector2();
      floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      hitPoint = new THREE.Vector3();
      tmpAxis = new THREE.Vector3();
      tmpDeltaQ = new THREE.Quaternion();
      tmpAxisX = new THREE.Vector3(1, 0, 0);
      tmpQTgt = new THREE.Quaternion();
      tmpQCur = new THREE.Quaternion();
      tmpQErr = new THREE.Quaternion();

      threeReady = true;
      rebuildCandleMaterials();

      if (rapierReady) {
        const g = cfg.pocket3d.physics.gravity;
        for (const pid of POCKET_ORDER) {
          pocketWorlds[pid] = new RAPIER.World({ x: 0, y: -g, z: 0 });
          configureWorldSolver(pocketWorlds[pid]);
          pocketEventQueues[pid] = new RAPIER.EventQueue(true);
          rebuildPocketWalls(pid);
        }
        medkitWorld = new RAPIER.World({ x: 0, y: -g, z: 0 });
        configureWorldSolver(medkitWorld);
        medkitEventQueue = new RAPIER.EventQueue(true);
        buildMedkitTrayWalls();
      }

      syncThreeCamera();
      syncMedkitCamera();
      syncInventory();
      swapActivePocket3DScene(appState.activePocket);
      if (isOpenFlag && appState.phase === "open_top") startThreeLoop();
      return true;
    })();

    return threeInitPromise;
  }

  /* ==================== INVENTORY SYNCHRONIZATION ==================== */
  function readInventoryState() {
    if (bridge && typeof bridge.getInventoryState === "function") {
      try {
        return bridge.getInventoryState() || {};
      } catch (e) {
        console.warn("[BackpackModule] getInventoryState error:", e);
      }
    }
    return {};
  }

  function reconcileSimpleType(pid, type, desiredCount, inMedkitTray = false) {
    const list = inMedkitTray ? mkBodies : pocketBodies[pid];
    const world = inMedkitTray ? medkitWorld : pocketWorlds[pid];
    const cmap = inMedkitTray ? medkitColliderMap : pocketColliderMaps[pid];
    const target = Math.max(0, Math.floor(Number(desiredCount) || 0));

    const matchingIdxs = [];
    for (let i = 0; i < list.length; i++) {
      if (list[i].type === type) matchingIdxs.push(i);
    }

    if (matchingIdxs.length > target) {
      // Remove excess from the end
      for (let k = matchingIdxs.length - 1; k >= target; k--) {
        removeBodyFromList(list, matchingIdxs[k], world, cmap);
      }
      if (inMedkitTray) mkNeedsRender = true;
      else pocketNeedsRender = true;
    } else if (matchingIdxs.length < target) {
      const toAdd = target - matchingIdxs.length;
      for (let k = 0; k < toAdd; k++) {
        spawnItem(type, null, pid, inMedkitTray);
      }
    }
  }

  function reconcileNotes(inv) {
    const pid = "notes";
    const list = pocketBodies[pid];
    const world = pocketWorlds[pid];
    const cmap = pocketColliderMaps[pid];

    const desiredDocs = [];
    if (inv.hasBrochure1) desiredDocs.push({ part: 1, title: "Памятка ГО (часть 1)" });
    if (inv.hasBrochure2) desiredDocs.push({ part: 2, title: "Памятка ГО (часть 2)" });
    if (inv.hasDiceRules) desiredDocs.push({ part: "dice", title: "Правила игры «Очко»" });

    // Remove notes whose docPart is no longer present
    for (let i = list.length - 1; i >= 0; i--) {
      if (list[i].type === "note") {
        const exists = desiredDocs.some((d) => d.part === list[i].docPart);
        if (!exists) removeBodyFromList(list, i, world, cmap);
      }
    }

    // Spawn missing notes
    desiredDocs.forEach((doc) => {
      const has = list.some((b) => b.type === "note" && b.docPart === doc.part);
      if (!has) {
        const body = spawnItem("note", null, pid, false);
        if (body) {
          body.docPart = doc.part;
          body.name = doc.title;
        }
      }
    });
  }

  function syncInventory() {
    if (!threeReady || !rapierReady) return;
    const inv = readInventoryState();

    // Pocket 1: food_light
    reconcileSimpleType("food_light", "stew", inv.invStew);
    reconcileSimpleType("food_light", "potato", (Number(inv.invPotato) || 0) * 4);
    reconcileSimpleType("food_light", "candle", inv.candlesCount);
    reconcileSimpleType("food_light", "sweets", inv.sweets);
    reconcileSimpleType("food_light", "coffee", inv.coffee);
    reconcileSimpleType("food_light", "kerosene", inv.kerosene);
    reconcileSimpleType("food_light", "tape", inv.hasTape ? 1 : 0);

    // Pocket 2: meds
    const hasAi2 = inv.hasMedkit !== false;
    reconcileSimpleType("meds", "medkit_ai2", hasAi2 ? 1 : 0);
    reconcileSimpleType("meds", "bandage", inv.bandage);
    reconcileSimpleType("meds", "alcohol", inv.alcohol);
    reconcileSimpleType("meds", "admin_pills", inv.hasAdminPills ? 1 : 0);

    // Inside AI-2 tray
    reconcileSimpleType(null, "iodine", inv.iodine, true);
    reconcileSimpleType(null, "valerian", inv.valerian, true);
    reconcileSimpleType(null, "pills", inv.paracetamol, true);

    // Pocket 3: notes (only notebook, no loose notes)
    const hasNb = inv.hasNotebook !== false;
    reconcileSimpleType("notes", "notebook", hasNb ? 1 : 0);

    // Pocket 4: dice
    reconcileSimpleType("dice", "dice_box", inv.hasDiceSet ? 1 : 0);

    // Refresh inspect card if currently selected body was removed or updated
    if (selectedBodyId !== null) {
      const list = selectedBodySource === "medkit" ? mkBodies : pocketBodies[appState.activePocket];
      const cur = list.find((b) => b.id === selectedBodyId);
      if (cur) showInspectCard(cur, selectedBodySource);
      else hideInspectCard();
    }

    swapActivePocket3DScene(appState.activePocket);
    renderAll3DOnce();
    if (mkRenderer && mkScene && mkCamera && appState.phase === "container" && appState.activeContainer === "medkit") {
      mkRenderer.render(mkScene, mkCamera);
    }
  }

  /* ==================== 3D INTERACTION & INSPECT CARD ==================== */
  let pointerDownPt = null, lastSwipePt = null, lastClickTime = 0, lastClickBodyId = null;
  let mkPrev = null, mkDown = false, mkDownPt = null;

  function screenToWorldFloor(clientX, clientY, el, cam) {
    if (!threeReady || !cam) return null;
    const r = el.getBoundingClientRect();
    pointerNDC.x = ((clientX - r.left) / r.width) * 2 - 1;
    pointerNDC.y = -((clientY - r.top) / r.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, cam);
    return raycaster.ray.intersectPlane(floorPlane, hitPoint) ? hitPoint.clone() : null;
  }

  function applySwipeImpulse(bodies, prevPt, curPt, reach = 1.45) {
    if (!rapierReady) return;
    const dvx = curPt.x - prevPt.x, dvz = curPt.z - prevPt.z;
    const moveLen = Math.hypot(dvx, dvz);
    if (moveLen < 0.015 || moveLen > 3.5) return;
    const sf = cfg.pocket3d.physics.swipeForce;
    const maxLin = Math.min(11.5, Math.max(4.5, 4.4 * sf));
    const maxAng = 14.0;
    let hitSound = null;

    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (b.frozenForExtract || b.isPinned || !b.rb) continue;
      const t = b.rb.translation();
      const effR = getBodyApproxRadius(b);
      const dx = t.x - curPt.x, dz = t.z - curPt.z, d = Math.hypot(dx, dz);
      if (d < reach + effR) {
        b.rb.wakeUp();
        b.calmTimer = 0;
        const m = ITEM_CATALOG[b.type].mass || 1.0;
        const falloff = 1 - d / (reach + effR);
        const impScale = falloff * 5.2 * sf * Math.pow(m, 0.72);
        b.rb.applyImpulse({
          x: dvx * impScale + (dx / (d + 0.08)) * falloff * 0.35 * sf * m,
          y: Math.min(1.8 * sf, moveLen * falloff * 1.15 * sf) * m,
          z: dvz * impScale + (dz / (d + 0.08)) * falloff * 0.35 * sf * m
        }, true);
        b.rb.applyTorqueImpulse({
          x: -dvz * falloff * 0.42 * sf * m,
          y: (dx * dvz - dz * dvx) * falloff * 0.85 * sf * m,
          z: dvx * falloff * 0.42 * sf * m
        }, true);

        const lv = b.rb.linvel();
        const lSpd = Math.hypot(lv.x, lv.y, lv.z);
        if (lSpd > maxLin) {
          const k = maxLin / lSpd;
          b.rb.setLinvel({ x: lv.x * k, y: Math.min(lv.y * k, 4.5), z: lv.z * k }, false);
        }
        const av = b.rb.angvel();
        const aSpd = Math.hypot(av.x, av.y, av.z);
        if (aSpd > maxAng) {
          const k = maxAng / aSpd;
          b.rb.setAngvel({ x: av.x * k, y: av.y * k, z: av.z * k }, false);
        }
        if (!hitSound) hitSound = b.sound;
      }
    }
    if (hitSound) { pocketNeedsRender = true; mkNeedsRender = true; }
    if (hitSound && moveLen > 0.08) SoundFX.playImpact(hitSound, Math.min(2.0, moveLen * 4.5 * sf));
  }

  function selectBodyForInspect(body, source = "pocket") {
    selectedBodyId = body.id;
    selectedBodySource = source;
    showInspectCard(body, source);
    if (body._highlightTimer) {
      clearTimeout(body._highlightTimer);
      body._highlightTimer = null;
      body.mesh.traverse((ch) => {
        if (ch.isMesh && ch.userData.__origMat && ch.material !== ch.userData.__origMat) {
          const oldClone = ch.material;
          ch.material = ch.userData.__origMat;
          if (oldClone && typeof oldClone.dispose === "function") oldClone.dispose();
        }
      });
    }
    const clones = [];
    body.mesh.traverse((ch) => {
      if (ch.isMesh && ch.material && ch.material.emissive && ch.name !== "__outline__") {
        if (!ch.userData.__origMat) ch.userData.__origMat = ch.material;
        const clone = ch.userData.__origMat.clone();
        clone.emissive.setHex(0x554224);
        ch.material = clone;
        clones.push({ ch, clone });
      }
    });
    if (source === "medkit") {
      mkNeedsRender = true;
      if (mkRenderer && mkScene && mkCamera) mkRenderer.render(mkScene, mkCamera);
    } else {
      renderAll3DOnce();
    }
    body._highlightTimer = setTimeout(() => {
      body._highlightTimer = null;
      for (const { ch, clone } of clones) {
        if (ch.userData.__origMat) ch.material = ch.userData.__origMat;
        if (clone && typeof clone.dispose === "function") clone.dispose();
      }
      if (source === "medkit") {
        mkNeedsRender = true;
        if (mkRenderer && mkScene && mkCamera) mkRenderer.render(mkScene, mkCamera);
      } else {
        renderAll3DOnce();
      }
    }, 220);
  }

  function hideInspectCard() {
    selectedBodyId = null;
    if (dom && dom.inspectCard) dom.inspectCard.classList.remove("visible");
  }

  function createInspectBtn(label, onClick, primary = false) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = primary ? "bp-sd-btn bp-ic-primary" : "bp-sd-btn";
    const tex = document.createElement("span");
    tex.className = "bp-btn-texture";
    tex.setAttribute("aria-hidden", "true");
    const sheen = document.createElement("span");
    sheen.className = "bp-btn-sheen";
    sheen.setAttribute("aria-hidden", "true");
    const lbl = document.createElement("span");
    lbl.className = "bp-btn-label";
    lbl.textContent = label;
    btn.appendChild(tex);
    btn.appendChild(sheen);
    btn.appendChild(lbl);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      onClick();
    });
    return btn;
  }

  function showInspectCard(body, source = "pocket") {
    if (!dom) return;
    selectedBodySource = source;
    const inv = readInventoryState();
    dom.inspectName.textContent = body.name || (ITEM_CATALOG[body.type] ? ITEM_CATALOG[body.type].name : "Предмет");

    if (source === "medkit") {
      const count = mkBodies.filter((b) => b.type === body.type).length;
      dom.inspectMeta.textContent = `В аптечке АИ-2: ${count} шт.`;
    } else if (body.type === "note") {
      dom.inspectMeta.textContent = "Документ в вещмешке";
    } else if (body.type === "notebook" || body.type === "dice_box" || body.type === "medkit_ai2") {
      dom.inspectMeta.textContent = "В вещмешке";
    } else if (body.type === "potato") {
      const list = pocketBodies[appState.activePocket] || [];
      const meshesCount = list.filter((b) => b.type === "potato").length;
      const portions = Number(inv.invPotato) || Math.ceil(meshesCount / 4);
      dom.inspectMeta.textContent = `В кармане: ${portions} порц.`;
    } else {
      const list = pocketBodies[appState.activePocket] || [];
      const count = list.filter((b) => b.type === body.type).length;
      dom.inspectMeta.textContent = `В кармане: ${count} шт.`;
    }

    dom.inspectActions.innerHTML = "";
    const t = body.type;

    const handleResult = (res) => {
      if (res && typeof res === "object" && res.text) showToast(res.text);
      else if (typeof res === "string" && res) showToast(res);
      syncInventory();
    };

    if (t === "stew") {
      dom.inspectActions.appendChild(createInspectBtn("Съесть", () => {
        if (bridge && typeof bridge.eatStew === "function") handleResult(bridge.eatStew());
      }, true));
      if (inv.inKitchenOrCabinet && inv.canPutStewOnShelf !== false) {
        dom.inspectActions.appendChild(createInspectBtn("На полку шкафа", () => {
          if (bridge && typeof bridge.putStewOnShelf === "function") handleResult(bridge.putStewOnShelf());
        }));
      }
    } else if (t === "potato") {
      dom.inspectActions.appendChild(createInspectBtn("Съесть", () => {
        if (bridge && typeof bridge.eatPotato === "function") handleResult(bridge.eatPotato());
      }, true));
      if (inv.inKitchenOrCabinet && inv.canPutPotatoOnShelf !== false) {
        dom.inspectActions.appendChild(createInspectBtn("На полку шкафа", () => {
          if (bridge && typeof bridge.putPotatoOnShelf === "function") handleResult(bridge.putPotatoOnShelf());
        }));
      }
    } else if (t === "candle" || t === "candle_75" || t === "candle_50" || t === "candle_25") {
      dom.inspectActions.appendChild(createInspectBtn("Зажечь свечу", () => {
        if (bridge && typeof bridge.igniteCandle === "function") handleResult(bridge.igniteCandle());
      }, true));
    } else if (["coffee", "sweets", "bandage", "iodine", "valerian", "pills"].includes(t)) {
      const econKey = (t === "pills") ? "paracetamol" : t;
      dom.inspectActions.appendChild(createInspectBtn("Использовать", () => {
        if (bridge && typeof bridge.useEconomyItem === "function") handleResult(bridge.useEconomyItem(econKey));
      }, true));
    } else if (t === "notebook") {
      dom.inspectActions.appendChild(createInspectBtn("Открыть блокнот", () => {
        playContainerExtract("notebook");
      }, true));
    } else if (t === "note") {
      dom.inspectActions.appendChild(createInspectBtn("Прочитать", () => {
        hideInspectCard();
        if (bridge && typeof bridge.openBrochure === "function") {
          bridge.openBrochure(body.docPart || 1);
        }
      }, true));
    } else if (t === "dice_box") {
      dom.inspectActions.appendChild(createInspectBtn("Открыть ящик", () => {
        playContainerExtract("diceBox");
      }, true));
    } else if (t === "medkit_ai2") {
      dom.inspectActions.appendChild(createInspectBtn("Открыть аптечку", () => {
        playContainerExtract("medkit");
      }, true));
    }

    dom.inspectCard.classList.add("visible");
  }

  /* ==================== SCOPED CSS & DOM MOUNTING ==================== */
  function injectStyles() {
    if (stylesInjected) return;
    stylesInjected = true;
    const style = document.createElement("style");
    style.id = "backpack-module-styles";
    style.textContent = `
      #backpack-visual-layer {
        position: absolute;
        inset: 0;
        width: 1280px;
        height: 720px;
        z-index: 4;
        display: none;
        overflow: hidden;
        background: transparent;
        -webkit-touch-callout: none !important;
        user-select: none !important;
        -webkit-user-select: none !important;
        touch-action: manipulation;
      }
      #backpack-ui-layer {
        position: absolute;
        inset: 0;
        width: 1280px;
        height: 720px;
        z-index: 35;
        display: none;
        overflow: hidden;
        pointer-events: none;
        background: transparent;
        -webkit-touch-callout: none !important;
        user-select: none !important;
        -webkit-user-select: none !important;
        touch-action: manipulation;
      }
      #backpack-visual-layer *, #bp-container-layer, #bp-container-layer *, #backpack-ui-layer * {
        box-sizing: border-box;
        -webkit-touch-callout: none !important;
        user-select: none !important;
        -webkit-user-select: none !important;
      }

      #bp-bag-2d-viewport {
        position: absolute; inset: 0; z-index: 10;
        perspective: 1540px;
        pointer-events: none;
        background: transparent;
      }
      #bp-bag-2d-rig {
        position: absolute; left: 0; top: 0;
        width: 498px; height: 560px;
        transform-style: preserve-3d;
        transform-origin: 50% 50%;
      }
      #backpack-visual-layer .bp-bag-sprite {
        position: absolute; left: 50%; top: 50%;
        max-width: none;
        transform-origin: 50% 50%;
        pointer-events: none;
        user-select: none;
        -webkit-user-drag: none;
      }
      #bp-bag-closed-img { opacity: 1; transition: opacity 0.22s ease; }
      #bp-bag-turned-img { opacity: 0; transition: opacity 0.22s ease; }
      #bp-bag-open-flap-img { opacity: 0; }

      #bp-hotspots-layer {
        position: absolute; inset: 0; z-index: 16;
        pointer-events: none;
      }
      #backpack-ui-layer .bp-hotspot-dot {
        position: absolute;
        width: 28px; height: 28px;
        margin-left: -14px; margin-top: -14px;
        border-radius: 50%;
        pointer-events: auto;
        cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        background: transparent; border: none; padding: 0; outline: none;
        transition: transform 0.2s ease, opacity 0.2s ease;
      }
      #backpack-ui-layer .bp-hotspot-dot .core {
        width: 9px; height: 9px; border-radius: 50%;
        background: rgba(242, 236, 224, 0.78);
        box-shadow: 0 0 6px rgba(248, 242, 228, 0.55), 0 0 14px rgba(235, 226, 208, 0.25);
        animation: bpSoftPulse 2.8s ease-in-out infinite;
        transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
      }
      #backpack-ui-layer .bp-hotspot-dot .ring {
        position: absolute; width: 20px; height: 20px; border-radius: 50%;
        border: 1px solid rgba(242, 236, 224, 0.30);
        animation: bpSoftRing 2.8s ease-in-out infinite;
      }
      #backpack-ui-layer .bp-hotspot-dot:hover .core,
      #backpack-ui-layer .bp-hotspot-dot.hovered .core {
        transform: scale(1.32);
        background: rgba(255, 250, 240, 0.96);
        box-shadow: 0 0 10px rgba(255, 248, 234, 0.75), 0 0 22px rgba(240, 230, 210, 0.4);
      }
      #backpack-ui-layer .bp-hotspot-dot .tooltip {
        position: absolute; bottom: 30px; left: 50%;
        transform: translateX(-50%) translateY(4px);
        background: rgba(2, 3, 4, 0.95);
        border: none;
        color: #e8e4dc;
        font-family: 'Courier New', Consolas, monospace;
        font-size: 13px;
        padding: 5px 11px;
        white-space: nowrap; opacity: 0; pointer-events: none;
        transition: opacity 0.18s ease, transform 0.18s ease;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.85);
      }
      #backpack-ui-layer .bp-hotspot-dot:hover .tooltip,
      #backpack-ui-layer .bp-hotspot-dot.hovered .tooltip {
        opacity: 1; transform: translateX(-50%) translateY(0);
      }
      @keyframes bpSoftPulse {
        0%, 100% { opacity: 0.62; transform: scale(0.95); }
        50% { opacity: 0.94; transform: scale(1.12); }
      }
      @keyframes bpSoftRing {
        0%, 100% { opacity: 0.20; transform: scale(0.88); }
        50% { opacity: 0.48; transform: scale(1.16); }
      }

      #bp-second-hand-layer {
        position: absolute; inset: 0; z-index: 20;
        pointer-events: none; overflow: hidden; perspective: 900px;
        background: transparent;
      }
      #bp-second-hand-rig {
        position: absolute; left: 0; top: 0;
        width: 380px; height: 420px;
        transform-origin: 50% 50%; pointer-events: none;
        will-change: transform, opacity; opacity: 0;
      }
      #bp-second-hand-img {
        position: absolute; left: 50%; top: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none; user-select: none; -webkit-user-drag: none; display: block;
      }

      #bp-topdown-layer {
        position: absolute; inset: 0; z-index: 30;
        opacity: 0; pointer-events: none;
        transform-origin: center center;
        background: transparent;
      }
      #bp-topdown-layer.interactive {
        pointer-events: auto;
        background: rgba(4, 3, 2, 0.34);
      }
      #bp-topdown-bg-img {
        position: absolute; inset: 0; width: 1280px; height: 720px;
        object-fit: cover; pointer-events: none; user-select: none;
      }
      #bp-three-canvas-host {
        position: absolute; inset: 0; width: 1280px; height: 720px;
        z-index: 2; touch-action: none !important;
      }
      #bp-three-canvas-host canvas {
        display: block; width: 1280px !important; height: 720px !important;
        touch-action: none !important;
      }
      #bp-topdown-mask-canvas {
        position: absolute; inset: 0; width: 1280px; height: 720px;
        z-index: 4; pointer-events: none; display: none;
      }

      #bp-dark-cut-overlay {
        position: absolute; inset: 0; z-index: 32;
        background: #000; opacity: 0; pointer-events: none;
      }

      #bp-container-layer {
        position: absolute; inset: 0; z-index: 34;
        opacity: 0; pointer-events: none;
        background: rgba(4, 3, 2, 0.34);
        display: none; align-items: center; justify-content: center;
        will-change: opacity;
      }
      #bp-container-layer.visible-layer { display: flex; }
      #bp-container-layer.interactive { pointer-events: auto; }
      #bp-container-stage-box {
        position: relative; z-index: 8; width: 760px; height: 520px;
        perspective: 2200px; display: flex; align-items: center; justify-content: center;
      }
      #bp-container-open-base {
        position: relative; width: 760px; height: 520px;
        overflow: visible; background: transparent;
        opacity: 0; pointer-events: none; transform: scale(0.96);
        transition: opacity 0.35s ease, transform 0.62s cubic-bezier(0.22, 0.68, 0.28, 1);
      }
      #bp-container-open-img {
        position: absolute; inset: 0; width: 100%; height: 100%;
        object-fit: contain; pointer-events: none; z-index: 1;
      }
      #bp-medkit-3d-canvas {
        position: absolute; inset: 0; width: 760px; height: 520px;
        z-index: 2; display: none; touch-action: none !important;
      }
      #bp-container-lid-pivot {
        position: absolute; inset: 0; z-index: 10;
        transform-style: preserve-3d; cursor: pointer;
        transition: opacity 0.35s ease, transform 0.62s cubic-bezier(0.22, 0.68, 0.28, 1);
      }
      #bp-container-layer .bp-lid-face {
        position: absolute; inset: 0; backface-visibility: hidden;
        overflow: visible; display: flex; align-items: center; justify-content: center;
        background: transparent;
      }
      #bp-container-layer .bp-lid-face img {
        width: 100%; height: 100%; object-fit: contain; pointer-events: none;
      }
      #bp-container-layer .bp-lid-back { transform: rotateY(180deg); }
      #bp-container-layer .bp-lid-back.axis-x { transform: rotateX(180deg); }

      /* Правая панель вещмешка в стиле Static Dread (#sd-dialog-panel) */
      #bp-right-menu-panel {
        position: absolute; top: 0; bottom: 0; right: 42px;
        width: 384px; z-index: 42; pointer-events: auto;
        background: transparent; border: none; box-shadow: none; padding: 0;
        transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
      }
      #bp-right-menu-panel.hidden-panel {
        opacity: 0; pointer-events: none; transform: translate3d(440px, 0, 0);
      }
      #bp-right-menu-panel::before {
        content: "";
        position: absolute;
        top: 0; bottom: 0; left: -26px; right: -26px;
        pointer-events: none; z-index: 0;
        background: linear-gradient(
          to right,
          rgba(0, 0, 0, 0) 0%,
          rgba(2, 3, 4, 0.48) 22px,
          rgba(2, 3, 4, 0.85) 28px,
          rgba(2, 3, 4, 0.85) calc(100% - 28px),
          rgba(2, 3, 4, 0.48) calc(100% - 22px),
          rgba(0, 0, 0, 0) 100%
        );
      }
      #backpack-ui-layer .bp-panel-surface {
        position: absolute; inset: 0; z-index: 1;
        background: rgba(2, 3, 4, 0.985);
        clip-path: polygon(
          2px 0%,
          calc(100% - 1px) 0%,
          100% 7%,
          calc(100% - 2px) 15%,
          calc(100% - 1px) 24%,
          calc(100% - 3px) 34%,
          100% 45%,
          calc(100% - 2px) 56%,
          calc(100% - 1px) 67%,
          calc(100% - 3px) 78%,
          100% 89%,
          calc(100% - 2px) 100%,
          1px 100%,
          3px 91%,
          0px 81%,
          2px 70%,
          1px 59%,
          3px 48%,
          0px 37%,
          2px 26%,
          1px 16%,
          3px 7%
        );
        pointer-events: none;
      }
      #backpack-ui-layer .bp-panel-inner {
        position: relative; z-index: 2; height: 100%;
        padding: 92px 30px 44px 30px;
        display: flex; flex-direction: column; justify-content: flex-start;
      }
      #backpack-ui-layer .bp-rm-title {
        font-family: 'Georgia', serif;
        text-transform: uppercase;
        text-align: center;
        font-size: 18.5px;
        font-weight: 700;
        letter-spacing: 2.2px;
        color: #f4f2ec;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
        margin-bottom: 28px;
      }
      #backpack-ui-layer .bp-rm-list {
        display: flex; flex-direction: column; gap: 12px;
      }

      /* Единая рваная графитовая кнопка Static Dread */
      #backpack-ui-layer .bp-sd-btn {
        position: relative;
        border: none;
        outline: none;
        background: #171a1d;
        color: #dfd9ce;
        cursor: pointer;
        overflow: hidden;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-family: 'Georgia', serif;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 1.3px;
        text-transform: uppercase;
        transition: background-color 0.22s ease, color 0.22s ease;
        clip-path: polygon(
          3px 2px, 14% 0px, 29% 2px, 46% 1px, 64% 3px, 82% 0px, calc(100% - 4px) 2px,
          100% 24%, calc(100% - 2px) 54%, 100% 82%, calc(100% - 3px) calc(100% - 1px),
          84% 100%, 67% calc(100% - 2px), 48% 100%, 26% calc(100% - 2px), 11% 100%, 2px calc(100% - 2px),
          0px 72%, 2px 42%, 0px 18%
        );
      }
      #backpack-ui-layer .bp-btn-texture {
        position: absolute;
        inset: -12px -24px;
        pointer-events: none;
        z-index: 1;
        opacity: 0.55;
        background-image:
          repeating-linear-gradient(
            -12deg,
            rgba(255, 255, 255, 0.045) 0px,
            rgba(255, 255, 255, 0.045) 1px,
            transparent 1px,
            transparent 5px
          ),
          repeating-linear-gradient(
            0deg,
            rgba(0, 0, 0, 0.32) 0px,
            rgba(0, 0, 0, 0.32) 1px,
            transparent 1px,
            transparent 3px
          ),
          linear-gradient(
            90deg,
            rgba(10, 12, 14, 0.65) 0%,
            rgba(38, 44, 48, 0.35) 50%,
            rgba(10, 12, 14, 0.65) 100%
          );
      }
      #backpack-ui-layer .bp-btn-sheen {
        position: absolute;
        top: -20%; bottom: -20%; left: -45%;
        width: 42%; z-index: 2; pointer-events: none;
        opacity: 0;
        transform: translate3d(0%, 0, 0);
        background: linear-gradient(
          112deg,
          rgba(45, 212, 191, 0) 0%,
          rgba(94, 234, 212, 0.09) 42%,
          rgba(153, 246, 228, 0.2) 50%,
          rgba(94, 234, 212, 0.08) 58%,
          rgba(45, 212, 191, 0) 100%
        );
      }
      @keyframes bpTealSheenSweep {
        0% { transform: translate3d(0%, 0, 0); opacity: 0; }
        18% { opacity: 1; }
        82% { opacity: 0.9; }
        100% { transform: translate3d(380%, 0, 0); opacity: 0; }
      }
      #backpack-ui-layer .bp-btn-label {
        position: relative;
        z-index: 3;
        transition: letter-spacing 0.24s ease, color 0.22s ease, text-shadow 0.22s ease;
      }
      #backpack-ui-layer .bp-sd-btn:hover,
      #backpack-ui-layer .bp-sd-btn.hovered {
        background-color: #242a2e;
      }
      #backpack-ui-layer .bp-sd-btn:hover .bp-btn-sheen,
      #backpack-ui-layer .bp-sd-btn.hovered .bp-btn-sheen {
        animation: bpTealSheenSweep 0.72s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }
      #backpack-ui-layer .bp-sd-btn:hover .bp-btn-label,
      #backpack-ui-layer .bp-sd-btn.hovered .bp-btn-label {
        color: #99f6e4;
        letter-spacing: 1.8px;
        text-shadow: 0 0 10px rgba(45, 212, 191, 0.45);
      }

      #backpack-ui-layer .bp-rm-item {
        width: 100%; height: 46px; padding: 0 18px;
        justify-content: space-between;
      }
      #backpack-ui-layer .bp-rm-item .bp-rm-sub {
        position: relative; z-index: 3;
        font-family: 'Courier New', Consolas, monospace;
        font-size: 12.5px;
        color: rgba(210, 218, 214, 0.52);
        transition: color 0.22s ease;
      }
      #backpack-ui-layer .bp-rm-item:hover .bp-rm-sub,
      #backpack-ui-layer .bp-rm-item.hovered .bp-rm-sub {
        color: #7ee8d8;
      }
      #bp-btn-close-bag {
        width: 100%; height: 44px; margin-top: 28px;
        background: #14171a;
      }

      #bp-topdown-hud {
        position: absolute; inset: 0; z-index: 44;
        pointer-events: none; display: none;
      }
      #bp-topdown-hud.visible { display: block; }
      #bp-stage-back, #bp-topdown-close-btn,
      #bp-container-back-btn, #bp-container-close-lid-btn {
        position: absolute; top: 28px;
        height: 42px; padding: 0 22px;
        pointer-events: auto;
      }
      #bp-stage-back { left: 26px; }
      #bp-topdown-close-btn { right: 26px; }
      #bp-container-back-btn { left: 26px; z-index: 46; display: none; }
      #bp-container-back-btn.visible { display: inline-flex; }
      #bp-container-close-lid-btn { right: 26px; z-index: 46; display: none; }
      #bp-container-close-lid-btn.visible { display: inline-flex; }

      #bp-container-hint {
        position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%);
        display: none;
        background: rgba(2, 3, 4, 0.95); border: none;
        padding: 6px 16px;
        font-family: 'Courier New', Consolas, monospace; font-size: 13px;
        color: #e8e4dc; z-index: 46; pointer-events: none;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.85);
      }
      #bp-container-hint.visible { display: block; }

      #bp-inspect-card {
        position: absolute; right: 26px; bottom: 26px; width: 310px; z-index: 50;
        pointer-events: auto;
        background: rgba(2, 3, 4, 0.96); border: none;
        padding: 18px 20px;
        color: #e8e4dc;
        box-shadow: 0 14px 36px rgba(0, 0, 0, 0.88);
        display: none;
        clip-path: polygon(
          2px 1px, 22% 0px, 55% 2px, 84% 0px, calc(100% - 2px) 2px,
          100% 20%, calc(100% - 2px) 52%, 100% 84%, calc(100% - 2px) calc(100% - 1px),
          78% 100%, 45% calc(100% - 2px), 16% 100%, 1px calc(100% - 2px),
          0px 76%, 2px 44%, 0px 14%
        );
      }
      #bp-inspect-card.visible { display: block; }
      #bp-inspect-name {
        font-family: 'Georgia', serif;
        text-transform: uppercase;
        font-size: 15.5px;
        font-weight: 700;
        letter-spacing: 1.6px;
        color: #f4f2ec;
        margin-bottom: 6px;
      }
      #bp-inspect-meta {
        font-family: 'Courier New', Consolas, monospace;
        font-size: 13px;
        color: rgba(210, 218, 214, 0.72);
        margin-bottom: 14px;
      }
      #bp-inspect-actions { display: flex; gap: 8px; flex-wrap: wrap; }
      #bp-inspect-actions .bp-sd-btn {
        flex: 1 1 auto; height: 38px; padding: 0 14px;
        font-size: 12px; white-space: nowrap;
      }
      #bp-inspect-actions .bp-sd-btn.bp-ic-primary {
        background: #1d2326;
        color: #e8e4dc;
      }

      #bp-stage-toast {
        position: absolute; left: 50%; bottom: 24px;
        transform: translateX(-50%) translateY(10px);
        z-index: 60;
        background: rgba(2, 3, 4, 0.95); border: none;
        color: #e8e4dc;
        font-family: 'Courier New', Consolas, monospace;
        font-size: 13px; padding: 8px 18px;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.85);
        opacity: 0; pointer-events: none;
        transition: opacity 0.2s ease, transform 0.2s ease;
      }
      #bp-stage-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
    `;
    document.head.appendChild(style);
  }

  function mountDOM() {
    if (mounted) return true;
    const stageHost = document.getElementById("stage-16x9") || document.body;
    if (!stageHost) return false;

    injectStyles();

    const visualLayer = document.createElement("div");
    visualLayer.id = "backpack-visual-layer";
    visualLayer.innerHTML = `
      <div id="bp-bag-2d-viewport">
        <div id="bp-bag-2d-rig">
          <img id="bp-bag-closed-img" class="bp-bag-sprite" alt="Вещмешок" />
          <img id="bp-bag-turned-img" class="bp-bag-sprite" alt="Повёрнутый вещмешок" />
          <img id="bp-bag-open-flap-img" class="bp-bag-sprite" alt="Открытый клапан" />
        </div>
      </div>

      <div id="bp-second-hand-layer">
        <div id="bp-second-hand-rig">
          <img id="bp-second-hand-img" alt="Рука" />
        </div>
      </div>

      <div id="bp-topdown-layer">
        <img id="bp-topdown-bg-img" alt="Карман вещмешка" />
        <div id="bp-three-canvas-host"></div>
        <canvas id="bp-topdown-mask-canvas" width="1280" height="720"></canvas>
      </div>

      <div id="bp-dark-cut-overlay"></div>
    `;

    const containerLayer = document.createElement("div");
    containerLayer.id = "bp-container-layer";
    containerLayer.innerHTML = `
      <div id="bp-container-stage-box">
        <div id="bp-container-open-base">
          <img id="bp-container-open-img" alt="Аптечка АИ-2" />
          <canvas id="bp-medkit-3d-canvas" width="760" height="520"></canvas>
        </div>
        <div id="bp-container-lid-pivot">
          <div class="bp-lid-face bp-lid-front">
            <img id="bp-container-closed-img" alt="Крышка аптечки" />
          </div>
          <div id="bp-container-lid-back" class="bp-lid-face bp-lid-back"></div>
        </div>
      </div>
    `;

    const uiLayer = document.createElement("div");
    uiLayer.id = "backpack-ui-layer";
    uiLayer.innerHTML = `
      <div id="bp-hotspots-layer"></div>

      <aside id="bp-right-menu-panel">
        <div class="bp-panel-surface" aria-hidden="true"></div>
        <div class="bp-panel-inner">
          <div class="bp-rm-title">Вещмешок</div>
          <div class="bp-rm-list">
            <button class="bp-rm-item bp-sd-btn" data-pocket="food_light" type="button">
              <span class="bp-btn-texture" aria-hidden="true"></span>
              <span class="bp-btn-sheen" aria-hidden="true"></span>
              <span class="bp-btn-label">Освещение — Еда</span>
              <span class="bp-rm-sub">I</span>
            </button>
            <button class="bp-rm-item bp-sd-btn" data-pocket="meds" type="button">
              <span class="bp-btn-texture" aria-hidden="true"></span>
              <span class="bp-btn-sheen" aria-hidden="true"></span>
              <span class="bp-btn-label">Медицина</span>
              <span class="bp-rm-sub">II</span>
            </button>
            <button class="bp-rm-item bp-sd-btn" data-pocket="notes" type="button">
              <span class="bp-btn-texture" aria-hidden="true"></span>
              <span class="bp-btn-sheen" aria-hidden="true"></span>
              <span class="bp-btn-label">Блокнот и записки</span>
              <span class="bp-rm-sub">III</span>
            </button>
            <button class="bp-rm-item bp-sd-btn" data-pocket="dice" type="button">
              <span class="bp-btn-texture" aria-hidden="true"></span>
              <span class="bp-btn-sheen" aria-hidden="true"></span>
              <span class="bp-btn-label">Кубики</span>
              <span class="bp-rm-sub">IV</span>
            </button>
          </div>
          <button id="bp-btn-close-bag" class="bp-sd-btn bp-sd-btn-close" type="button">
            <span class="bp-btn-texture" aria-hidden="true"></span>
            <span class="bp-btn-sheen" aria-hidden="true"></span>
            <span class="bp-btn-label">Закрыть вещмешок</span>
          </button>
        </div>
      </aside>

      <div id="bp-topdown-hud">
        <button id="bp-stage-back" class="bp-sd-btn" type="button">
          <span class="bp-btn-texture" aria-hidden="true"></span>
          <span class="bp-btn-sheen" aria-hidden="true"></span>
          <span class="bp-btn-label">Назад</span>
        </button>
        <button id="bp-topdown-close-btn" class="bp-sd-btn" type="button">
          <span class="bp-btn-texture" aria-hidden="true"></span>
          <span class="bp-btn-sheen" aria-hidden="true"></span>
          <span class="bp-btn-label">Закрыть вещмешок</span>
        </button>
      </div>

      <button id="bp-container-back-btn" class="bp-sd-btn" type="button">
        <span class="bp-btn-texture" aria-hidden="true"></span>
        <span class="bp-btn-sheen" aria-hidden="true"></span>
        <span class="bp-btn-label">В карман</span>
      </button>
      <button id="bp-container-close-lid-btn" class="bp-sd-btn" type="button">
        <span class="bp-btn-texture" aria-hidden="true"></span>
        <span class="bp-btn-sheen" aria-hidden="true"></span>
        <span class="bp-btn-label">Закрыть крышку</span>
      </button>
      <div id="bp-container-hint">Кликните по крышке, чтобы открыть / закрыть</div>

      <div id="bp-inspect-card">
        <div id="bp-inspect-name">Предмет</div>
        <div id="bp-inspect-meta">В кармане: 0 шт.</div>
        <div id="bp-inspect-actions"></div>
      </div>

      <div id="bp-stage-toast"></div>
    `;

    const darknessCanvas = stageHost.querySelector("#darkness-canvas");
    if (darknessCanvas) {
      stageHost.insertBefore(visualLayer, darknessCanvas);
    } else {
      stageHost.appendChild(visualLayer);
    }
    stageHost.appendChild(containerLayer);
    stageHost.appendChild(uiLayer);

    dom = {
      visualLayer,
      uiLayer,
      bagViewport: visualLayer.querySelector("#bp-bag-2d-viewport"),
      bagRig: visualLayer.querySelector("#bp-bag-2d-rig"),
      bagClosedImg: visualLayer.querySelector("#bp-bag-closed-img"),
      bagTurnedImg: visualLayer.querySelector("#bp-bag-turned-img"),
      bagOpenFlapImg: visualLayer.querySelector("#bp-bag-open-flap-img"),
      hotspotsLayer: uiLayer.querySelector("#bp-hotspots-layer"),
      secondHandLayer: visualLayer.querySelector("#bp-second-hand-layer"),
      secondHandRig: visualLayer.querySelector("#bp-second-hand-rig"),
      secondHandImg: visualLayer.querySelector("#bp-second-hand-img"),
      topdownLayer: visualLayer.querySelector("#bp-topdown-layer"),
      topdownBgImg: visualLayer.querySelector("#bp-topdown-bg-img"),
      threeHost: visualLayer.querySelector("#bp-three-canvas-host"),
      topdownMaskCanvas: visualLayer.querySelector("#bp-topdown-mask-canvas"),
      darkCutOverlay: visualLayer.querySelector("#bp-dark-cut-overlay"),
      containerLayer,
      containerBackBtn: uiLayer.querySelector("#bp-container-back-btn"),
      containerCloseLidBtn: uiLayer.querySelector("#bp-container-close-lid-btn"),
      containerHint: uiLayer.querySelector("#bp-container-hint"),
      containerStageBox: containerLayer.querySelector("#bp-container-stage-box"),
      containerOpenBase: containerLayer.querySelector("#bp-container-open-base"),
      containerOpenImg: containerLayer.querySelector("#bp-container-open-img"),
      medkitCanvas: containerLayer.querySelector("#bp-medkit-3d-canvas"),
      containerLidPivot: containerLayer.querySelector("#bp-container-lid-pivot"),
      containerClosedImg: containerLayer.querySelector("#bp-container-closed-img"),
      containerLidBack: containerLayer.querySelector("#bp-container-lid-back"),
      rightMenuPanel: uiLayer.querySelector("#bp-right-menu-panel"),
      closeBagBtn: uiLayer.querySelector("#bp-btn-close-bag"),
      topdownHud: uiLayer.querySelector("#bp-topdown-hud"),
      stageBackBtn: uiLayer.querySelector("#bp-stage-back"),
      topdownCloseBtn: uiLayer.querySelector("#bp-topdown-close-btn"),
      inspectCard: uiLayer.querySelector("#bp-inspect-card"),
      inspectName: uiLayer.querySelector("#bp-inspect-name"),
      inspectMeta: uiLayer.querySelector("#bp-inspect-meta"),
      inspectActions: uiLayer.querySelector("#bp-inspect-actions"),
      stageToast: uiLayer.querySelector("#bp-stage-toast")
    };

    bindDomEvents();
    buildHotspots();
    initPlaceholderAssets();
    mounted = true;
    return true;
  }

  function bindDomEvents() {
    const preventCtx = (e) => { e.preventDefault(); };
    dom.visualLayer.addEventListener("contextmenu", preventCtx);
    dom.containerLayer.addEventListener("contextmenu", preventCtx);
    dom.uiLayer.addEventListener("contextmenu", preventCtx);

    // Right department menu
    dom.rightMenuPanel.querySelectorAll(".bp-rm-item[data-pocket]").forEach((btn) => {
      const pid = btn.dataset.pocket;
      btn.addEventListener("pointerenter", (e) => {
        if (e && e.pointerType === "touch") return;
        onPocketHoverEnter(pid);
      });
      btn.addEventListener("pointerleave", (e) => {
        if (e && e.pointerType === "touch") return;
        onPocketHoverLeave(pid);
      });
      btn.addEventListener("click", () => triggerPocketActivation(pid));
    });

    dom.closeBagBtn.addEventListener("click", () => close(false));
    dom.topdownCloseBtn.addEventListener("click", () => close(false));
    dom.stageBackBtn.addEventListener("click", () => animateCloseBackToClosed());
    dom.containerBackBtn.addEventListener("click", () => animateCloseBackToClosed());

    dom.containerLidPivot.addEventListener("click", () => {
      if (appState.phase !== "container") return;
      appState.containerOpen = !appState.containerOpen;
      SoundFX.unlock();
      SoundFX.playImpact("tin", 1.1);
      applyContainerLidVisual();
    });
    dom.containerCloseLidBtn.addEventListener("click", () => {
      if (appState.phase !== "container" || !appState.containerOpen) return;
      appState.containerOpen = false;
      hideInspectCard();
      SoundFX.unlock();
      SoundFX.playImpact("tin", 1.0);
      applyContainerLidVisual();
    });

    // Pocket 3D swipe + tap-to-inspect
    dom.threeHost.addEventListener("pointerdown", (e) => {
      if (!threeReady || appState.phase !== "open_top") return;
      SoundFX.unlock();
      pointerDownPt = { x: e.clientX, y: e.clientY };
      lastSwipePt = screenToWorldFloor(e.clientX, e.clientY, dom.threeHost, camera);
    });

    dom.threeHost.addEventListener("pointermove", (e) => {
      if (!threeReady || appState.phase !== "open_top") return;
      if ((e.pointerType === "touch" || cfg.pocket3d.physics.requireDrag) && !pointerDownPt) {
        lastSwipePt = null; return;
      }
      const cur = screenToWorldFloor(e.clientX, e.clientY, dom.threeHost, camera);
      if (cur && lastSwipePt) applySwipeImpulse(pocketBodies[appState.activePocket], lastSwipePt, cur, 1.45);
      lastSwipePt = cur;
    });

    dom.threeHost.addEventListener("pointerleave", () => { lastSwipePt = null; });
    dom.threeHost.addEventListener("pointerup", (e) => {
      if (!threeReady || appState.phase !== "open_top") return;
      const wasClick = pointerDownPt && Math.hypot(e.clientX - pointerDownPt.x, e.clientY - pointerDownPt.y) < 10;
      pointerDownPt = null;
      if (cfg.pocket3d.physics.requireDrag) lastSwipePt = null;
      if (!wasClick) return;

      const r = dom.threeHost.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      const list = pocketBodies[appState.activePocket];
      const hits = raycaster.intersectObjects(list.map((b) => b.mesh), true);
      if (hits.length > 0) {
        const body = list.find((b) => b.id === hits[0].object.userData.bodyId);
        if (body) {
          const def = ITEM_CATALOG[body.type];
          const now = performance.now();
          if (def && def.containerId && lastClickBodyId === body.id && now - lastClickTime < 380) {
            playContainerExtract(def.containerId);
            return;
          }
          lastClickTime = now;
          lastClickBodyId = body.id;
          selectBodyForInspect(body, "pocket");
          SoundFX.playImpact(body.sound, 0.7);
          return;
        }
      }
      hideInspectCard();
    });

    // Medkit tray 3D swipe + tap-to-inspect
    dom.medkitCanvas.addEventListener("pointerdown", (e) => {
      SoundFX.unlock();
      mkDown = true;
      mkDownPt = { x: e.clientX, y: e.clientY };
      mkPrev = screenToWorldFloor(e.clientX, e.clientY, dom.medkitCanvas, mkCamera);
    });
    dom.medkitCanvas.addEventListener("pointermove", (e) => {
      if ((e.pointerType === "touch" || cfg.pocket3d.physics.requireDrag) && !mkDown) {
        mkPrev = null; return;
      }
      const cur = screenToWorldFloor(e.clientX, e.clientY, dom.medkitCanvas, mkCamera);
      if (cur && mkPrev) applySwipeImpulse(mkBodies, mkPrev, cur, 0.95);
      mkPrev = cur;
    });
    dom.medkitCanvas.addEventListener("pointerup", (e) => {
      const wasClick = mkDownPt && Math.hypot(e.clientX - mkDownPt.x, e.clientY - mkDownPt.y) < 10;
      mkDown = false;
      mkDownPt = null;
      if (cfg.pocket3d.physics.requireDrag) mkPrev = null;
      if (!wasClick || !threeReady || appState.phase !== "container" || appState.activeContainer !== "medkit" || !appState.containerOpen) return;

      const r = dom.medkitCanvas.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, mkCamera);
      const hits = raycaster.intersectObjects(mkBodies.map((b) => b.mesh), true);
      if (hits.length > 0) {
        const body = mkBodies.find((b) => b.id === hits[0].object.userData.bodyId);
        if (body) {
          selectBodyForInspect(body, "medkit");
          SoundFX.playImpact(body.sound, 0.7);
          return;
        }
      }
      hideInspectCard();
    });
    dom.medkitCanvas.addEventListener("pointerleave", () => { mkPrev = null; });

    window.addEventListener("pointerup", () => {
      mkDown = false; mkDownPt = null; mkPrev = null;
      pointerDownPt = null; lastSwipePt = null;
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpenFlag && !pausedForExternalModal && !isClosingFlag) {
        e.preventDefault();
        close(false);
      }
    });
  }

  /* ==================== PUBLIC API ==================== */
  function init(bridgeObj) {
    bridge = bridgeObj || {};
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => { mountDOM(); }, { once: true });
    } else {
      mountDOM();
    }
  }

  async function open() {
    if (!mountDOM()) return false;
    if (isOpenFlag && !isClosingFlag) return true;

    isOpenFlag = true;
    isClosingFlag = false;
    pausedForExternalModal = false;

    // Await core closed bag + decode before revealing layers (zero placeholder flash)
    const coreP = preloadCore();
    if (!assetState.closedUrl) {
      await Promise.race([coreP, delay(1800)]);
    }
    if (assetState.closedUrl && dom.bagClosedImg) {
      if (dom.bagClosedImg.src !== assetState.closedUrl) {
        dom.bagClosedImg.src = assetState.closedUrl;
        applyNormalizedImgDimensions(dom.bagClosedImg, BAG_BASE_H, assetState.closedAspect);
      }
      if (typeof dom.bagClosedImg.decode === "function") {
        await Promise.race([dom.bagClosedImg.decode().catch(() => {}), delay(600)]);
      }
    }
    if (!isOpenFlag) return false;

    dom.visualLayer.style.display = "block";
    dom.uiLayer.style.display = "block";

    // Start loading remaining images & lazy 3D/Rapier concurrently while bag raises
    loadAllAssetsOnce();
    const enginePromise = ensureThreeEngine();

    appState.containerOpen = false;
    appState.activePocket = "food_light";
    applyActivePocketDomAssets();
    startIdleLoop();

    await animateRaiseFromHidden();

    // Sync inventory as soon as 3D engine finishes loading
    enginePromise.then((ok) => {
      if (ok && isOpenFlag) syncInventory();
    });

    return true;
  }

  async function close(instant = false) {
    if (!isOpenFlag || isClosingFlag) return;
    isClosingFlag = true;
    pausedForExternalModal = false;
    hideInspectCard();

    if (!instant) {
      if (appState.phase === "container" || appState.phase === "open_top" || appState.phase === "flap_open") {
        // Collapse back to closed bag first, then lower
        if (appState.phase === "container") {
          appState.containerOpen = false;
          applyContainerLidVisual();
          setContainerLayerVisible(false);
        }
        await animateCloseBackToClosed();
      }
      await animateLowerToHidden();
    }

    // Stop 100% of rAF loops and hide layers (0% CPU/GPU)
    isOpenFlag = false;
    isClosingFlag = false;
    stopAllAnimationsAndLoops();
    stopIdleLoop();
    unfreezeAllBodies();
    clearHoverState();
    setPhase("hidden");
    if (dom) {
      if (dom.visualLayer) dom.visualLayer.style.display = "none";
      if (dom.uiLayer) dom.uiLayer.style.display = "none";
    }

    if (bridge && typeof bridge.onClose === "function") {
      bridge.onClose();
    }
  }

  function returnToPocket(pocketId) {
    if (!isOpenFlag || !dom) return;
    pausedForExternalModal = false;
    const pid = pocketId || appState.activePocket || "food_light";
    dom.visualLayer.style.display = "block";
    dom.uiLayer.style.display = "block";
    if (appState.activePocket !== pid) selectPocket(pid, true);
    setContainerLayerVisible(false);
    dom.bagRig.style.opacity = "0";
    dom.topdownLayer.style.opacity = "1";
    dom.topdownLayer.style.transform = "scale(1)";
    applyActivePocketDomAssets();
    setPhase("open_top");
    unfreezeAllBodies();
    syncInventory();
    startIdleLoop();
    renderAll3DOnce();
  }

  function isOpen() {
    return Boolean(isOpenFlag);
  }

  function reset() {
    close(true);
    if (threeReady && rapierReady) {
      POCKET_ORDER.forEach((pid) => clearPocketItems(pid));
      clearMedkitItems();
    }
    appState.activePocket = "food_light";
    appState.activeContainer = "medkit";
    appState.containerOpen = false;
    pausedForExternalModal = false;
  }

  global.BackpackModule = {
    init,
    preloadCore,
    open,
    close,
    isOpen,
    syncInventory,
    reset,
    returnToPocket
  };
})(window);