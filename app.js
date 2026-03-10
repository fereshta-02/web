
// IDEA Textile prototype (Katan-style layout) — pure HTML/CSS/JS (no backend)
// All buttons are functional in the prototype: routing, quantity, cart, checkout, tier pricing.

const PRODUCTS = [
  {
    "id": "polo",
    "name": "Polo köynək (loqo tikmə/çap)",
    "category": "İşçi geyimi",
    "img": "assets/polo.jpg",
    "images": [
      "assets/polo.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 12
      },
      {
        "minQty": 30,
        "unitPrice": 10
      },
      {
        "minQty": 100,
        "unitPrice": 8.5
      },
      {
        "minQty": 300,
        "unitPrice": 7.2
      }
    ],
    "base": 10,
    "variants": {
      "color": [
        {
          "name": "Lacivərd",
          "value": "#152238"
        },
        {
          "name": "Qara",
          "value": "#222222"
        },
        {
          "name": "Boz",
          "value": "#9aa0a6"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Material": "Pambıq / Polyester qarışıq (seçimlə)",
      "Loqo": "Tikmə və ya termo çap",
      "Kəsim": "Klassik / Slim (seçimlə)",
      "İstehsal müddəti": "7–15 gün"
    },
    "terms": [
      "MOQ: 30 ədəd.",
      "Rəng, ölçü, material və loqo forması sifarişə görə seçilir.",
      "Toplu sifarişlərdə qiymət daha sərfəli olur (demo)."
    ]
  },
  {
    "id": "work-jacket",
    "name": "İşçi gödəkcəsi (reflektorlu)",
    "category": "İşçi geyimi",
    "img": "assets/jacket.jpg",
    "images": [
      "assets/jacket.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 39
      },
      {
        "minQty": 30,
        "unitPrice": 34
      },
      {
        "minQty": 100,
        "unitPrice": 31
      },
      {
        "minQty": 300,
        "unitPrice": 28
      }
    ],
    "base": 34,
    "variants": {
      "color": [
        {
          "name": "Lacivərd",
          "value": "#152238"
        },
        {
          "name": "Boz",
          "value": "#9aa0a6"
        },
        {
          "name": "Qara",
          "value": "#222222"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Material": "65% Polyester / 35% Pambıq",
      "Parça qalınlığı": "240 GSM",
      "Reflektor": "Sinə və qol xətti",
      "Ciblər": "2 sinə cibi + 2 yan cibi",
      "İstifadə sahəsi": "Tikinti, zavod, anbar, servis"
    },
    "terms": [
      "MOQ: 30 ədəd.",
      "Loqo: tikmə / termo çap (seçimlə).",
      "Hazırlanma: 10–20 gün.",
      "Çatdırılma: Bakı daxili kuryer / region cargo (demo).",
      "Sertifikat: ISO/OEKO‑TEX (istəyə görə)."
    ]
  },
  {
    "id": "work-pants",
    "name": "İşçi şalvarı (cibli)",
    "category": "İşçi geyimi",
    "img": "assets/pants_reflective.jpg",
    "images": [
      "assets/pants_reflective.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 29
      },
      {
        "minQty": 30,
        "unitPrice": 25
      },
      {
        "minQty": 100,
        "unitPrice": 22
      },
      {
        "minQty": 300,
        "unitPrice": 19
      }
    ],
    "base": 25,
    "variants": {
      "color": [
        {
          "name": "Boz",
          "value": "#7b8086"
        },
        {
          "name": "Lacivərd",
          "value": "#1f2a44"
        },
        {
          "name": "Qara",
          "value": "#222222"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Material": "Polyester / Pambıq qarışıq",
      "Ciblər": "Yan cib + alət cibi",
      "Gücləndirmə": "Diz hissəsi (seçimlə)",
      "İstehsal müddəti": "7–15 gün"
    },
    "terms": [
      "MOQ: 30 ədəd.",
      "Ölçü və rəng sifarişə görə seçilir.",
      "Toplu sifarişlərdə qiymət endirimi (demo)."
    ]
  },
  {
    "id": "workwear-01",
    "name": "İşçi gödəkcəsi (narıncı xəttli)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_01.jpg",
    "images": [
      "assets/isci_geyim_01.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 30,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Boz",
          "value": "#6e7278"
        },
        {
          "name": "Qara",
          "value": "#222222"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Gücləndirilmiş tikişlər, çoxcibli dizayn.",
      "İstifadə": "Anbar, servis, tikinti.",
      "Loqo": "Tikmə və ya termo çap (seçimlə)."
    },
    "terms": [
      "Qiymət sifariş həcminə görə dəyişir.",
      "Rəng və ölçü sifarişə görə seçilir."
    ]
  },
  {
    "id": "workwear-02",
    "name": "İşçi gödəkcəsi (boz-qırmızı)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_02.jpg",
    "images": [
      "assets/isci_geyim_02.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 30,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Boz",
          "value": "#7b8086"
        },
        {
          "name": "Qırmızı",
          "value": "#b21f2d"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Rahat kəsim, iş üçün dayanıqlı parça.",
      "Ciblər": "Sinə və yan ciblər.",
      "Loqo": "Tikmə / çap (seçimlə)."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-03",
    "name": "Kombinezon (mavi)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_03.jpg",
    "images": [
      "assets/isci_geyim_03.jpg"
    ],
    "moq": 20,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 20,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Mavi",
          "value": "#1e3a8a"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Tam bədən qorunması, fermuarlı ön hissə.",
      "Uyğun": "Avtoservis, sənaye, istehsalat."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-04",
    "name": "Qış gödəkcəsi (isti)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_04.jpg",
    "images": [
      "assets/isci_geyim_04.jpg"
    ],
    "moq": 20,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 20,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Tünd mavi",
          "value": "#111827"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "İstilik saxlayan dolğu, küləkdən qoruyur.",
      "Uyğun": "Açıq hava işləri, soyuq anbar."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-05",
    "name": "Köynək (reflektor zolaqlı)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_05.jpg",
    "images": [
      "assets/isci_geyim_05.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 30,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Lacivərd",
          "value": "#0f172a"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Reflektor xətt, möhkəm düyməli ön hissə.",
      "Uyğun": "Logistika, servis, tikinti."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-06",
    "name": "Kombinezon (qırmızı reflektorlu)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_06.jpg",
    "images": [
      "assets/isci_geyim_06.jpg"
    ],
    "moq": 20,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 20,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Qırmızı",
          "value": "#b91c1c"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Yüksək görünürlük zolaqları, tam kəsim.",
      "Uyğun": "Neft-qaz, yol işləri, təhlükəsizlik."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-07",
    "name": "Forma dəsti (rəngli set)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_07.jpg",
    "images": [
      "assets/isci_geyim_07.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 30,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Mavi",
          "value": "#2563eb"
        },
        {
          "name": "Narıncı",
          "value": "#f97316"
        },
        {
          "name": "Boz",
          "value": "#9aa0a6"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Brend rənglərinə uyğun fərqli kombinasiyalar.",
      "Loqo": "Tikmə / termo çap (seçimlə)."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-08",
    "name": "Uniforma (reflektor zolaqlı)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_08.jpg",
    "images": [
      "assets/isci_geyim_08.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 30,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Tünd mavi",
          "value": "#0b1320"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "İki hissəli dəst, yüksək görünürlük.",
      "Uyğun": "Sənaye, təhlükəsizlik, logistika."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-09",
    "name": "Kombinezon (boz, fermuarlı)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_09.jpg",
    "images": [
      "assets/isci_geyim_09.jpg"
    ],
    "moq": 20,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 20,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Boz",
          "value": "#6b7280"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Ön fermuar, alət cibləri, rahat hərəkət.",
      "Uyğun": "Servis və istehsalat."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-10",
    "name": "Gödəkcə (boz-qırmızı yelekli)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_10.jpg",
    "images": [
      "assets/isci_geyim_10.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 30,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Boz",
          "value": "#6b7280"
        },
        {
          "name": "Qırmızı",
          "value": "#dc2626"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Rahat kəsim, çoxcibli dizayn.",
      "Uyğun": "Anbar və tikinti."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-11",
    "name": "İşçi gödəkcəsi (yaşıl-sarı)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_11.jpg",
    "images": [
      "assets/isci_geyim_11.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 30,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Yaşıl",
          "value": "#0f766e"
        },
        {
          "name": "Sarı",
          "value": "#facc15"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Yüngül və rahat, gündəlik iş üçün uyğundur.",
      "Loqo": "Tikmə / çap (seçimlə)."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-12",
    "name": "Yağış gödəkcəsi (sarı reflektorlu)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_12.jpg",
    "images": [
      "assets/isci_geyim_12.jpg"
    ],
    "moq": 20,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 20,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Sarı",
          "value": "#fde047"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Su keçirməz, yüksək görünürlük zolaqları.",
      "Uyğun": "Yağışlı hava, yol və tikinti işləri."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "workwear-13",
    "name": "İşçi gödəkcəsi (yaşıl-qara)",
    "category": "İşçi geyimi",
    "img": "assets/isci_geyim_13.jpg",
    "images": [
      "assets/isci_geyim_13.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 0
      },
      {
        "minQty": 30,
        "unitPrice": 0
      },
      {
        "minQty": 100,
        "unitPrice": 0
      }
    ],
    "base": 0,
    "variants": {
      "color": [
        {
          "name": "Yaşıl",
          "value": "#14532d"
        },
        {
          "name": "Qara",
          "value": "#111827"
        }
      ],
      "size": [
        "S",
        "M",
        "L",
        "XL",
        "XXL",
        "3XL"
      ]
    },
    "specs": {
      "Xüsusiyyət": "Möhkəm material, gündəlik istifadə üçün uyğundur.",
      "Ciblər": "Sinə və yan ciblər."
    },
    "terms": [
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "chair-covers",
    "name": "Stul örtükləri",
    "category": "Stul örtükləri",
    "img": "assets/chair-covers.svg",
    "images": [
      "assets/chair-covers.svg"
    ],
    "moq": 20,
    "tiers": [
      {
        "minQty": 1,
        "unitPrice": 10
      },
      {
        "minQty": 100,
        "unitPrice": 8
      }
    ],
    "base": 10,
    "variants": {
      "color": [
        {
          "name": "Ağ",
          "value": "#f6f6f6"
        },
        {
          "name": "Bej",
          "value": "#e7dccb"
        },
        {
          "name": "Qara",
          "value": "#222"
        }
      ],
      "size": [
        "Standart",
        "Premium"
      ]
    },
    "specs": {
      "Parça": "Atlas / Gabardin / Velur (seçimlə)",
      "Yuma": "30°C",
      "İstehsal müddəti": "5–12 gün"
    },
    "terms": [
      "Toplu sifarişlərdə endirim (demo).",
      "Rəng və model sifarişə görə."
    ]
  },
  {
    "id": "towels",
    "name": "Dəsmallar",
    "category": "Dəsmallar",
    "img": "assets/towels.svg",
    "images": [
      "assets/towels.svg"
    ],
    "moq": 50,
    "tiers": [
      {
        "minQty": 50,
        "unitPrice": 4.5
      },
      {
        "minQty": 200,
        "unitPrice": 3.9
      },
      {
        "minQty": 500,
        "unitPrice": 3.4
      }
    ],
    "base": 4.5,
    "variants": {
      "color": [
        {
          "name": "Ağ",
          "value": "#f6f6f6"
        },
        {
          "name": "Mavi",
          "value": "#2b6cb0"
        },
        {
          "name": "Qara",
          "value": "#222"
        }
      ],
      "size": [
        "50×90",
        "70×140",
        "100×150"
      ]
    },
    "specs": {
      "Material": "100% pambıq (seçimlə)",
      "Sıxlıq": "450–600 GSM",
      "Loqo": "Tikmə (seçimlə)",
      "İstehsal müddəti": "7–15 gün"
    },
    "terms": [
      "MOQ: 50 ədəd.",
      "Rəng, ölçü və loqo sifarişə görə."
    ]
  },
  {
    "id": "aprons",
    "name": "Önlüklər",
    "category": "Önlüklər",
    "img": "assets/onluk_04_craft_brown.jpg",
    "images": [
      "assets/onluk_04_craft_brown.jpg"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 30,
        "unitPrice": 7
      },
      {
        "minQty": 100,
        "unitPrice": 6.2
      },
      {
        "minQty": 300,
        "unitPrice": 5.4
      }
    ],
    "base": 7,
    "variants": {
      "color": [
        {
          "name": "Qırmızı",
          "value": "#d43c2f"
        },
        {
          "name": "Yaşıl",
          "value": "#1f7a3a"
        },
        {
          "name": "Mavi",
          "value": "#2563eb"
        }
      ],
      "size": [
        "Standart"
      ]
    },
    "specs": {
      "Material": "Gabardin / Oxford (seçimlə)",
      "Cib": "Ön cib (seçimlə)",
      "Loqo": "Çap/tikmə (seçimlə)",
      "İstehsal müddəti": "5–12 gün"
    },
    "terms": [
      "MOQ: 30 ədəd.",
      "Rəng və model sifarişə görə."
    ]
  },
  {
    "id": "apron",
    "name": "Klassik önlük (rəng seçimi)",
    "category": "Önlüklər",
    "img": "assets/apron-red.webp",
    "images": [
      "assets/apron-red.webp",
      "assets/apron-green.webp",
      "assets/apron-blue.webp"
    ],
    "moq": 30,
    "tiers": [
      {
        "minQty": 30,
        "unitPrice": 7
      },
      {
        "minQty": 100,
        "unitPrice": 6.2
      },
      {
        "minQty": 300,
        "unitPrice": 5.4
      }
    ],
    "base": 7,
    "variants": {
      "color": [
        {
          "name": "Qırmızı",
          "value": "#d43c2f"
        },
        {
          "name": "Yaşıl",
          "value": "#1f7a3a"
        },
        {
          "name": "Mavi",
          "value": "#2563eb"
        }
      ],
      "size": [
        "Standart"
      ]
    },
    "specs": {
      "Material": "Gabardin / Oxford (seçimlə)",
      "Cib": "Ön cib (seçimlə)",
      "Kəmər": "Tənzimlənən bağ",
      "Loqo": "Çap və ya tikmə (seçimlə)"
    },
    "terms": [
      "MOQ: 30 ədəd.",
      "İstənilən modeldə və materialda sifariş tikilməsi qəbul olunur.",
      "Uyğun qiymət — miqdara görə endirim (demo)."
    ]
  },
  {
    "id": "apron-chef-logo",
    "name": "Aşpaz önlüyü (loqo üçün)",
    "category": "Önlüklər",
    "img": "assets/onluk_01_chef.jpg",
    "images": [
      "assets/onluk_01_chef.jpg"
    ],
    "moq": 10,
    "tiers": [],
    "base": "",
    "variants": {
      "size": [
        "Standart"
      ],
      "color": [
        "Qara"
      ]
    },
    "specs": {
      "Parça": "Su itələyən, ləkəyə davamlı",
      "Rahatlıq": "Boyun və bel qayışı tənzimlənən",
      "Brend": "Loqo çap/tikmə üçün uyğundur"
    }
  },
  {
    "id": "apron-denim-waist",
    "name": "Denim bel önlüyü (cibli)",
    "category": "Önlüklər",
    "img": "assets/onluk_02_denim_waist.jpg",
    "images": [
      "assets/onluk_02_denim_waist.jpg"
    ],
    "moq": 10,
    "tiers": [],
    "base": "",
    "variants": {
      "size": [
        "Standart"
      ],
      "color": [
        "Denim"
      ]
    },
    "specs": {
      "Material": "Qalın denim",
      "Ciblər": "Geniş ön ciblər (kassa/alət üçün)",
      "İstifadə": "Kafe, barista, servis"
    }
  },
  {
    "id": "apron-denim-full",
    "name": "Denim tam önlük (alət cibləri)",
    "category": "Önlüklər",
    "img": "assets/onluk_03_denim_full.jpg",
    "images": [
      "assets/onluk_03_denim_full.jpg"
    ],
    "moq": 10,
    "tiers": [],
    "base": "",
    "variants": {
      "size": [
        "Standart"
      ],
      "color": [
        "Denim"
      ]
    },
    "specs": {
      "Material": "Aşınmaya davamlı denim",
      "Tikiş": "Gücləndirilmiş tikişlər",
      "Ciblər": "Alət və aksesuar üçün çoxcibli"
    }
  },
  {
    "id": "apron-craft-brown",
    "name": "Usta önlüyü (gücləndirilmiş)",
    "category": "Önlüklər",
    "img": "assets/onluk_04_craft_brown.jpg",
    "images": [
      "assets/onluk_04_craft_brown.jpg"
    ],
    "moq": 10,
    "tiers": [],
    "base": "",
    "variants": {
      "size": [
        "Standart"
      ],
      "color": [
        "Qəhvəyi"
      ]
    },
    "specs": {
      "Material": "Sərt kətan / dəri detallı",
      "Qoruma": "Emalatxana işləri üçün idealdır",
      "Ciblər": "Alətlər üçün bölməli"
    }
  },
  {
    "id": "tent-warehouse",
    "name": "Anbar / iri çadır (ağ, karkaslı)",
    "category": "Çadır",
    "img": "assets/cadir_01.jpg",
    "images": [
      "assets/cadir_01.jpg",
      "assets/cadir_02.jpg"
    ],
    "moq": 1,
    "tiers": [],
    "base": "",
    "variants": {
      "color": [
        {
          "name": "Ağ",
          "value": "#f6f6f6"
        }
      ],
      "size": [
        "6×12 m",
        "8×16 m",
        "10×20 m"
      ]
    },
    "specs": {
      "Material": "PVC branda / Oxford (seçimlə)",
      "Karkas": "Metal (galvaniz) karkas",
      "Yan örtük": "Tam / pəncərəli (seçimlə)",
      "İstifadə": "Anbar, istehsalat, tədbir"
    },
    "terms": [
      "İstənilən ölçü və modeldə sifariş qəbul olunur.",
      "Qiymət ölçü və komplektasiyadan asılıdır (qiymət: razılaşma ilə).",
      "İstehsal müddəti: 10–30 gün."
    ]
  },
  {
    "id": "canopy-cafe",
    "name": "Kafe üçün kölgəlik (qara)",
    "category": "Çadır",
    "img": "assets/cadir_05.jpg",
    "images": [
      "assets/cadir_05.jpg",
      "assets/cadir_05.jpg"
    ],
    "moq": 1,
    "tiers": [],
    "base": "",
    "variants": {
      "color": [
        {
          "name": "Qara",
          "value": "#111111"
        },
        {
          "name": "Bej",
          "value": "#e8ddcc"
        }
      ],
      "size": [
        "3×3 m",
        "3×6 m",
        "4×8 m"
      ]
    },
    "specs": {
      "Material": "Su keçirməz branda / akril (seçimlə)",
      "Karkas": "Metal konstruksiya",
      "Montaj": "Sahədə quraşdırma (razılaşma ilə)",
      "İstifadə": "Kafe, restoran, açıq məkan"
    },
    "terms": [
      "İstənilən model və materialda sifariş qəbul olunur.",
      "Loqo/brand üçün çap mümkündür.",
      "Qiymət: ölçü və dizayna görə."
    ]
  },
  {
    "id": "awning-orange",
    "name": "Teras kölgəliyi (tünd narıncı)",
    "category": "Çadır",
    "img": "assets/cadir_03.jpg",
    "images": [
      "assets/cadir_03.jpg"
    ],
    "moq": 1,
    "tiers": [],
    "base": "",
    "variants": {
      "color": [
        {
          "name": "Narıncı",
          "value": "#c65a2b"
        }
      ],
      "size": [
        "Standart",
        "Ölçüyə görə"
      ]
    },
    "specs": {
      "Material": "Akril / PVC (seçimlə)",
      "Konstruksiya": "Metal/taxta karkas (seçimlə)",
      "İstifadə": "Teras, vitrin, giriş"
    },
    "terms": [
      "Ölçü, rəng və model sifarişə görə hazırlanır.",
      "Uyğun qiymət — miqdara görə endirim (demo)."
    ]
  },
  {
    "id": "umbrella-pool",
    "name": "Böyük bağ çətiri (hovuz üçün)",
    "category": "Çadır",
    "img": "assets/cadir_04.jpg",
    "images": [
      "assets/cadir_04.jpg"
    ],
    "moq": 1,
    "tiers": [],
    "base": "",
    "variants": {
      "color": [
        {
          "name": "Boz",
          "value": "#6b7280"
        }
      ],
      "size": [
        "Ø 3 m",
        "Ø 3.5 m",
        "Ø 4 m"
      ]
    },
    "specs": {
      "Material": "UV qoruyucu parça (seçimlə)",
      "Dirək": "Alüminium/metal",
      "İstifadə": "Bağ, hovuz, kafe"
    },
    "terms": [
      "Rəng və ölçü sifarişə görə.",
      "Qiymət: razılaşma ilə."
    ]
  },
  {
    "id": "awning-terrace",
    "name": "Uzun teras kölgəliyi (kafe)",
    "category": "Çadır",
    "img": "assets/cadir_05.jpg",
    "images": [
      "assets/cadir_05.jpg",
      "assets/cadir_03.jpg"
    ],
    "moq": 1,
    "tiers": [],
    "base": "",
    "variants": {
      "color": [
        {
          "name": "Bej",
          "value": "#e8ddcc"
        }
      ],
      "size": [
        "Ölçüyə görə"
      ]
    },
    "specs": {
      "Material": "PVC / akril (seçimlə)",
      "Konstruksiya": "Metal karkas",
      "İstifadə": "Restoran, kafe, açıq məkan"
    },
    "terms": [
      "İstənilən modeldə sifariş tikilməsi qəbul olunur.",
      "Uyğun qiymət (razılaşma ilə)."
    ]
  },
  {
    "id": "tent-event-long",
    "name": "Uzun tədbir çadırı (ağ)",
    "category": "Çadır",
    "img": "assets/cadir_02.jpg",
    "images": [
      "assets/cadir_02.jpg",
      "assets/cadir_06.jpg"
    ],
    "moq": 1,
    "tiers": [],
    "base": "",
    "variants": {
      "color": [
        {
          "name": "Ağ",
          "value": "#f6f6f6"
        }
      ],
      "size": [
        "6×12 m",
        "8×20 m",
        "10×30 m"
      ]
    },
    "specs": {
      "Material": "PVC branda (seçimlə)",
      "Karkas": "Metal karkas",
      "Yan örtük": "Tam / pəncərəli (seçimlə)",
      "İstifadə": "Tədbir, sərgi, anbar"
    },
    "terms": [
      "Ölçü və komplektasiya sifarişə görə.",
      "Qiymət: razılaşma ilə."
    ]
  },
  {
    "id": "tent-desert-hangar",
    "name": "Sənaye tipli çadır (səhrada/anbarda)",
    "category": "Çadır",
    "img": "assets/cadir_06.jpg",
    "images": [
      "assets/cadir_06.jpg"
    ],
    "moq": 1,
    "tiers": [],
    "base": "",
    "variants": {
      "color": [
        {
          "name": "Ağ",
          "value": "#f2f2f2"
        }
      ],
      "size": [
        "Ölçüyə görə"
      ]
    },
    "specs": {
      "Material": "PVC branda (qalın)",
      "Karkas": "Galvaniz metal",
      "Qapı": "Sürüşən / pərdə (seçimlə)"
    },
    "terms": [
      "İstənilən ölçü və modeldə sifariş qəbul olunur.",
      "Uyğun qiymət (razılaşma ilə)."
    ]
  },
  {
    "id": "tent-medical",
    "name": "Brendli tibb/sərgi çadırı",
    "category": "Çadır",
    "img": "assets/tent-medical-pop.jfif",
    "images": [
      "assets/tent-medical-pop.jfif"
    ],
    "moq": 1,
    "tiers": [],
    "base": "",
    "variants": {
      "color": [
        {
          "name": "Boz",
          "value": "#9aa0a6"
        },
        {
          "name": "Ağ",
          "value": "#f6f6f6"
        }
      ],
      "size": [
        "3×3 m",
        "3×6 m"
      ]
    },
    "specs": {
      "Material": "Oxford / Polyester (seçimlə)",
      "Çap": "Tam print / loqo",
      "Yan örtük": "Şəffaf / mesh / tam örtük (seçimlə)"
    },
    "terms": [
      "İstənilən dizaynda (print) sifariş qəbul olunur.",
      "Qiymət: razılaşma ilə."
    ]
  },
  {
    "id": "tent-popup-black",
    "name": "Qatlanan pop‑up çadır (qara, şüşəli)",
    "category": "Çadır",
    "img": "assets/cadir_10.jpg",
    "images": [
      "assets/cadir_10.jpg"
    ],
    "moq": 1,
    "tiers": [],
    "base": "",
    "variants": {
      "color": [
        {
          "name": "Qara",
          "value": "#111111"
        }
      ],
      "size": [
        "3×3 m",
        "3×4.5 m"
      ]
    },
    "specs": {
      "Material": "Oxford / PVC (seçimlə)",
      "Yan pəncərə": "Şəffaf pəncərə (seçimlə)",
      "Daşıma": "Yığcam, rahat"
    },
    "terms": [
      "İstənilən modeldə və materialda sifariş tikilməsi qəbul olunur.",
      "Uyğun qiymət (razılaşma ilə)."
    ]
  },
  {
    "id": "paltar-ortuyu-uzun-fermuarli",
    "name": "Paltar örtüyü (uzun, fermuarlı)",
    "category": "Paltar örtüyü",
    "img": "assets/paltar_ortuyu_01.jpg",
    "images": [
      "assets/paltar_ortuyu_01.jpg",
      "assets/paltar_ortuyu_02.jpg",
      "assets/paltar_ortuyu_03.jpg"
    ],
    "price": "",
    "features": [
      "Toz və ləkəyə qarşı qoruma",
      "Fermuar bağlanma – asan istifadə",
      "Şəffaf pəncərə – içini görmək olur"
    ]
  },
  {
    "id": "paltar-ortuyu-premium-bordo",
    "name": "Paltar örtüyü (premium, daşıma saplı)",
    "category": "Paltar örtüyü",
    "img": "assets/paltar_ortuyu_04.jpg",
    "images": [
      "assets/paltar_ortuyu_04.jpg"
    ],
    "price": "",
    "features": [
      "Daşıma sapı – səyahət üçün rahat",
      "Yumşaq, qalın parça – daha dayanıqlı",
      "Fermuarlı bağlanma"
    ]
  },
  {
    "id": "paltar-ortuyu-olcu-seti",
    "name": "Paltar örtüyü (ölçü seti S/M/L)",
    "category": "Paltar örtüyü",
    "img": "assets/paltar_ortuyu_05.jpg",
    "images": [
      "assets/paltar_ortuyu_05.jpg"
    ],
    "price": "",
    "features": [
      "S/M/L seçimləri – fərqli geyimlər üçün",
      "Tozdan qoruyur, şkafı səliqəli saxlayır",
      "Yüngül və qatlanır"
    ]
  },
  {
    "id": "paltar-ortuyu-set-qara",
    "name": "Paltar örtüyü (set, çoxlu ədəd)",
    "category": "Paltar örtüyü",
    "img": "assets/paltar_ortuyu_06.jpg",
    "images": [
      "assets/paltar_ortuyu_06.jpg",
      "assets/paltar_ortuyu_07.jpg"
    ],
    "price": "",
    "features": [
      "Set formasında – toplu istifadə üçün",
      "Şəffaf pəncərə – etiketləməyə ehtiyac yoxdur",
      "Gündəlik və mövsümi saxlanma üçün ideal"
    ]
  },
  {
    "id": "paltar-ortuyu-luks-bej",
    "name": "Paltar örtüyü (lüks, bej)",
    "category": "Paltar örtüyü",
    "img": "assets/paltar_ortuyu_08.jpg",
    "images": [
      "assets/paltar_ortuyu_08.jpg"
    ],
    "price": "",
    "features": [
      "Estetik görünüş – butik və ev üçün",
      "Qat-qat qoruma – zərif parçalar üçün",
      "Uzunömürlü material"
    ]
  },
  {
    "id": "masin-tent-000",
    "name": "Pickup yük tenti (qara – premium)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_10.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "Səliqəli premium görünüş – su keçirməz səth, tez bərkidilən kordon sistemi və uzunömürlü tikiliş.",
    "specs": [
      [
        "Material",
        "PVC / brezent (seçimə görə)"
      ],
      [
        "Rəng",
        "Qara"
      ],
      [
        "Bərkidilmə",
        "Kordon + metal halqa"
      ],
      [
        "Üstünlük",
        "Yüksək su keçirməzlik"
      ],
      [
        "Uyğunluq",
        "Pickup və yük platformaları"
      ]
    ],
    "terms": [
      "Ölçü avtomobilə görə hazırlanır.",
      "İstəyə görə brend/loqo əlavə olunur.",
      "Qiymət: razılaşma ilə."
    ]
  },
  {
    "id": "masin-tent-009",
    "name": "Tent materialı və aksesuarları (komplekt)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_09.jpg",
    "moq": "1 dəst",
    "base": "",
    "tiers": [],
    "desc": "Tent parçası + halqa sistemi – müxtəlif rəng və qalınlıq seçimləri, tez quraşdırma üçün hazır həll.",
    "specs": [
      [
        "Material",
        "PVC tent parçası"
      ],
      [
        "Aksesuar",
        "Metal halqa + kordon"
      ],
      [
        "Seçimlər",
        "Rəng / qalınlıq"
      ],
      [
        "İstifadə",
        "Yük maşını, qoşqu, platforma"
      ],
      [
        "Xüsusiyyət",
        "Suya və küləyə davamlı"
      ]
    ],
    "terms": [
      "İstəyə görə kəsim və tikiliş edilir.",
      "Kənar tikişlər möhkəmləndirilir.",
      "Qiymət: razılaşma ilə."
    ]
  },
  {
    "id": "masin-tent-010",
    "name": "Pickup tenti (yağışa davamlı)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_11.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "Gündəlik istifadə üçün ideal – suyu saxlayan səth, möhkəm dartılma və kənarlarda etibarlı bərkidilmə.",
    "specs": [
      [
        "Material",
        "PVC / su keçirməz örtük"
      ],
      [
        "Rəng",
        "Boz / qara ton"
      ],
      [
        "Bərkidilmə",
        "Metal halqa + qarmaq"
      ],
      [
        "Üstünlük",
        "Yağışda maksimum qoruma"
      ],
      [
        "Uyğunluq",
        "Pickup yük hissəsi"
      ]
    ],
    "terms": [
      "Ölçü və forma avtomobilə görə hazırlanır.",
      "İstəyə görə əlavə kənar qoruyucu lent.",
      "Qiymət: razılaşma ilə."
    ]
  },
  {
    "id": "masin-tent-011",
    "name": "Qayıq/yaxta örtüyü (qoruyucu tent)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_12.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "Daşınma və saxlanma üçün güclü qoruma – küləyə davamlı, su keçirməz və möhkəm bərkidilmə nöqtələri.",
    "specs": [
      [
        "Material",
        "Brezent / PVC (seçimə görə)"
      ],
      [
        "Rəng",
        "Boz"
      ],
      [
        "Bərkidilmə",
        "Kordon + kənar halqalar"
      ],
      [
        "Üstünlük",
        "Günəş və yağışdan qoruma"
      ],
      [
        "İstifadə",
        "Qayıq, qoşqu, xüsusi yüklər"
      ]
    ],
    "terms": [
      "Ölçü obyektə görə hazırlanır.",
      "İstəyə görə əlavə fermuar/pəncərə.",
      "Qiymət: razılaşma ilə."
    ]
  },
  {
    "id": "masin-tent-001",
    "name": "Maşın tenti (mavi – klassik)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_08.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "Klassik mavi tent – səliqəli görünüş, yüksək su keçirməzlik və möhkəm halqa sistemi.",
    "specs": [
      [
        "Material",
        "PVC 700–900 GSM"
      ],
      [
        "Rəng",
        "Mavi"
      ],
      [
        "Halqa",
        "Metal halqa + kordon"
      ],
      [
        "Davamlılıq",
        "Yüksək"
      ],
      [
        "İstifadə",
        "Şəhərdaxili və rayon daşımaları"
      ]
    ],
    "terms": [
      "İstənilən ölçü və modeldə tikilir.",
      "İstəyə görə əlavə qapı/pəncərə.",
      "Qiymət: razılaşma ilə."
    ]
  },
  {
    "id": "masin-tent-002",
    "name": "Maşın tenti (qoşqu/treyler)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_02.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "Qoşqu və treylerlər üçün möhkəm tent – kənarları halqalı, gərgin duruş üçün düzgün kəsim.",
    "specs": [
      [
        "Material",
        "PVC tent parça (650–900 GSM)"
      ],
      [
        "Kənar tikiş",
        "Gücləndirilmiş lent + ikiqat tikiş"
      ],
      [
        "Halqalar",
        "Metal halqa (opsional)"
      ],
      [
        "Bərkidilmə",
        "Kordon/rezin/kəmər"
      ],
      [
        "İstifadə",
        "Yükü yağış, toz və günəşdən qoruyur"
      ]
    ],
    "terms": [
      "İstənilən ölçüdə hazırlanır.",
      "Şəffaf pəncərə (opsional).",
      "Qısa istehsal müddəti (iş qrafikinə görə).",
      "Qiymət: ölçü və aksesuardan asılıdır."
    ]
  },
  {
    "id": "masin-tent-003",
    "name": "Maşın tenti (yük maşını)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_01.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "Yük maşınları üçün su keçirməyən, möhkəm tent. Ölçü və kəsim tam avtomobilə uyğun hazırlanır.",
    "specs": [
      [
        "Material",
        "PVC tent parça (istəyə görə 650–900 GSM)"
      ],
      [
        "Su keçirməzlik",
        "Yüksək (yağışa davamlı)"
      ],
      [
        "UV qoruma",
        "Günəşə davamlı qat (opsional)"
      ],
      [
        "Bərkidilmə",
        "Halqa + kəmər/rezin (istəyə görə)"
      ],
      [
        "İstehsal",
        "Sifarişə uyğun tikilir"
      ]
    ],
    "terms": [
      "Ölçüyə görə tikilir, yerində ölçü alma mümkündür.",
      "Rəng seçimi: mavi / boz / yaşıl / qara.",
      "Logo (çap/tikmə) – istəyə görə.",
      "Qiymət ölçü və materialdan asılıdır (razılaşma ilə)."
    ]
  },
  {
    "id": "masin-tent-004",
    "name": "Maşın tenti (pəncərəli)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_06.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "Şəffaf pəncərəli tent – nəzarət və işıq üçün. Servis və xüsusi iş maşınlarında çox istifadə olunur.",
    "specs": [
      [
        "Material",
        "PVC tent parça + şəffaf PVC pəncərə"
      ],
      [
        "Pəncərə",
        "Sızdırmaz tikiş/qaynaq"
      ],
      [
        "Kənar",
        "Gücləndirilmiş"
      ],
      [
        "Məqsəd",
        "Xüsusi iş maşınları / servis"
      ],
      [
        "Rəng",
        "İstəyə görə"
      ]
    ],
    "terms": [
      "Pəncərə ölçüsü və sayı sifarişə görə.",
      "Su keçirməzlik qorunur.",
      "Qiymət: pəncərə sayına və ölçüyə görə."
    ]
  },
  {
    "id": "masin-tent-005",
    "name": "Pick-up tenti (kabinəli)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_04.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "Pick-up üçün kabinəli tent – yük hissəsini tam bağlayır, rahat açılıb-bağlanır.",
    "specs": [
      [
        "Material",
        "PVC/Canvas (istəyə görə)"
      ],
      [
        "Fermuar",
        "Yüksək keyfiyyətli (opsional)"
      ],
      [
        "Konstruksiya",
        "Çərçivəyə uyğun kəsim"
      ],
      [
        "Qoruma",
        "Yağış/toz/günəşə qarşı"
      ],
      [
        "Rəng",
        "İstəyə görə"
      ]
    ],
    "terms": [
      "Modelə uyğun ölçü alınır.",
      "Fermuarlı qapı/pəncərə əlavə oluna bilər.",
      "Qiymət razılaşma ilə."
    ]
  },
  {
    "id": "masin-tent-006",
    "name": "Maşın tenti (premium tikiş)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_05.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "Premium tikişli tent – daha güclü kənar tikiş və aksessuarlarla uzunömürlü istifadə.",
    "specs": [
      [
        "Material",
        "PVC 900 GSM (opsional)"
      ],
      [
        "Tikiş",
        "İkiqat + gücləndirilmiş kənar"
      ],
      [
        "Aksessuar",
        "Metal halqa / kəmər sistemi"
      ],
      [
        "Davamlılıq",
        "Ağır yüklər üçün uyğundur"
      ],
      [
        "Zəmanət",
        "İşə görə (demo)"
      ]
    ],
    "terms": [
      "Ağır yüklər və uzun məsafə üçün ideal.",
      "Rəng və ölçü seçimi var.",
      "Qiymət: ölçü/material/aksesuardan asılıdır."
    ]
  },
  {
    "id": "masin-tent-007",
    "name": "Maşın tenti (yaşıl – iqtisadi)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_07.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "İqtisadi tent – gündəlik istifadə üçün etibarlı, yüngül və münasib material seçimi.",
    "specs": [
      [
        "Material",
        "PVC 650–700 GSM (opsional)"
      ],
      [
        "Qoruma",
        "Toz/yağış"
      ],
      [
        "Kənar",
        "Standart gücləndirmə"
      ],
      [
        "Rəng",
        "Yaşıl (opsional digər rənglər)"
      ],
      [
        "Uyğunluq",
        "Ölçüyə görə"
      ]
    ],
    "terms": [
      "Münasib qiymət üçün ən çox seçilən variant.",
      "Ölçü və kəsim sifarişə görə.",
      "Qiymət: razılaşma ilə."
    ]
  },
  {
    "id": "masin-tent-008",
    "name": "Maşın tenti (xüsusi kuzov)",
    "category": "Maşın tentləri",
    "img": "assets/masin_tent_03.jpg",
    "moq": "1 ədəd",
    "base": "",
    "tiers": [],
    "desc": "Xüsusi kuzovlar üçün tent – kəsim və montaj tam uyğun hazırlanır.",
    "specs": [
      [
        "Material",
        "PVC tent parça"
      ],
      [
        "Kəsim",
        "Modelə uyğun"
      ],
      [
        "Bərkidilmə",
        "Kordon/rezin/kəmər"
      ],
      [
        "Davamlılıq",
        "Yüksək"
      ],
      [
        "İstifadə",
        "Servis / daşınma / tədbir"
      ]
    ],
    "terms": [
      "Ölçü/modelə görə hazırlayırıq.",
      "İstəyə görə əlavə pəncərə/qapı.",
      "Qiymət: razılaşma ilə."
    ]
  },
  {
    "id": "bag-mebeli-01",
    "category": "Bağ Mebeli",
    "name": "Bağ yelləncəyi (tentli, yumşaq oturacaqlı)",
    "img": "assets/bag_mebeli_01.jfif",
    "images": [
      "assets/bag_mebeli_01.jfif"
    ],
    "moq": 1,
    "base": "",
    "tiers": [],
    "variants": {
      "color": [
        {
          "name": "Boz",
          "value": "#9aa0a6"
        },
        {
          "name": "Bej",
          "value": "#d6c5a3"
        }
      ],
      "size": [
        "Standart"
      ]
    },
    "desc": "Geniş 3 nəfərlik bağ yelləncəyi. Günəşdən qoruyan tənzimlənən tent və qalın yastıqlar ilə rahat istirahət üçün idealdır.",
    "specs": [
      {
        "k": "İstifadə",
        "v": "Bağ / həyət / veranda"
      },
      {
        "k": "Karkas",
        "v": "Metal konstruksiya"
      },
      {
        "k": "Üst örtük",
        "v": "Suya davamlı tent"
      }
    ],
    "points": [
      "Tənzimlənən günəşlik (tent)",
      "Rahat oturacaq və yastıqlar",
      "Stabil metal karkas"
    ]
  },
  {
    "id": "bag-mebeli-02",
    "category": "Bağ Mebeli",
    "name": "Premium bağ yelləncəyi (taxta karkas, tentli)",
    "img": "assets/bag_mebeli_02.jfif",
    "images": [
      "assets/bag_mebeli_02.jfif"
    ],
    "moq": 1,
    "base": "",
    "tiers": [],
    "variants": {
      "color": [
        {
          "name": "Qəhvəyi",
          "value": "#7a5b3a"
        },
        {
          "name": "Boz",
          "value": "#6b7280"
        }
      ],
      "size": [
        "Standart"
      ]
    },
    "desc": "Zövqlü dizaynlı, taxta görkəmli karkaslı yelləncək. Yumşaq döşəklər və geniş tent sayəsində həm rahat, həm də estetik görünüş yaradır.",
    "specs": [
      {
        "k": "İstifadə",
        "v": "Bağ / terras / hovuz yanı"
      },
      {
        "k": "Karkas",
        "v": "Taxta görkəmli möhkəm konstruksiya"
      },
      {
        "k": "Oturacaq",
        "v": "Yumşaq döşək + yastıqlar"
      }
    ],
    "points": [
      "Premium dizayn və rahatlıq",
      "Geniş tent – kölgə daha çox",
      "Möhkəm baza və dayanıqlı konstruksiya"
    ]
  },
  {
    "id": "pergola",
    "name": "Pergola (kölgəlik sistemi)",
    "category": "Pergola",
    "img": "assets/pergola.jpg",
    "images": [
      "assets/pergola.jpg"
    ],
    "moq": 1,
    "tiers": [
      { "minQty": 1, "unitPrice": 0 }
    ],
    "base": 0,
    "variants": {},
    "specs": {
      "İstifadə": "Həyət, teras, bağ, restoran/kafe",
      "Material": "Parça / metal konstruksiya (sifarişlə)",
      "Ölçü": "Məkanınıza uyğun (sifarişlə)",
      "Qeyd": "Qiymət ölçü və modelə görə dəyişir"
    },
    "terms": [
      "Ölçü götürmə və dizayn razılaşması",
      "İstehsal və quraşdırma müddəti sifarişdən asılıdır",
      "Çatdırılma/quraşdırma şərtləri razılaşdırılır"
    ],
    "label": "Yeni"
  }
,
  {
    "id": "hovuz_ortuyu",
    "name": "Hovuz örtüyü (mühafizə sistemi)",
    "category": "Hovuz örtüyü",
    "img": "assets/hovuz_ortuyu_01.jpg",
    "images": [
      "assets/hovuz_ortuyu_01.jpg",
      "assets/hovuz_ortuyu_02.jpg"
    ],
    "moq": 1,
    "tiers": [
      { "minQty": 1, "unitPrice": 0 }
    ],
    "base": 0,
    "variants": {},
    "specs": {
      "Təyinat": "Hovuzun toz, yarpaq və kirdən qorunması",
      "İstifadə": "Mövsümi və gündəlik örtmə",
      "Material": "Suya davamlı tent/parça (sifarişlə)",
      "Ölçü": "Hovuz ölçüsünə uyğun (sifarişlə)",
      "Qeyd": "Qiymət ölçü və materiala görə dəyişir"
    },
    "terms": [
      "Ölçü dəqiqləşdirildikdən sonra istehsal olunur",
      "Çatdırılma və quraşdırma şərtləri razılaşdırılır"
    ],
    "label": "Yeni"
  }
,
  {
    "id": "jilet_reflektor_qirmizi",
    "name": "Jilet (reflektor) — qırmızı",
    "category": "Jilet",
    "img": "assets/jilet_reflektor_qirmizi.jpg",
    "images": [
      "assets/jilet_reflektor_qirmizi.jpg"
    ],
    "moq": 10,
    "tiers": [
      { "minQty": 1, "unitPrice": 0 }
    ],
    "base": 0,
    "variants": {
      "size": ["S", "M", "L", "XL", "XXL", "3XL"]
    },
    "specs": {
      "Təyinat": "İşçi təhlükəsizlik geyimi",
      "Xüsusiyyət": "Reflektor lentli, çox ciblidir",
      "Loqo": "Tikmə/çap (sifarişlə)",
      "Rəng": "Qırmızı"
    },
    "terms": [
      "Ölçü və loqo razılaşdırılır",
      "İstehsal müddəti sifarişdən asılıdır"
    ],
    "label": "Yeni"
  },
  {
    "id": "jilet_reflektor_moru",
    "name": "Jilet (reflektor) — mor",
    "category": "Jilet",
    "img": "assets/jilet_reflektor_moru.jpg",
    "images": [
      "assets/jilet_reflektor_moru.jpg"
    ],
    "moq": 10,
    "tiers": [
      { "minQty": 1, "unitPrice": 0 }
    ],
    "base": 0,
    "variants": {
      "size": ["S", "M", "L", "XL", "XXL", "3XL"]
    },
    "specs": {
      "Təyinat": "İşçi təhlükəsizlik geyimi",
      "Xüsusiyyət": "Reflektor lentli, çox ciblidir",
      "Loqo": "Tikmə/çap (sifarişlə)",
      "Rəng": "Mor"
    },
    "terms": [
      "Ölçü və loqo razılaşdırılır",
      "İstehsal müddəti sifarişdən asılıdır"
    ],
    "label": "Yeni"
  },
  {
    "id": "jilet_sisirdilmis",
    "name": "Jilet (şişirdilmiş) — loqolu",
    "category": "Jilet",
    "img": "assets/jilet_sisirdilmis.jpg",
    "images": [
      "assets/jilet_sisirdilmis.jpg"
    ],
    "moq": 10,
    "tiers": [
      { "minQty": 1, "unitPrice": 0 }
    ],
    "base": 0,
    "variants": {
      "color": [
        { "name": "Qırmızı", "value": "#b3192d" },
        { "name": "Boz", "value": "#5b5f66" },
        { "name": "Lacivərd", "value": "#1b2a44" },
        { "name": "Yaşıl", "value": "#1f6b3a" }
      ],
      "size": ["S", "M", "L", "XL", "XXL", "3XL"]
    },
    "specs": {
      "Təyinat": "Soyuq havada iş geyimi",
      "Xüsusiyyət": "Şişirdilmiş (isti saxlayır)",
      "Loqo": "Tikmə/çap (sifarişlə)",
      "Cib": "Yan ciblər"
    },
    "terms": [
      "Rəng və ölçü seçimi",
      "Loqo yerləşimi razılaşdırılır"
    ],
    "label": "Yeni"
  }
,
  {
    "id": "tibbi_forma_lacivert",
    "name": "Tibbi forma — lacivərd (V-yaxa)",
    "category": "Tibbi forma",
    "img": "assets/tibbi_forma_01.jpg",
    "images": ["assets/tibbi_forma_01.jpg"],
    "moq": 5,
    "tiers": [{ "minQty": 1, "unitPrice": 0 }],
    "base": 0,
    "variants": {
      "size": ["S","M","L","XL","XXL","3XL"]
    },
    "specs": {
      "Təyinat": "Həkim və tibb personalı üçün",
      "Model": "V-yaxa, rahat kəsim",
      "Material": "Yüngül və nəfəsalan parça",
      "Rəng": "Lacivərd"
    },
    "terms": ["Loqo tikmə mümkündür","Topdan sifariş mümkündür"],
    "label": "Yeni"
  },
  {
    "id": "tibbi_forma_bordo",
    "name": "Tibbi forma — bordo",
    "category": "Tibbi forma",
    "img": "assets/tibbi_forma_02.jpg",
    "images": ["assets/tibbi_forma_02.jpg"],
    "moq": 5,
    "tiers": [{ "minQty": 1, "unitPrice": 0 }],
    "base": 0,
    "variants": {
      "size": ["S","M","L","XL","XXL","3XL"]
    },
    "specs": {
      "Təyinat": "Tibb bacısı və klinika personalı üçün",
      "Model": "Düyməli, klassik kəsim",
      "Material": "Rahat və davamlı parça",
      "Rəng": "Bordo"
    },
    "terms": ["Loqo əlavə edilə bilər","Topdan sifariş mümkündür"],
    "label": "Yeni"
  },
  {
    "id": "tibbi_forma_mavi",
    "name": "Tibbi forma — açıq mavi",
    "category": "Tibbi forma",
    "img": "assets/tibbi_forma_03.jpg",
    "images": ["assets/tibbi_forma_03.jpg"],
    "moq": 5,
    "tiers": [{ "minQty": 1, "unitPrice": 0 }],
    "base": 0,
    "variants": {
      "size": ["S","M","L","XL","XXL","3XL"]
    },
    "specs": {
      "Təyinat": "Hospital və klinikalar üçün",
      "Model": "Düyməli, iki cib",
      "Material": "Yüngül və nəfəsalan",
      "Rəng": "Açıq mavi"
    },
    "terms": ["Loqo tikmə mümkündür","Sifarişlə istehsal olunur"],
    "label": "Yeni"
  },
  {
    "id": "logo-capli-bez-canta",
    "name": "Logo çaplı bez çanta",
    "category": "Logo çaplı bez çanta",
    "img": "assets/bez_canta_01.jfif",
    "images": [
      "assets/bez_canta_01.jfif",
      "assets/bez_canta_02.jfif",
      "assets/bez_canta_03.jfif",
      "assets/bez_canta_04.jfif"
    ],
    "moq": 100,
    "tiers": [
      { "minQty": 100, "unitPrice": 2.8 },
      { "minQty": 300, "unitPrice": 2.4 },
      { "minQty": 500, "unitPrice": 2.1 }
    ],
    "base": 2.8,
    "variants": {
      "color": [
        { "name": "Təbii", "value": "#d7c3a3" },
        { "name": "Qara", "value": "#1f2937" }
      ],
      "size": ["35x40 sm", "38x42 sm", "Sifarişlə"]
    },
    "specs": {
      "Material": "Bez / kanvas parça",
      "Loqo": "Çap və ya tikmə",
      "İstehsal müddəti": "4–10 gün"
    },
    "terms": ["Topdan sifariş üçündür", "Loqo dizaynı sifarişə görə hazırlanır"],
    "label": "Yeni"
  }

];


const CONTACT = {
  whatsappNumber: "994777198592", // change later
  phoneNumber: "+994777198592",   // change later
  instagramUrl: "https://www.instagram.com/idea_textile.az/"
};

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));


function setBodyRoute(route){
  document.body.classList.remove("route-home");
  if (route === "/") document.body.classList.add("route-home");
}

function money(n){ return `₼${Number(n).toFixed(2)}`; }

function unitPriceForQty(product, qty){
  qty = Math.max(1, Number(qty) || 1);
  const tiers = (product.tiers || []).slice().sort((a,b)=>b.minQty-a.minQty);
  for (const t of tiers){
    if (qty >= t.minQty) return Number(t.unitPrice);
  }
  // fallback
  const last = tiers[tiers.length-1];
  return Number(last?.unitPrice || product.base || 0);
}

function priceRange(product){
  // Qiymət yazılmayıbsa — göstərmə
  const hasBase = (product.base !== "" && product.base !== null && product.base !== undefined);
  const hasTiers = (product.tiers && product.tiers.length > 0);
  if(!hasBase && !hasTiers) return "";
  const prices = [];
  if(hasBase) prices.push(Number(product.base));
  (product.tiers||[]).forEach(t => prices.push(Number(t.unitPrice)));
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  if(!isFinite(min) || !isFinite(max)) return "";
  return (min === max) ? money(min) : `${money(min)} – ${money(max)}`;
}

/** Simple router (hash) **/
const views = {
  home: $("#homeView"),
  products: $("#productsView"),
  detail: $("#detailView"),
  contact: $("#contactView"),
  media: $("#mediaView"),
  homeExtra: $("#homeExtra"),
};

function setActiveNav(route){
  $$(".nav__link").forEach(a => {
    a.classList.toggle("is-active", a.dataset.route === route);
  });
}

function setBreadcrumb(parts){
  const el = $("#breadcrumb");
  el.innerHTML = "";
  parts.forEach((p, i) => {
    if (i > 0){
      const sep = document.createElement("span");
      sep.className = "sep";
      sep.textContent = "›";
      el.appendChild(sep);
    }
    if (p.href){
      const a = document.createElement("a");
      a.href = p.href;
      a.textContent = p.label;
      el.appendChild(a);
    } else {
      const span = document.createElement("span");
      span.textContent = p.label;
      el.appendChild(span);
    }
  });
}

function showView(which){
  Object.values(views).forEach(v => v.hidden = true);
  views[which].hidden = false;
  if (views.homeExtra) views.homeExtra.hidden = which !== "home";
}

function uniq(arr){ return Array.from(new Set(arr)); }

function getCategories(){
  const cats = uniq(PRODUCTS.map(p => p.category)).sort((a,b)=>a.localeCompare(b, "az"));
  return cats.map(name => {
    const items = PRODUCTS.filter(p => p.category === name);
    return { name, count: items.length, img: (items[0] && items[0].img) ? items[0].img : "" };
  });
}

function setProductsMode(mode, titleText){
  // mode: "categories" | "categoryList"
  const h1 = $("#productsView .h1");
  h1.textContent = titleText || "Məhsullar";

  const search = $("#search");
  const select = $("#category");

  if (mode === "categories"){
    // Show only category tiles (one per category)
    select.hidden = true;
    search.placeholder = "Kateqoriya axtar...";
  } else {
    // Show product list inside a category
    select.hidden = false;
    search.placeholder = "Məhsul axtar...";
  }
}

function renderCategories(){
  const q = ($("#search").value || "").trim().toLowerCase();
  const grid = $("#grid");
  grid.innerHTML = "";

  const categories = getCategories().filter(c => !q || c.name.toLowerCase().includes(q));

  categories.forEach(c => {
    const card = document.createElement("a");
    card.className = "card";
    card.href = `#/category/${encodeURIComponent(c.name)}`;

    card.innerHTML = `
      <div class="card__imgWrap">
        ${c.img ? `<img class="card__img" src="${c.img}" alt="${c.name}">` : `<div class="card__imgPlaceholder"></div>`}
      </div>
      <div class="card__body">
        <div class="card__titleRow">
          <h3 class="card__title">${c.name}</h3>
          <div class="card__price">${c.count} məhsul</div>
        </div>
        <div class="card__meta">
          <div class="tag">Kateqoriya</div>
          <div class="tag tag--soft">Hamısına bax</div>
          <span class="arrow">→</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  if (categories.length === 0){
    const empty = document.createElement("div");
    empty.className = "muted";
    empty.style.padding = "18px 4px";
    empty.textContent = "Heç nə tapılmadı.";
    grid.appendChild(empty);
  }
}

function renderGridInCategory(categoryName){
  // Ensure dropdown has categories
  renderCategorySelect();
  $("#category").value = categoryName;
  renderGrid();
}

function router(){
  const hash = location.hash.replace("#", "") || "/";
  // Home-only background toggle
  setBodyRoute(hash === "/" ? "/" : "/not-home");
  // patterns:
  // / -> home
  // /products -> grid
  // /product/<id> -> detail
  // /contact, /media

  const parts = hash.split("/").filter(Boolean);

  if (parts.length === 0){
    setActiveNav("/");
    showView("home");
    setBreadcrumb([{label:"Əsas"}]);
    return;
  }

  if (parts[0] === "products"){
    setActiveNav("/products");
    showView("products");
    setProductsMode("categories", "Məhsullar");
    renderCategories();
    setBreadcrumb([{label:"Əsas", href:"#/"},{label:"Məhsullar"}]);
    return;
  }

  if (parts[0] === "category" && parts[1]){
  const cat = decodeURIComponent(parts.slice(1).join("/"));
  setActiveNav("/products");
  showView("products");
  setProductsMode("categoryList", cat);
  renderGridInCategory(cat);
  setBreadcrumb([{label:"Əsas", href:"#/"},{label:"Məhsullar", href:"#/products"},{label:cat}]);
  return;
}

if (parts[0] === "product" && parts[1]){
    const id = parts[1];
    const p = PRODUCTS.find(x => x.id === id);
    if (!p){ location.hash = "#/products"; return; }
    setActiveNav("/products");
    showView("detail");
    renderDetail(p);
    setBreadcrumb([{label:"Əsas", href:"#/"},{label:"Məhsullar", href:"#/products"},{label:p.category}]);
    return;
  }

  if (parts[0] === "contact"){
    setActiveNav("/contact");
    showView("contact");
    setBreadcrumb([{label:"Əsas", href:"#/"},{label:"Əlaqə"}]);
    return;
  }

  if (parts[0] === "media"){
    setActiveNav("/media");
    showView("media");
    setBreadcrumb([{label:"Əsas", href:"#/"},{label:"Media"}]);
    return;
  }

  // fallback
  location.hash = "#/";
}

/** Products grid **/
function uniqueCategories(){
  const set = new Set(PRODUCTS.map(p => p.category));
  return ["all", ...Array.from(set)];
}

function renderCategorySelect(){
  const sel = $("#category");
  sel.innerHTML = "";
  uniqueCategories().forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = (c === "all") ? "Bütün kateqoriyalar" : c;
    sel.appendChild(opt);
  });
}

function renderGrid(){
  const q = ($("#search").value || "").trim().toLowerCase();
  const cat = $("#category").value || "all";
  const grid = $("#grid");
  grid.innerHTML = "";

  const filtered = PRODUCTS.filter(p => {
    const matchQ = !q || (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    const matchCat = (cat === "all") || p.category === cat;
    return matchQ && matchCat;
  });

  filtered.forEach(p => {
    const card = document.createElement("a");
    card.className = "card";
    card.href = `#/product/${p.id}`;

    card.innerHTML = `
      <div class="card__imgWrap">
        <img class="card__img" src="${p.img}" alt="${p.name}">
      </div>
      <div class="card__body">
        <div class="card__titleRow">
          <h3 class="card__title">${p.category}</h3>
          ${priceRange(p) ? `<div class="card__price">${priceRange(p)}</div>` : ``}
        </div>
        <div class="card__meta">
          <div class="tag">Tekstil İdeyası</div>
          <div class="tag tag--soft">MOQ: ${p.moq || 1}</div>
          <span class="arrow">→</span>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  if (filtered.length === 0){
    const empty = document.createElement("div");
    empty.className = "muted";
    empty.style.padding = "18px 4px";
    empty.textContent = "Heç nə tapılmadı.";
    grid.appendChild(empty);
  }
}

/** Cart **/
const CART_KEY = "idea_textile_cart_v1";
function loadCart(){
  let raw;
  try{
    raw = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch {
    raw = [];
  }
  if (!Array.isArray(raw)) raw = [];
  // Sanitize: remove broken items that can make cart.length > 0 but count/total = 0
  const clean = raw
    .filter(it => it && typeof it.id === "string")
    .map(it => ({
      ...it,
      qty: Math.max(1, Number(it.qty) || 1),
    }))
    .filter(it => PRODUCTS.some(p => p.id === it.id));

  // Recompute unitPrice safely
  clean.forEach(it => { const p = PRODUCTS.find(x=>x.id===it.id); it.unitPrice = p ? unitPriceForQty(p, it.qty) : it.unitPrice; });
  // If data was dirty, overwrite it so it doesn't happen again
  if (clean.length !== raw.length) {
    localStorage.setItem(CART_KEY, JSON.stringify(clean));
  }
  return clean;
}
function saveCart(cart){
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
function cartCount(cart){
  return cart.reduce((s, it) => s + it.qty, 0);
}
function cartTotal(cart){
  return cart.reduce((s, it) => s + (it.unitPrice * it.qty), 0);
}

function addToCart(productId, qty){
  const cart = loadCart();
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;

  const existing = cart.find(x => x.id === productId);
  if (existing){
    existing.qty += qty;
    existing.unitPrice = unitPriceForQty(p, existing.qty);
  } else {
    cart.push({
      id: productId,
      name: p.name,
      category: p.category,
      img: p.img,
      qty,
      unitPrice: unitPriceForQty(p, qty),
      variant: { color: selected?.color || null, size: selected?.size || null }
    });
  }
  // Update all items pricing based on their own qty
  cart.forEach(it => { const p2 = PRODUCTS.find(x=>x.id===it.id); if(p2) it.unitPrice = unitPriceForQty(p2, it.qty); });

  saveCart(cart);
  refreshCartUI();
  openCart();
}

function setCartQty(productId, qty){
  const cart = loadCart();
  const it = cart.find(x => x.id === productId);
  if (!it) return;
  it.qty = Math.max(1, qty);
  const p2 = PRODUCTS.find(x=>x.id===it.id); it.unitPrice = p2 ? unitPriceForQty(p2, it.qty) : it.unitPrice;
  saveCart(cart);
  refreshCartUI();
}

function removeFromCart(productId){
  let cart = loadCart();
  cart = cart.filter(x => x.id !== productId);
  saveCart(cart);
  refreshCartUI();
}

function clearCart(){
  saveCart([]);
  refreshCartUI();
}

function refreshCartUI(){
  const cart = loadCart();
  $("#cartCount").textContent = cartCount(cart);
  $("#cartSub").textContent = `${cartCount(cart)} məhsul`;
  $("#cartTotal").textContent = money(cartTotal(cart));
  const wrap = $("#cartItems");
  wrap.innerHTML = "";

  if (cart.length === 0){
    const empty = document.createElement("div");
    empty.className = "muted";
    empty.textContent = "Səbət boşdur.";
    wrap.appendChild(empty);
    return;
  }

  cart.forEach(it => {
    const row = document.createElement("div");
    row.className = "cartItem";
    row.innerHTML = `
      <img class="cartItem__img" src="${it.img}" alt="">
      <div>
        <div class="cartItem__name">${it.category}</div>
        <div class="cartItem__sub">${money(it.unitPrice)} / ədəd • qty: ${it.qty}${it.variant && (it.variant.color||it.variant.size) ? " • " + [it.variant.color,it.variant.size].filter(Boolean).join(" / ") : ""}</div>
        <div class="cartItem__row">
          <div class="qty">
            <button class="smallBtn" data-act="dec" data-id="${it.id}">−</button>
            <button class="smallBtn" data-act="inc" data-id="${it.id}">+</button>
          </div>
          <div style="display:flex; gap:8px; align-items:center">
            <strong>${money(it.unitPrice * it.qty)}</strong>
            <button class="smallBtn" data-act="rm" data-id="${it.id}">Sil</button>
          </div>
        </div>
      </div>
    `;
    wrap.appendChild(row);
  });

  // Wire actions
  $$("#cartItems .smallBtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const act = btn.dataset.act;
      const cartNow = loadCart();
      const it = cartNow.find(x => x.id === id);
      if (!it) return;
      if (act === "inc") setCartQty(id, it.qty + 1);
      if (act === "dec") setCartQty(id, Math.max(1, it.qty - 1));
      if (act === "rm") removeFromCart(id);
    });
  });
}

/** Drawer + modal toggles **/
function openCart(){
  $("#cartDrawer").classList.add("is-open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
  $("#backdrop").hidden = false;
}
function closeCart(){
  $("#cartDrawer").classList.remove("is-open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  $("#backdrop").hidden = true;
}
function openModal(){ /* removed in prototype */ }
function closeModal(){ /* removed in prototype */ }
/** Detail **/
let currentDetail = null;
let selected = { color: null, size: null };

function renderTiers(product, activeQty){
  const wrap = $("#tierTable");
  wrap.innerHTML = "";
  const tiers = (product.tiers || []).slice().sort((a,b)=>a.minQty-b.minQty);
  if (!tiers.length){
    wrap.innerHTML = `<div class="muted" style="padding:10px 2px">Qiymət: razılaşma ilə (hazırda göstərilmir)</div>`;
    return;
  }
  tiers.forEach(t => {
    const row = document.createElement("div");
    const isActive = activeQty >= t.minQty;
    row.className = "tierRow" + (isActive ? " is-active" : "");
    row.innerHTML = `<span>${t.minQty}+ ədəd</span><strong>${money(Number(t.unitPrice))} / ədəd</strong>`;
    wrap.appendChild(row);
  });
}

function renderDetail(p){
  currentDetail = p;

  // Gallery
  const main = $("#gMain");
  const thumbs = $("#gThumbs");
  const images = (p.images && p.images.length ? p.images : [p.img]);
  main.src = images[0];
  main.alt = p.name;

  thumbs.innerHTML = "";
  images.forEach((src, i) => {
    const b = document.createElement("button");
    b.className = "gallery__thumb" + (i===0 ? " is-active" : "");
    b.type = "button";
    b.innerHTML = `<img src="${src}" alt="">`;
    b.addEventListener("click", () => {
      main.src = src;
      document.querySelectorAll(".gallery__thumb").forEach(t=>t.classList.remove("is-active"));
      b.classList.add("is-active");
    });
    thumbs.appendChild(b);
  });

  // Title & meta
  $("#dTitle").textContent = p.name;
  $("#dCategory").textContent = p.category;
  $("#dMoq").textContent = `MOQ: ${p.moq || 1} ədəd`;

  const leadParts = [];
  if (p.specs && Object.keys(p.specs).length){
    const firstSpecKey = Object.keys(p.specs)[0];
    leadParts.push(p.specs[firstSpecKey]);
  }
  if (p.terms && p.terms.length) leadParts.push(p.terms[0]);
  const lead = leadParts.filter(Boolean).join(" • ") || "Topdan sifariş, loqo tətbiqi və fərdi ölçü seçimləri ilə hazırlanır.";
  const leadEl = $("#detailLead");
  if (leadEl) leadEl.textContent = lead;
  const badgesEl = $("#detailBadges");
  if (badgesEl){
    const badges = [
      p.moq ? `MOQ ${p.moq}+` : 'Topdan sifariş',
      (p.specs && Object.values(p.specs)[1]) ? String(Object.values(p.specs)[1]) : 'Loqo çapı / tikmə',
      (p.variants?.size?.length) ? `${p.variants.size.length} ölçü seçimi` : 'Fərdi ölçü'
    ].slice(0,3);
    badgesEl.innerHTML = badges.map(b => `<span class="detailBadge">${b}</span>`).join('');
  }

  // Variants
  selected = { color: null, size: null };
  // Colors
  const colorWrap = $("#varColorWrap");
  const colorBox = $("#varColors");
  colorBox.innerHTML = "";
  const colors = p.variants?.color || [];
  if (colors.length){
    colorWrap.hidden = false;
    colors.forEach((c, idx) => {
      const s = document.createElement("button");
      s.type = "button";
      s.className = "swatch" + (idx===0 ? " is-active" : "");
      s.style.background = c.value || "#ddd";
      s.dataset.name = c.name || "";
      s.addEventListener("click", () => {
        selected.color = c.name || null;
        document.querySelectorAll("#varColors .swatch").forEach(x=>x.classList.remove("is-active"));
        s.classList.add("is-active");
        if (c.image){
          main.src = c.image;
        }
        updateInquiryLink();
      });
      if (idx===0) selected.color = c.name || null;
      colorBox.appendChild(s);
    });
  } else {
    colorWrap.hidden = true;
  }

  // Sizes
  const sizeWrap = $("#varSizeWrap");
  const sizeBox = $("#varSizes");
  sizeBox.innerHTML = "";
  const sizes = p.variants?.size || [];
  if (sizes.length){
    sizeWrap.hidden = false;
    sizes.forEach((sz, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "sizeBtn" + (idx===0 ? " is-active" : "");
      b.textContent = sz;
      b.addEventListener("click", () => {
        selected.size = sz;
        document.querySelectorAll("#varSizes .sizeBtn").forEach(x=>x.classList.remove("is-active"));
        b.classList.add("is-active");
        updateInquiryLink();
      });
      if (idx===0) selected.size = sz;
      sizeBox.appendChild(b);
    });
  } else {
    sizeWrap.hidden = true;
  }

  // Specs table
  const specTable = $("#specTable");
  specTable.innerHTML = "";
  const specs = p.specs || {};
  Object.keys(specs).forEach(k => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td class="specKey">${k}</td><td>${specs[k]}</td>`;
    specTable.appendChild(tr);
  });

  // Terms
  const termList = $("#termList");
  termList.innerHTML = "";
  (p.terms || []).forEach(t => {
    const li = document.createElement("li");
    li.textContent = t;
    termList.appendChild(li);
  });

  // Quantity + pricing
  $("#qtyInput").value = Math.max(1, p.moq || 1);
  updateDetailPrice($("#qtyInput").value);

  // contact links
  $("#whatsAppLink").href = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent("Salam! Məhsul haqqında məlumat istəyirəm: " + p.name)}`;
  $("#callLink").href = `tel:${CONTACT.phoneNumber}`;
  $("#instagramLink").href = CONTACT.instagramUrl;

  updateInquiryLink();
}

function updateInquiryLink(){
  const p = currentDetail;
  const qty = Math.max(1, Number($("#qtyInput").value)||1);
  const msg = [
    "Salam! Topdan sifariş üçün sorğu:",
    `Məhsul: ${p.name}`,
    `Miqdar: ${qty}`,
    selected.color ? `Rəng: ${selected.color}` : null,
    selected.size ? `Ölçü: ${selected.size}` : null,
  ].filter(Boolean).join("\n");
  $("#inquiryBtn").href = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

function updateDetailPrice(qty){
  const p = currentDetail;
  qty = Math.max(1, Number(qty) || 1);
  const unit = unitPriceForQty(p, qty);
  const total = unit * qty;

  if (!unit){
    $("#dUnitPrice").textContent = `—`;
    $("#dTotal").textContent = `Cəmi: —`;
  } else {
    $("#dUnitPrice").textContent = `${money(unit)} / ədəd`;
    $("#dTotal").textContent = `Cəmi: ${money(total)}`;
  }

  renderTiers(p, qty);
  updateInquiryLink();
}


function init(){
  // Fill contact section
  $("#contactWA").href = `https://wa.me/${CONTACT.whatsappNumber}`;
  $("#contactPhone").href = `tel:${CONTACT.phoneNumber}`;
  $("#contactIG").href = CONTACT.instagramUrl;

  renderCategorySelect();
  refreshCartUI();

  // Initial route render
  router();

// Listeners
  window.addEventListener("hashchange", router);

  $("#search").addEventListener("input", () => {
    const hash = location.hash || "#/";
    if (hash.startsWith("#/products")) renderCategories();
    else if (hash.startsWith("#/category/")) renderGrid();
    else renderGrid();
  });

  $("#category").addEventListener("change", () => {
    const v = $("#category").value;
    if (!v || v === "all") { location.hash = "#/products"; return; }
    location.hash = `#/category/${encodeURIComponent(v)}`;
  });

$("#cartBtn").addEventListener("click", openCart);
  $("#closeCartBtn").addEventListener("click", closeCart);
  $("#backdrop").addEventListener("click", () => { closeCart(); });
$("#clearCartBtn").addEventListener("click", clearCart);
  $("#checkoutBtn").addEventListener("click", () => { closeCart(); checkoutViaWhatsApp(); });
// detail qty buttons
  $("#minusBtn").addEventListener("click", () => {
    const v = Math.max(1, (Number($("#qtyInput").value) || 1) - 1);
    $("#qtyInput").value = v;
    updateDetailPrice(v);
  });
  $("#plusBtn").addEventListener("click", () => {
    const v = (Number($("#qtyInput").value) || 1) + 1;
    $("#qtyInput").value = v;
    updateDetailPrice(v);
  });
  $("#qtyInput").addEventListener("input", () => updateDetailPrice($("#qtyInput").value));

  $("#addToCartBtn").addEventListener("click", () => {
    const qty = Math.max(1, Number($("#qtyInput").value) || 1);
    addToCart(currentDetail.id, qty);
  });

  // language buttons (demo)
  $$(".lang__btn").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".lang__btn").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      alert("Demo: language switch UI only. If you want, I can add real translations.");
    });
  });

  // start route
  router();
}

document.addEventListener("DOMContentLoaded", init);

/** Checkout (No modal) **/
function checkoutViaWhatsApp(){
  const cart = loadCart();
  if (cartCount(cart) === 0){
    alert("Səbət boşdur.");
    return;
  }

  // Build a WhatsApp message with items + totals
  const lines = [];
  lines.push("Salam! IDEA Textile üçün sifariş vermək istəyirəm:");
  lines.push("");
  cart.forEach((it, idx) => {
    lines.push(`${idx+1}) ${it.category} — ${it.qty} ədəd x ${money(it.unitPrice)} = ${money(it.unitPrice * it.qty)}`);
  });
  lines.push("");
  lines.push(`Cəmi: ${money(cartTotal(cart))}`);
  lines.push("");
  lines.push("Ad / Soyad: ");
  lines.push("Telefon: ");
  lines.push("Ünvan: ");
  lines.push("Qeyd: ");

  const msg = lines.join("\n");
  const waUrl = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");

  // Optional: keep cart or clear it. I'll keep it (safer).
  // If you want auto-clear after sending, uncomment:
  // clearCart();
}

/** Init **/
function init(){
  // Fill contact section
  $("#contactWA").href = `https://wa.me/${CONTACT.whatsappNumber}`;
  $("#contactPhone").href = `tel:${CONTACT.phoneNumber}`;
  $("#contactIG").href = CONTACT.instagramUrl;

  renderCategorySelect();
  refreshCartUI();

  // Initial route render
  router();

// Listeners
  window.addEventListener("hashchange", router);

  $("#search").addEventListener("input", () => {
    const hash = location.hash || "#/";
    if (hash.startsWith("#/products")) renderCategories();
    else if (hash.startsWith("#/category/")) renderGrid();
    else renderGrid();
  });

  $("#category").addEventListener("change", () => {
    const v = $("#category").value;
    if (!v || v === "all") { location.hash = "#/products"; return; }
    location.hash = `#/category/${encodeURIComponent(v)}`;
  });

$("#cartBtn").addEventListener("click", openCart);
  $("#closeCartBtn").addEventListener("click", closeCart);

  $("#backdrop").addEventListener("click", () => { closeCart(); });
$("#clearCartBtn").addEventListener("click", clearCart);
  $("#checkoutBtn").addEventListener("click", () => { closeCart(); checkoutViaWhatsApp(); });
// detail qty buttons
  $("#minusBtn").addEventListener("click", () => {
    const v = Math.max(1, (Number($("#qtyInput").value) || 1) - 1);
    $("#qtyInput").value = v;
    updateDetailPrice(v);
  });
  $("#plusBtn").addEventListener("click", () => {
    const v = (Number($("#qtyInput").value) || 1) + 1;
    $("#qtyInput").value = v;
    updateDetailPrice(v);
  });
  $("#qtyInput").addEventListener("input", () => updateDetailPrice($("#qtyInput").value));

  $("#addToCartBtn").addEventListener("click", () => {
    const qty = Math.max(1, Number($("#qtyInput").value) || 1);
    addToCart(currentDetail.id, qty);
  });

  // language buttons (demo)
  $$(".lang__btn").forEach(btn => {
    btn.addEventListener("click", () => {
      $$(".lang__btn").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      alert("Demo: language switch UI only. If you want, I can add real translations.");
    });
  });

  // start route
  router();
}

document.addEventListener("DOMContentLoaded", init);


/* === Multilanguage System === */

const translations = {
  AZ: {
    brand: "Tekstil İdeyası",
    line: "Stul örtükləri • Süfrələr • Dəsmallar • Çantalar • Önlüklər",
    p1: "Keyfiyyətli tikiş və səliqəli iş bizim əsas prinsipimizdir.",
    p2: "Toplu sifarişlərə xüsusi endirim tətbiq olunur.",
    p3: "Vaxtında təhvil və etibarlı əməkdaşlıq üçün IDEA Textile-ə güvənin.",
    btn1: "Məhsullara bax",
    btn2: "Əlaqə"
  },
  EN: {
    brand: "Tekstil İdeyası",
    line: "Chair Covers • Table Covers • Towels • Bags • Aprons",
    p1: "Quality tailoring and careful craftsmanship are our core principles.",
    p2: "Special discounts are available for bulk orders.",
    p3: "Trust IDEA Textile for reliable service and on-time delivery.",
    btn1: "View Products",
    btn2: "Contact"
  },
  RU: {
    brand: "Tekstil İdeyası",
    line: "Чехлы на стулья • Скатерти • Полотенца • Сумки • Фартуки",
    p1: "Качественный пошив и аккуратная работа — наш главный принцип.",
    p2: "Для оптовых заказов действуют специальные скидки.",
    p3: "Доверьтесь IDEA Textile — надежность и своевременная доставка.",
    btn1: "Посмотреть товары",
    btn2: "Контакт"
  }
};

function applyLanguage(lang){
  const elements = document.querySelectorAll("[data-i18n]");
  elements.forEach(el => {
    const key = el.getAttribute("data-i18n");
    if(translations[lang] && translations[lang][key]){
      el.textContent = translations[lang][key];
    }
  });
}

document.querySelectorAll(".lang__btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".lang__btn").forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const lang = btn.dataset.lang;
    applyLanguage(lang);
  });
});

applyLanguage("AZ");

/* === Zara / Alibaba inspired grouped browsing === */
const GROUPS = [
  { name: "İşçi Geyimləri", blurb: "Uniforma, jilet, önlük və tibbi forma", categories: ["İşçi geyimi", "Jilet", "Önlüklər", "Tibbi forma"] },
  { name: "Tekstil Məhsulları", blurb: "Dəsmallar, örtüklər və tekstil aksesuarları", categories: ["Dəsmallar", "Paltar örtüyü", "Stul örtükləri", "Logo çaplı bez çanta"] },
  { name: "Çadır və Tentlər", blurb: "Sənaye çadırları, pergola və tent həlləri", categories: ["Çadır", "Pergola", "Maşın tentləri"] },
  { name: "Outdoor Məhsulları", blurb: "Bağ və açıq hava üçün qoruyucu həllər", categories: ["Bağ Mebeli", "Hovuz örtüyü"] }
];

function getGroupByName(name){
  return GROUPS.find(g => g.name === name);
}
function getGroupForCategory(category){
  return GROUPS.find(g => g.categories.includes(category));
}
function getProductsByCategory(category){
  return PRODUCTS.filter(p => p.category === category);
}
function getCategories(){
  return GROUPS.map(group => {
    const items = PRODUCTS.filter(p => group.categories.includes(p.category));
    const previews = group.categories.map(cat => getProductsByCategory(cat)[0]).filter(Boolean).slice(0,4);
    return {
      name: group.name,
      count: items.length,
      img: previews[0] ? previews[0].img : "",
      previews,
      blurb: group.blurb,
      subCount: group.categories.length
    };
  });
}

function setProductsMode(mode, titleText, subtitleText=""){
  const head = document.querySelector('#productsView .pagehead');
  const h1 = document.querySelector('#productsView .h1');
  const search = document.querySelector('#search');
  const select = document.querySelector('#category');
  if (!head) return;
  let copy = head.querySelector('.pagehead__copy');
  if (!copy){
    copy = document.createElement('div');
    copy.className = 'pagehead__copy';
    const oldH1 = h1;
    const parent = oldH1.parentNode;
    copy.appendChild(oldH1);
    head.prepend(copy);
  }
  let eyebrow = copy.querySelector('.eyebrow');
  if (!eyebrow){
    eyebrow = document.createElement('div');
    eyebrow.className = 'eyebrow';
    copy.prepend(eyebrow);
  }
  let sub = copy.querySelector('.muted');
  if (!sub){
    sub = document.createElement('div');
    sub.className = 'muted';
    copy.appendChild(sub);
  }
  const map = {
    groups: 'Collections',
    subcategories: 'Browse',
    categoryList: 'Products'
  };
  eyebrow.textContent = map[mode] || 'Browse';
  h1.textContent = titleText || 'Məhsullar';
  sub.textContent = subtitleText || '';
  select.hidden = mode !== 'categoryList';
  search.placeholder = mode === 'groups' ? 'Kateqoriya axtar...' : (mode === 'subcategories' ? 'Alt kateqoriya axtar...' : 'Məhsul axtar...');
}

function renderCategories(){
  const q = (document.querySelector('#search').value || '').trim().toLowerCase();
  const grid = document.querySelector('#grid');
  grid.className = 'grid groupGrid';
  grid.innerHTML = '';
  const groups = getCategories().filter(g => !q || [g.name, g.blurb, ...g.previews.map(p=>p.category)].join(' ').toLowerCase().includes(q));
  groups.forEach(g => {
    const card = document.createElement('a');
    card.className = 'card card--group';
    card.href = `#/group/${encodeURIComponent(g.name)}`;
    const previewHTML = g.previews.map(p => `
      <div class="miniChip">
        <img src="${p.img}" alt="${p.category}">
        <span>${p.category}</span>
      </div>
    `).join('');
    card.innerHTML = `
      <div class="card__imgWrap">
        <div class="groupPreview">${previewHTML}</div>
      </div>
      <div class="card__body">
        <div class="card__titleRow">
          <h3 class="card__title">${g.name}</h3>
          <div class="card__price">${g.subCount} alt kateqoriya</div>
        </div>
        <div class="tag" style="margin-top:10px">${g.blurb}</div>
        <div class="card__meta">
          <div class="card__metaLeft">
            <div class="tag">${g.count} məhsul</div>
            <div class="tag tag--soft">Koleksiyanı aç</div>
          </div>
          <span class="arrow">→</span>
        </div>
      </div>`;
    grid.appendChild(card);
  });
  if (!groups.length) grid.innerHTML = `<div class="emptyState">Heç nə tapılmadı.</div>`;
}

function renderGroupCategories(groupName){
  const group = getGroupByName(groupName);
  const grid = document.querySelector('#grid');
  const q = (document.querySelector('#search').value || '').trim().toLowerCase();
  grid.className = 'grid subcatGrid';
  grid.innerHTML = '';
  if (!group) { grid.innerHTML = `<div class="emptyState">Kateqoriya tapılmadı.</div>`; return; }
  const subcats = group.categories.map(name => {
    const items = getProductsByCategory(name);
    return { name, items, count: items.length, previews: items.slice(0,4) };
  }).filter(c => !q || c.name.toLowerCase().includes(q) || c.items.some(p => p.name.toLowerCase().includes(q)));

  subcats.forEach(c => {
    const card = document.createElement('a');
    card.className = 'card card--subcat';
    card.href = `#/category/${encodeURIComponent(c.name)}`;
    const previews = c.previews.slice(0,4).map(p => `<img src="${p.img}" alt="${p.name}">`).join('');
    card.innerHTML = `
      <div class="card__imgWrap">
        <img class="card__img" src="${c.previews[0] ? c.previews[0].img : ''}" alt="${c.name}">
      </div>
      <div class="card__body">
        <div class="card__titleRow">
          <h3 class="card__title">${c.name}</h3>
          <div class="card__price">${c.count} məhsul</div>
        </div>
        <div class="previewStack">${previews}</div>
        <div class="card__meta">
          <div class="card__metaLeft">
            <div class="tag">Alt kateqoriya</div>
            <div class="tag tag--soft">Hamısına bax</div>
          </div>
          <span class="arrow">→</span>
        </div>
      </div>`;
    grid.appendChild(card);
  });
  if (!subcats.length) grid.innerHTML = `<div class="emptyState">Bu qrupda nəticə tapılmadı.</div>`;
}

function renderGridInCategory(categoryName){
  renderCategorySelect();
  document.querySelector('#category').value = categoryName;
  renderGrid(categoryName);
}

function uniqueCategories(){
  const set = new Set(PRODUCTS.map(p => p.category));
  return ['all', ...Array.from(set)];
}
function renderCategorySelect(){
  const sel = document.querySelector('#category');
  sel.innerHTML = '';
  uniqueCategories().forEach(c => {
    const opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c === 'all' ? 'Bütün məhsullar' : c;
    sel.appendChild(opt);
  });
}

function renderGrid(forceCategory){
  const hash = location.hash || '#/products';
  if (!forceCategory && hash.startsWith('#/products')) return renderCategories();
  if (!forceCategory && hash.startsWith('#/group/')) return renderGroupCategories(decodeURIComponent(hash.replace('#/group/','')));
  const q = (document.querySelector('#search').value || '').trim().toLowerCase();
  const cat = forceCategory || document.querySelector('#category').value || 'all';
  const grid = document.querySelector('#grid');
  grid.className = 'grid productGrid';
  grid.innerHTML = '';
  const filtered = PRODUCTS.filter(p => {
    const matchQ = !q || [p.name, p.category, ...(p.terms||[]), ...(Object.values(p.specs||{}))].join(' ').toLowerCase().includes(q);
    const matchCat = cat === 'all' || p.category === cat;
    return matchQ && matchCat;
  });
  filtered.forEach(p => {
    const card = document.createElement('a');
    card.className = 'card card--product';
    card.href = `#/product/${p.id}`;
    const highlights = [
      ...(p.terms || []).slice(0, 2),
      ...Object.values(p.specs || {}).slice(0, 1)
    ].filter(Boolean).slice(0, 2).map(t => `<span class="featureChip">${t}</span>`).join('');
    card.innerHTML = `
      <div class="card__imgWrap"><img class="card__img" src="${p.img}" alt="${p.name}"></div>
      <div class="card__body">
        <div class="tag">${p.category}</div>
        <h3 class="card__title">${p.name}</h3>
        <div class="productMeta"><span>MOQ: ${p.moq || 1}</span><span>${(p.variants?.size || []).length ? (p.variants.size.length + ' ölçü') : 'Sifarişlə'}</span></div>
        <div class="featureRow">${highlights}</div>
        <div class="priceLine"><div><div class="pricePrimary">${priceRange(p) || 'Sorğu ilə'}</div><div class="priceSecondary">Topdan qiymət</div></div><span class="arrow">→</span></div>
      </div>`;
    grid.appendChild(card);
  });
  if (!filtered.length) grid.innerHTML = `<div class="emptyState">Heç nə tapılmadı.</div>`;
}

function buildHeroShowcase(){
  const hero = document.querySelector('#homeView .homeHero');
  if (!hero || hero.querySelector('.homeHero__showcase')) return;
  const wrap = document.createElement('div');
  wrap.className = 'homeHero__showcase';
  getCategories().forEach(g => {
    const item = document.createElement('a');
    item.className = 'heroMini';
    item.href = `#/group/${encodeURIComponent(g.name)}`;
    item.innerHTML = `
      <img class="heroMini__img" src="${g.img}" alt="${g.name}">
      <div class="heroMini__title">${g.name}</div>
      <div class="heroMini__meta"><span>${g.subCount} alt kateqoriya</span><span>${g.count} məhsul</span></div>`;
    wrap.appendChild(item);
  });
  hero.appendChild(wrap);
}

function renderFeaturedGroups(){
  const grid = document.querySelector('#featuredGroups');
  if (!grid) return;
  grid.innerHTML = '';
  getCategories().forEach(g => {
    const card = document.createElement('a');
    card.className = 'card card--group';
    card.href = `#/group/${encodeURIComponent(g.name)}`;
    const previewHTML = g.previews.map(p => `
      <div class="miniChip">
        <img src="${p.img}" alt="${p.category}">
        <span>${p.category}</span>
      </div>`).join('');
    card.innerHTML = `
      <div class="card__imgWrap">
        <div class="groupPreview">${previewHTML}</div>
      </div>
      <div class="card__body">
        <div class="card__titleRow">
          <h3 class="card__title">${g.name}</h3>
          <div class="card__price">${g.count} məhsul</div>
        </div>
        <div class="tag" style="margin-top:10px">${g.blurb}</div>
        <div class="card__meta">
          <div class="card__metaLeft">
            <div class="tag">${g.subCount} alt kateqoriya</div>
            <div class="tag tag--soft">Kolleksiyaya bax</div>
          </div>
          <span class="arrow">→</span>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

function renderFeaturedProducts(){
  const grid = document.querySelector('#featuredProducts');
  if (!grid) return;
  grid.innerHTML = '';
  const featured = PRODUCTS.slice(0, 8);
  featured.forEach(p => {
    const card = document.createElement('a');
    card.className = 'card card--product';
    card.href = `#/product/${p.id}`;
    const features = [
      ...(p.terms || []).slice(0, 2),
      p.moq ? `MOQ ${p.moq}` : ''
    ].filter(Boolean).slice(0, 2).map(t => `<span class="featureChip">${t}</span>`).join('');
    card.innerHTML = `
      <div class="card__imgWrap"><img class="card__img" src="${p.img}" alt="${p.name}"></div>
      <div class="card__body">
        <div class="tag">${p.category}</div>
        <h3 class="card__title">${p.name}</h3>
        <div class="featureRow">${features}</div>
        <div class="priceLine"><div><div class="pricePrimary">${priceRange(p) || 'Sorğu ilə'}</div><div class="priceSecondary">Topdan qiymət</div></div><span class="arrow">→</span></div>
      </div>`;
    grid.appendChild(card);
  });
}

function router(){
  const hash = location.hash.replace('#', '') || '/';
  setBodyRoute(hash === '/' ? '/' : '/not-home');
  const parts = hash.split('/').filter(Boolean);
  buildHeroShowcase();
  renderFeaturedGroups();
  renderFeaturedProducts();

  if (parts.length === 0){
    setActiveNav('/');
    showView('home');
    setBreadcrumb([{label:'Əsas'}]);
    return;
  }
  if (parts[0] === 'products'){
    setActiveNav('/products');
    showView('products');
    setProductsMode('groups', 'Kolleksiyalar', 'Topdan tekstil məhsulları, kolleksiyalar və alt kateqoriyalar.');
    renderCategories();
    setBreadcrumb([{label:'Əsas', href:'#/'},{label:'Kolleksiyalar'}]);
    return;
  }
  if (parts[0] === 'group' && parts[1]){
    const groupName = decodeURIComponent(parts.slice(1).join('/'));
    const group = getGroupByName(groupName);
    setActiveNav('/products');
    showView('products');
    setProductsMode('subcategories', groupName, group ? group.blurb : '');
    renderGroupCategories(groupName);
    setBreadcrumb([{label:'Əsas', href:'#/'},{label:'Kolleksiyalar', href:'#/products'},{label:groupName}]);
    return;
  }
  if (parts[0] === 'category' && parts[1]){
    const cat = decodeURIComponent(parts.slice(1).join('/'));
    const group = getGroupForCategory(cat);
    setActiveNav('/products');
    showView('products');
    setProductsMode('categoryList', cat, group ? `${group.name} kolleksiyası` : 'Məhsullar');
    renderGridInCategory(cat);
    const crumbs = [{label:'Əsas', href:'#/'},{label:'Kolleksiyalar', href:'#/products'}];
    if (group) crumbs.push({label:group.name, href:`#/group/${encodeURIComponent(group.name)}`});
    crumbs.push({label:cat});
    setBreadcrumb(crumbs);
    return;
  }
  if (parts[0] === 'product' && parts[1]){
    const id = parts[1];
    const p = PRODUCTS.find(x => x.id === id);
    if (!p){ location.hash = '#/products'; return; }
    const group = getGroupForCategory(p.category);
    setActiveNav('/products');
    showView('detail');
    renderDetail(p);
    const crumbs = [{label:'Əsas', href:'#/'},{label:'Kolleksiyalar', href:'#/products'}];
    if (group) crumbs.push({label:group.name, href:`#/group/${encodeURIComponent(group.name)}`});
    crumbs.push({label:p.category, href:`#/category/${encodeURIComponent(p.category)}`},{label:p.name});
    setBreadcrumb(crumbs);
    return;
  }
  if (parts[0] === 'contact'){
    setActiveNav('/contact'); showView('contact'); setBreadcrumb([{label:'Əsas', href:'#/'},{label:'Əlaqə'}]); return;
  }
  if (parts[0] === 'media'){
    setActiveNav('/media'); showView('media'); setBreadcrumb([{label:'Əsas', href:'#/'},{label:'Media'}]); return;
  }
  location.hash = '#/';
}


/* === Final professional enhancements === */
function setDocumentMeta(title, description){
  document.title = title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', description);
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogTitle) ogTitle.setAttribute('content', title);
  if (ogDesc) ogDesc.setAttribute('content', description);
  const twTitle = document.querySelector('meta[name="twitter:title"]');
  const twDesc = document.querySelector('meta[name="twitter:description"]');
  if (twTitle) twTitle.setAttribute('content', title);
  if (twDesc) twDesc.setAttribute('content', description);
}

function updateSchema(product){
  const schemaEl = document.getElementById('dynamicSchema');
  if (!schemaEl) return;
  const orgSchema = {
    "@context":"https://schema.org",
    "@type":"Organization",
    "name":"IDEA Textile",
    "telephone":"+994777198592",
    "url": window.location.href.split('#')[0],
    "sameAs":[CONTACT.instagramUrl]
  };
  if (!product){
    schemaEl.textContent = JSON.stringify(orgSchema);
    return;
  }
  const offerPrice = Number(unitPriceForQty(product, product.moq || 1) || product.base || 0);
  const productSchema = {
    "@context":"https://schema.org",
    "@type":"Product",
    "name": product.name,
    "image": [product.img].concat(product.images || []).filter(Boolean),
    "description": (product.terms || []).join(' ') || 'Topdan tekstil məhsulu',
    "brand": {"@type":"Brand","name":"IDEA Textile"},
    "category": product.category,
    "offers": {
      "@type":"Offer",
      "priceCurrency":"AZN",
      "price": offerPrice || 0,
      "availability":"https://schema.org/InStock"
    }
  };
  schemaEl.textContent = JSON.stringify([orgSchema, productSchema]);
}

function optimizeImages(context=document){
  context.querySelectorAll('img').forEach((img, index) => {
    if (!img.hasAttribute('loading')) img.loading = index < 6 ? 'eager' : 'lazy';
    img.decoding = 'async';
    if (!img.hasAttribute('sizes') && img.classList.contains('card__img')) img.sizes = '(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw';
  });
}

function renderRelatedProducts(product){
  const wrap = document.getElementById('relatedProducts');
  if (!wrap) return;
  const related = PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4);
  if (!related.length){
    wrap.innerHTML = '<div class="emptyState">Bu kateqoriyada əlavə model tezliklə yenilənəcək.</div>';
    return;
  }
  wrap.innerHTML = '';
  related.forEach(p => {
    const card = document.createElement('a');
    card.className = 'card card--product';
    card.href = `#/product/${p.id}`;
    card.innerHTML = `
      <div class="card__imgWrap"><img class="card__img" src="${p.img}" alt="${p.name}"></div>
      <div class="card__body">
        <div class="tag">${p.category}</div>
        <h3 class="card__title">${p.name}</h3>
        <div class="featureRow">
          <span class="featureChip">MOQ ${p.moq || 1}</span>
          <span class="featureChip">${priceRange(p) || 'Sorğu ilə'}</span>
        </div>
        <div class="priceLine"><div><div class="pricePrimary">${priceRange(p) || 'Sorğu ilə'}</div><div class="priceSecondary">Topdan qiymət</div></div><span class="arrow">→</span></div>
      </div>`;
    wrap.appendChild(card);
  });
}

function updatePageMetaForHash(){
  const hash = location.hash.replace('#','') || '/';
  const parts = hash.split('/').filter(Boolean);
  if (!parts.length){
    setDocumentMeta('IDEA Textile — Topdan işçi geyimləri və tekstil məhsulları', 'Topdan işçi geyimləri, tibbi formalar, promo tekstil və sifarişə uyğun istehsal həlləri.');
    updateSchema();
    return;
  }
  if (parts[0] === 'product' && parts[1]){
    const p = PRODUCTS.find(x => x.id === parts[1]);
    if (p){
      setDocumentMeta(`${p.name} — IDEA Textile`, `${p.category} üçün topdan qiymət, MOQ və sifariş detalları. WhatsApp ilə sürətli sorğu göndərin.`);
      updateSchema(p);
      return;
    }
  }
  if (parts[0] === 'contact'){
    setDocumentMeta('Əlaqə — IDEA Textile', 'Topdan sifariş, qiymət təklifi və loqo tətbiqi üçün IDEA Textile ilə əlaqə saxlayın.');
    updateSchema();
    return;
  }
  setDocumentMeta('Məhsullar — IDEA Textile', 'Kolleksiyalar, alt kateqoriyalar və topdan tekstil məhsulları kataloqu.');
  updateSchema();
}

function openMobileMenu(){
  const menu = document.getElementById('mobileMenu');
  const backdrop = document.getElementById('mobileMenuBackdrop');
  const toggle = document.getElementById('menuToggle');
  if (!menu || !backdrop || !toggle) return;
  menu.classList.add('is-open');
  menu.setAttribute('aria-hidden', 'false');
  backdrop.hidden = false;
  toggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('menu-open');
}
function closeMobileMenu(){
  const menu = document.getElementById('mobileMenu');
  const backdrop = document.getElementById('mobileMenuBackdrop');
  const toggle = document.getElementById('menuToggle');
  if (!menu || !backdrop || !toggle) return;
  menu.classList.remove('is-open');
  menu.setAttribute('aria-hidden', 'true');
  backdrop.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('menu-open');
}

function initProfessionalEnhancements(){
  const menuToggle = document.getElementById('menuToggle');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const menuBackdrop = document.getElementById('mobileMenuBackdrop');
  if (menuToggle) menuToggle.addEventListener('click', openMobileMenu);
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', closeMobileMenu);
  if (menuBackdrop) menuBackdrop.addEventListener('click', closeMobileMenu);
  document.querySelectorAll('#mobileMenu a').forEach(a => a.addEventListener('click', closeMobileMenu));

  const toTopBtn = document.getElementById('toTopBtn');
  if (toTopBtn){
    toTopBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
    const onScroll = () => {
      toTopBtn.classList.toggle('is-visible', window.scrollY > 500);
      const topbar = document.querySelector('.topbar');
      if (topbar) topbar.classList.toggle('is-scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, {passive:true});
    onScroll();
  }

  const footerBottom = document.querySelector('.siteFooter__bottom');
  if (footerBottom) footerBottom.textContent = `© ${new Date().getFullYear()} IDEA Textile • İşçi geyimləri və promo tekstil istehsalı`;

  const originalRenderDetail = renderDetail;
  renderDetail = function(product){
    originalRenderDetail(product);
    renderRelatedProducts(product);
    optimizeImages(document.getElementById('detailView') || document);
    const quoteBtn = document.getElementById('detailQuoteBtn');
    if (quoteBtn){
      const msg = encodeURIComponent(`Salam! "${product.name}" üçün qiymət təklifi almaq istəyirəm. Miqdar: ${document.getElementById('qtyInput')?.value || 1}`);
      quoteBtn.href = `https://wa.me/${CONTACT.whatsappNumber}?text=${msg}`;
    }
    updateStickyQuoteBar(product);
  };

  const originalRouter = router;
  router = function(){
    originalRouter();
    updatePageMetaForHash();
    optimizeImages(document);
    closeMobileMenu();
    observeStickyBar();
  };

  initLightbox();
  updatePageMetaForHash();
  optimizeImages(document);
  observeStickyBar();
  window.addEventListener('resize', observeStickyBar);
  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'qtyInput'){
      const hash = location.hash.replace('#','') || '/';
      const id = hash.split('/')[2];
      const p = PRODUCTS.find(x => x.id === id);
      if (p) updateStickyQuoteBar(p);
    }
  });
}
document.addEventListener('DOMContentLoaded', initProfessionalEnhancements);


/* polish pass */
function initLightbox(){
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('lightboxClose');
  const backdrop = document.getElementById('lightboxBackdrop');
  if (!lightbox || !img) return;

  const open = (src, alt='') => {
    img.src = src;
    img.alt = alt;
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
  };
  const close = () => {
    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    img.src = '';
    document.body.classList.remove('lightbox-open');
  };

  closeBtn && closeBtn.addEventListener('click', close);
  backdrop && backdrop.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape'){
      close();
      closeMobileMenu();
    }
  });

  document.addEventListener('click', (e) => {
    const thumb = e.target.closest('.gallery__thumb img, .gallery__main img');
    if (!thumb) return;
    open(thumb.getAttribute('src'), thumb.getAttribute('alt') || '');
  });
}

function updateStickyQuoteBar(product){
  const bar = document.getElementById('stickyQuoteBar');
  const title = document.getElementById('stickyQuoteTitle');
  const price = document.getElementById('stickyQuotePrice');
  const quoteBtn = document.getElementById('stickyQuoteBtn');
  const detailBtn = document.getElementById('stickyDetailBtn');
  if (!bar || !title || !price || !quoteBtn || !detailBtn) return;
  const hash = location.hash.replace('#','') || '/';
  const isDetail = hash.startsWith('/product/');
  if (!isDetail || !product){
    bar.hidden = true;
    return;
  }
  const qty = Number(document.getElementById('qtyInput')?.value || product.moq || 1);
  title.textContent = product.name;
  price.textContent = `${priceRange(product) || 'Sorğu ilə'} • MOQ ${product.moq || 1}`;
  detailBtn.href = `#/product/${product.id}`;
  const msg = encodeURIComponent(`Salam! "${product.name}" üçün qiymət təklifi almaq istəyirəm. Miqdar: ${qty}`);
  quoteBtn.href = `https://wa.me/${CONTACT.whatsappNumber}?text=${msg}`;
  bar.hidden = false;
}

let stickyQuoteObserver;
function observeStickyBar(){
  const bar = document.getElementById('stickyQuoteBar');
  if (!bar) return;
  const hash = location.hash.replace('#','') || '/';
  if (!hash.startsWith('/product/')){
    bar.hidden = true;
    return;
  }
  const p = PRODUCTS.find(x => x.id === hash.split('/')[2]);
  updateStickyQuoteBar(p);
  if (window.innerWidth > 640){
    bar.hidden = true;
    if (stickyQuoteObserver) stickyQuoteObserver.disconnect();
    return;
  }
  const cta = document.querySelector('.pricebox__actions');
  if (!cta) return;
  if (stickyQuoteObserver) stickyQuoteObserver.disconnect();
  stickyQuoteObserver = new IntersectionObserver(([entry]) => {
    bar.hidden = entry.isIntersecting || window.innerWidth > 640;
  }, {threshold: .25});
  stickyQuoteObserver.observe(cta);
}
