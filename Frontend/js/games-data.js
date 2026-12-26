// Daftar game & logo (isi kolom image dengan path file di img/games/)
const DUMMY_GAMES = [
  {
    slug: "mobile-legends",
    name: "Mobile Legends",
    category: "playstore",
    publisher: "Moonton",
    image: "",
    fields: [
      { id: "user_id", label: "User ID", placeholder: "Contoh: 12345678" },
      { id: "zone_id", label: "Zone ID", placeholder: "Contoh: 1234" }
    ],
    nominals: [
      { id: "ml-86", label: "86 Diamonds", price: 20000 },
      { id: "ml-172", label: "172 Diamonds", price: 39000 },
      { id: "ml-257", label: "257 Diamonds", price: 58000 }
    ]
  },
  {
    slug: "free-fire",
    name: "Free Fire",
    category: "playstore",
    publisher: "Garena",
    image: "",
    fields: [
      { id: "player_id", label: "Player ID", placeholder: "Contoh: 987654321" }
    ],
    nominals: [
      { id: "ff-70", label: "70 Diamonds", price: 10000 },
      { id: "ff-140", label: "140 Diamonds", price: 20000 },
      { id: "ff-355", label: "355 Diamonds", price: 50000 }
    ]
  },
  {
    slug: "steam-wallet-idr",
    name: "Steam Wallet IDR",
    category: "steam",
    publisher: "Valve",
    image: "",
    fields: [
      { id: "steam_id", label: "Steam ID / Email", placeholder: "Contoh: gamer@email.com" }
    ],
    nominals: [
      { id: "st-45", label: "Rp 45.000", price: 47000 },
      { id: "st-60", label: "Rp 60.000", price: 62000 },
      { id: "st-120", label: "Rp 120.000", price: 124000 }
    ]
  },
  {
    slug: "dota-2",
    name: "Dota 2",
    category: "steam",
    publisher: "Valve",
    image: "",
    fields: [
      { id: "steam_id", label: "Steam ID", placeholder: "Contoh: 76561198000000000" }
    ],
    nominals: [
      { id: "d2-100", label: "Steam Wallet Rp 60.000", price: 62000 },
      { id: "d2-200", label: "Steam Wallet Rp 120.000", price: 124000 }
    ]
  },
  {
    slug: "cloud-song-saga-of-skywalkers",
    name: "Cloud Song: Saga of Skywalkers",
    category: "playstore",
    publisher: "VNG",
    image: "",
    fields: [
      { id: "user_id", label: "Role ID", placeholder: "Contoh: 123456789" },
      { id: "server_id", label: "Server", placeholder: "Contoh: S1" }
    ],
    nominals: [
      { id: "cs-60", label: "60 Leaves", price: 15000 },
      { id: "cs-300", label: "300 Leaves", price: 75000 }
    ]
  },
  {
    slug: "knives-out",
    name: "Knives Out",
    category: "playstore",
    publisher: "NetEase",
    image: "",
    fields: [
      { id: "user_id", label: "User ID", placeholder: "Contoh: 123456789" },
      { id: "server_id", label: "Server", placeholder: "Contoh: Global" }
    ],
    nominals: [
      { id: "ko-60", label: "60 Coupons", price: 15000 },
      { id: "ko-300", label: "300 Coupons", price: 75000 }
    ]
  },
  {
    slug: "brawl-stars",
    name: "Brawl Stars",
    category: "playstore",
    publisher: "Supercell",
    image: "",
    fields: [
      { id: "player_tag", label: "Player Tag", placeholder: "Contoh: #ABC123" }
    ],
    nominals: [
      { id: "bs-30", label: "30 Gems", price: 29000 },
      { id: "bs-80", label: "80 Gems", price: 75000 }
    ]
  },
  {
    slug: "tom-and-jerry-chase",
    name: "Tom and Jerry: Chase",
    category: "playstore",
    publisher: "NetEase",
    image: "",
    fields: [
      { id: "user_id", label: "User ID", placeholder: "Contoh: 123456789" }
    ],
    nominals: [
      { id: "tj-60", label: "60 Diamonds", price: 15000 },
      { id: "tj-300", label: "300 Diamonds", price: 75000 }
    ]
  },
  {
    slug: "farlight-84",
    name: "Farlight 84",
    category: "playstore",
    publisher: "Farlight Games",
    image: "",
    fields: [
      { id: "user_id", label: "User ID", placeholder: "Contoh: 123456789" }
    ],
    nominals: [
      { id: "fl-60", label: "60 Diamonds", price: 15000 },
      { id: "fl-300", label: "300 Diamonds", price: 75000 }
    ]
  },
  {
    slug: "teamfight-tactics-mobile",
    name: "Teamfight Tactics Mobile",
    category: "playstore",
    publisher: "Riot Games",
    image: "",
    fields: [
      { id: "riot_id", label: "Riot ID", placeholder: "Contoh: Nama#TAG" }
    ],
    nominals: [
      { id: "tft-575", label: "575 TFT Coins", price: 59000 },
      { id: "tft-1380", label: "1380 TFT Coins", price: 139000 }
    ]
  },
  {
    slug: "moonlight-blade-m",
    name: "Moonlight Blade M",
    category: "playstore",
    publisher: "VNG",
    image: "",
    fields: [
      { id: "role_id", label: "Role ID", placeholder: "Contoh: 123456789" },
      { id: "server_id", label: "Server", placeholder: "Contoh: S1" }
    ],
    nominals: [
      { id: "mbm-60", label: "60 Tickets", price: 15000 },
      { id: "mbm-300", label: "300 Tickets", price: 75000 }
    ]
  },
  {
    slug: "seal-m-sea",
    name: "Seal M SEA",
    category: "playstore",
    publisher: "Playwith",
    image: "",
    fields: [
      { id: "user_id", label: "CS Code / User ID", placeholder: "Contoh: 123456789" }
    ],
    nominals: [
      { id: "sm-60", label: "60 Rubies", price: 15000 },
      { id: "sm-300", label: "300 Rubies", price: 75000 }
    ]
  },
  {
    slug: "tango-live-voucher",
    name: "Tango Live Voucher",
    category: "playstore",
    publisher: "Tango",
    image: "",
    fields: [
      { id: "user_id", label: "Email / ID Tango", placeholder: "Contoh: contoh@email.com" }
    ],
    nominals: [
      { id: "tg-100", label: "100 Coins", price: 20000 },
      { id: "tg-500", label: "500 Coins", price: 95000 }
    ]
  },
  {
    slug: "one-punch-man-the-strongest-sea",
    name: "One Punch Man: The Strongest SEA",
    category: "playstore",
    publisher: "FingerFun",
    image: "",
    fields: [
      { id: "user_id", label: "User ID", placeholder: "Contoh: 123456789" },
      { id: "server_id", label: "Server", placeholder: "Contoh: 101" }
    ],
    nominals: [
      { id: "opm-6", label: "6 Coupons", price: 15000 },
      { id: "opm-30", label: "30 Coupons", price: 75000 }
    ]
  }
];
