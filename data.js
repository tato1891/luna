var APP_DATA = {
  "scenes": [
    {
      "id": "0-adentro-del-cushicle",
      "name": "Adentro del cushicle",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.5689332860311929,
          "pitch": -0.7302081581257198,
          "rotation": 0,
          "target": "1-fuera-del-cushicle"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.79166920384748,
          "pitch": 0.23722045193838426,
          "title": "Perro espacial",
          "text": "<br>"
        },
        {
          "yaw": 0.022547253970779835,
          "pitch": -0.12154414465801366,
          "title": "Cushicle &amp; Suitaloon",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "1-fuera-del-cushicle",
      "name": "Fuera del cushicle",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.859436190464221,
          "pitch": 0.16708415799344678,
          "rotation": 0,
          "target": "2-astronauta"
        },
        {
          "yaw": 0.22412469298540216,
          "pitch": 0.48520116887948994,
          "rotation": 0,
          "target": "0-adentro-del-cushicle"
        },
        {
          "yaw": 1.866464491650011,
          "pitch": -0.004340474811268535,
          "rotation": 0,
          "target": "3-estacin-espacial"
        },
        {
          "yaw": -1.039664574988434,
          "pitch": 0.051922068534862476,
          "rotation": 0,
          "target": "4-rover"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.7584085357892949,
          "pitch": 0.2120993719158477,
          "title": "Cushicle &amp; Suitaloon",
          "text": "<br>"
        },
        {
          "yaw": 2.1110115110065895,
          "pitch": 0.2608855135199839,
          "title": "Luna",
          "text": "<br>"
        },
        {
          "yaw": 2.950964179154613,
          "pitch": -0.27838268566693714,
          "title": "El sol",
          "text": "<br>"
        },
        {
          "yaw": -0.10673006078953406,
          "pitch": -0.1885935974812405,
          "title": "Astronauta explorador",
          "text": "<br>"
        },
        {
          "yaw": 0.903130418622867,
          "pitch": -0.448551077546826,
          "title": "Satélite",
          "text": "<br>"
        },
        {
          "yaw": -2.772608698982701,
          "pitch": 0.028749692170467966,
          "title": "Familia astronauta",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "2-astronauta",
      "name": "Astronauta",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.1831813908085973,
          "pitch": 0.1992319940990761,
          "rotation": 0,
          "target": "1-fuera-del-cushicle"
        },
        {
          "yaw": 1.5126486690387502,
          "pitch": -0.09247046749787913,
          "rotation": 0,
          "target": "3-estacin-espacial"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-estacin-espacial",
      "name": "Estación espacial",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.4372913318617861,
          "pitch": 0.2732767419473223,
          "rotation": 0,
          "target": "4-rover"
        },
        {
          "yaw": 0.43415217915210214,
          "pitch": 0.048729895541654855,
          "rotation": 0,
          "target": "2-astronauta"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -2.3874369899862007,
          "pitch": 0.047272122720963594,
          "title": "Cushicle &amp; Suitaloon",
          "text": "<br>"
        },
        {
          "yaw": 1.7245369684303942,
          "pitch": 0.12453621305313867,
          "title": "Traje espacial",
          "text": "<br>"
        },
        {
          "yaw": 2.8244869735883924,
          "pitch": 0.17270644570704086,
          "title": "Estaciòn espacial",
          "text": "<br>"
        }
      ]
    },
    {
      "id": "4-rover",
      "name": "Rover",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.0835815404739702,
          "pitch": 0.034544504852011215,
          "rotation": 0,
          "target": "3-estacin-espacial"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.04568365393044971,
          "pitch": 0.1120672209394229,
          "title": "Astronauta exiliado",
          "text": "<br>"
        },
        {
          "yaw": -0.6799968571504884,
          "pitch": 0.6638852432175124,
          "title": "Rover",
          "text": "<br>"
        },
        {
          "yaw": -2.1780372355406215,
          "pitch": -0.31632351038069295,
          "title": "Ovni",
          "text": "<br>"
        },
        {
          "yaw": -0.8392543853882302,
          "pitch": -0.6453913118139312,
          "title": "Nave de Star Wars",
          "text": "<br>"
        }
      ]
    }
  ],
  "name": "Cushicle en la luna",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
