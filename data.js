var APP_DATA = {
  "scenes": [
    {
      "id": "0-entrance",
      "name": "Entrance",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.03021159066302559,
          "pitch": 0.23674520443220892,
          "rotation": 3.141592653589793,
          "target": "1-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living",
      "name": "Living",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.2275611501766708,
          "pitch": 0.19105252086793456,
          "rotation": 3.141592653589793,
          "target": "2-foyer"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-foyer",
      "name": "Foyer",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.0800598917521214,
          "pitch": 0.18448558548592509,
          "rotation": 3.141592653589793,
          "target": "1-living"
        },
        {
          "yaw": -1.719025616271626,
          "pitch": 0.09990028044364152,
          "rotation": 4.71238898038469,
          "target": "12-bedroom1"
        },
        {
          "yaw": 1.8849351276267363,
          "pitch": 0.049708876364849885,
          "rotation": 1.5707963267948966,
          "target": "13-bedroom-02"
        },
        {
          "yaw": 0.009301383673163244,
          "pitch": 0.19847847627939785,
          "rotation": 3.9269908169872414,
          "target": "3-family-hall"
        },
        {
          "yaw": 0.05652259862324982,
          "pitch": 0.06049824259303982,
          "rotation": 0,
          "target": "8-family-sitting"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-family-hall",
      "name": "Family Hall",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.03269230223551922,
          "pitch": 0.17416864143857325,
          "rotation": 3.141592653589793,
          "target": "8-family-sitting"
        },
        {
          "yaw": 0.018460679911838085,
          "pitch": 0.018246771857146626,
          "rotation": 0,
          "target": "9-pooja"
        },
        {
          "yaw": 1.27501077819959,
          "pitch": 0.09780377334079482,
          "rotation": 3.141592653589793,
          "target": "6-dining-area"
        },
        {
          "yaw": 1.8335447847662252,
          "pitch": 0.13718606349480034,
          "rotation": 1.5707963267948966,
          "target": "7-cortyard"
        },
        {
          "yaw": 1.4361262056724415,
          "pitch": 0.04366430496164497,
          "rotation": 3.141592653589793,
          "target": "4-1st-kitchen"
        },
        {
          "yaw": -2.9739225995646557,
          "pitch": 0.29536691774606183,
          "rotation": 3.141592653589793,
          "target": "2-foyer"
        },
        {
          "yaw": -3.0378533641173036,
          "pitch": 0.1298832005742785,
          "rotation": 0,
          "target": "1-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-1st-kitchen",
      "name": "1ST KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.5490324880798578,
          "pitch": 0.3258960013005989,
          "rotation": 0,
          "target": "4-1st-kitchen"
        },
        {
          "yaw": -0.88076541653869,
          "pitch": 0.0664875930801081,
          "rotation": 0,
          "target": "5-2nd-kitchen"
        },
        {
          "yaw": -1.5787367149060287,
          "pitch": 0.13096341497951514,
          "rotation": 0,
          "target": "6-dining-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-2nd-kitchen",
      "name": "2nd KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.884546460754919,
          "pitch": 0.7711153902239598,
          "rotation": 0,
          "target": "5-2nd-kitchen"
        },
        {
          "yaw": -0.5301117063792695,
          "pitch": 0.1335826994898639,
          "rotation": 0,
          "target": "4-1st-kitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-dining-area",
      "name": "dining area",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.8288540009499847,
          "pitch": 0.12932516023829166,
          "rotation": 3.141592653589793,
          "target": "7-cortyard"
        },
        {
          "yaw": -1.0900527016332333,
          "pitch": -0.02619978296272052,
          "rotation": 4.71238898038469,
          "target": "2-foyer"
        },
        {
          "yaw": -0.6494110361433165,
          "pitch": -0.029462299306706186,
          "rotation": 0,
          "target": "3-family-hall"
        },
        {
          "yaw": -0.28402173248050033,
          "pitch": -0.008797690657056378,
          "rotation": 1.5707963267948966,
          "target": "8-family-sitting"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-cortyard",
      "name": "cortyard",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.19609749300459178,
          "pitch": 0.334972702255973,
          "rotation": 0,
          "target": "7-cortyard"
        },
        {
          "yaw": 2.9691381320331187,
          "pitch": 0.3148402580585916,
          "rotation": 0,
          "target": "6-dining-area"
        },
        {
          "yaw": -2.392983533971206,
          "pitch": 0.13639664187191514,
          "rotation": 0,
          "target": "4-1st-kitchen"
        },
        {
          "yaw": -2.6703723100514516,
          "pitch": 0.07592192263490993,
          "rotation": 4.71238898038469,
          "target": "5-2nd-kitchen"
        },
        {
          "yaw": 1.2862602116469564,
          "pitch": 0.19304445957985195,
          "rotation": 0,
          "target": "3-family-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-family-sitting",
      "name": "Family Sitting",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.05565650654178178,
          "pitch": 0.08099378728712203,
          "rotation": 3.141592653589793,
          "target": "9-pooja"
        },
        {
          "yaw": 0.590152403218589,
          "pitch": 0.05177303809086098,
          "rotation": 0,
          "target": "14-bedroom-03"
        },
        {
          "yaw": -0.4842247396644197,
          "pitch": 0.06294205791896346,
          "rotation": 0,
          "target": "15-master-bedroom"
        },
        {
          "yaw": -0.9941068299829379,
          "pitch": 0.06039413373576785,
          "rotation": 4.71238898038469,
          "target": "10-mini-bar"
        },
        {
          "yaw": -3.069309827797751,
          "pitch": 0.24542798173252223,
          "rotation": 3.141592653589793,
          "target": "3-family-hall"
        },
        {
          "yaw": 2.930540176694006,
          "pitch": 0.14460171529208665,
          "rotation": 10.995574287564278,
          "target": "6-dining-area"
        },
        {
          "yaw": -3.0939921849298297,
          "pitch": 0.09056903597981503,
          "rotation": 0,
          "target": "2-foyer"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-pooja",
      "name": "Pooja",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.1235473060966132,
          "pitch": 0.4183238375383347,
          "rotation": 3.141592653589793,
          "target": "8-family-sitting"
        },
        {
          "yaw": -3.10339536801448,
          "pitch": 0.17994669621703352,
          "rotation": 0,
          "target": "3-family-hall"
        },
        {
          "yaw": -2.231911256550541,
          "pitch": 0.11449541758892323,
          "rotation": 1.5707963267948966,
          "target": "10-mini-bar"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-mini-bar",
      "name": "Mini Bar",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.4667188674313802,
          "pitch": 0.2539083569663596,
          "rotation": 3.141592653589793,
          "target": "11-gym"
        },
        {
          "yaw": -1.4122268610837025,
          "pitch": 0.14747984753106813,
          "rotation": 3.141592653589793,
          "target": "8-family-sitting"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-gym",
      "name": "Gym",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.2774758853409907,
          "pitch": 0.24332698739955738,
          "rotation": 3.141592653589793,
          "target": "10-mini-bar"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-bedroom1",
      "name": "BEDROOM1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.5532341559844092,
          "pitch": 0.1549749550948043,
          "rotation": 0,
          "target": "2-foyer"
        },
        {
          "yaw": 0.6290147494094747,
          "pitch": 0.7559325511054329,
          "rotation": 0,
          "target": "12-bedroom1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-bedroom-02",
      "name": "bedroom 02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.4124142283445167,
          "pitch": 0.06312621043895383,
          "rotation": 0,
          "target": "2-foyer"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-bedroom-03",
      "name": "Bedroom 03",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7445844418623295,
          "pitch": 0.04951359976533887,
          "rotation": 0,
          "target": "3-family-hall"
        },
        {
          "yaw": -0.28446578230718345,
          "pitch": 0.4138173468084183,
          "rotation": 0,
          "target": "14-bedroom-03"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-master-bedroom",
      "name": "master bedroom",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.7751519494082544,
          "pitch": 0.2050212038007171,
          "rotation": 4.71238898038469,
          "target": "16-mb-walking-wardrobe"
        },
        {
          "yaw": -0.9974164665185974,
          "pitch": 0.11795735870448354,
          "rotation": 0,
          "target": "3-family-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "16-mb-walking-wardrobe",
      "name": "MB Walking Wardrobe",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.891215081478781,
          "pitch": 0.24143963874884378,
          "rotation": 0,
          "target": "15-master-bedroom"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
