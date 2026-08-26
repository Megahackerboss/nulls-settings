export const DEFAULT_PRESETS = [
  {
    name: "Classic",
    desc: "Domyślne parametry standardowej bitwy",
    values: {},
    banned: []
  },
  {
    name: "Nani / Darryl Run",
    desc: "Brak obrażeń z ataku, natychmiastowe ładowanie ulta, wyłączony gaz",
    values: {
      hitPointsLevel: 110,
      attackLevel: -13,
      superLevel: -13,
      battleLevel: 110,
      movementSpeed: 100,
      reloadSpeed: 100,
      superCharge: 0,
      periodicity: 1,
      chargeSuper: 100,
      chargeHypercharge: 0,
      boxesPowerPoints: 1,
      brawlersPowerPointsRate: 20,
      gadgetsCooldown: 20,
      additionalPets: 0,
      poisonDamage: 0,
      healthRegeneration: 100,
      botsAiDifficulty: -1,
      respawnShieldDuration: 30,
      baseSpawnOffset: 0,
      disablePoison: true,
      disablePoisonProgressive: true,
      restrictJoining: false,
      showSelectedBrawlers: true,
      allowEarlyExit: true,
      showChat: true,
      allowGadgets: true,
      allowStarPowers: false,
      allowHypercharges: false,
      numberOfGears: 0,
      allowBuffiesGadgets: false,
      allowBuffiesStarPowers: false,
      allowBuffiesHypercharges: false,
      preferredLocation: null
    },
    banned: [
      16000108, 16000107, 16000106, 16000105, 16000104, 16000103, 16000097, 16000098,
      16000099, 16000100, 16000101, 16000102, 16000096, 16000095, 16000093, 16000094,
      16000092, 16000091, 16000085, 16000086, 16000087, 16000088, 16000089, 16000090,
      16000084, 16000083, 16000082, 16000081, 16000080, 16000079, 16000073, 16000074,
      16000075, 16000076, 16000077, 16000078, 16000072, 16000071, 16000070, 16000069,
      16000068, 16000067, 16000061, 16000062, 16000063, 16000064, 16000065, 16000066,
      16000060, 16000053, 16000052, 16000059, 16000058, 16000051, 16000050, 16000057,
      16000056, 16000049, 16000048, 16000054, 16000042, 16000043, 16000037, 16000038,
      16000044, 16000045, 16000046, 16000047, 16000041, 16000040, 16000039, 16000035,
      16000028, 16000027, 16000034, 16000032, 16000026, 16000025, 16000031, 16000030,
      16000024, 16000023, 16000029, 16000017, 16000019, 16000020, 16000021, 16000022,
      16000016, 16000010, 16000004, 16000003, 16000009, 16000015, 16000014, 16000013,
      16000012, 16000011, 16000005, 16000006, 16000007, 16000008, 16000002, 16000001,
      16000000
    ]
  },
  {
    name: "Boss Fight & Mini-Games",
    desc: "Brak gazu na mapie, 0 botów, dodatkowe pety i stałe spawny.",
    values: {
      disablePoison: true,
      additionalPets: 5,
      botsAiDifficulty: -1,
      baseSpawnOffset: 1
    },
    banned: []
  },
  {
    name: "Hardcore 1-Shot",
    desc: "Poziom ataku 110, 0% regeneracji, natychmiastowa eliminacja.",
    values: {
      attackLevel: 110,
      healthRegeneration: 0,
      respawnShieldDuration: 1
    },
    banned: []
  }
];