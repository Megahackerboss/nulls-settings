/**
 * Baza skryptów Lua dla Null's Brawl z obsługą wielu kategorii na skrypt.
 * Dostępne kategorie: 'robots' | 'cursed' | 'minigame' | 'fun' | 'crash'
 */
export const DEFAULT_SCRIPTS = [
  // --- ISTNIEJĄCE SKRYPTY ---
  {
    id: "god",
    name: "God",
    categories: ["fun"],
    author: "ReareKit",
    desc: "Owner got much hp.",
    uuid: "01a03027-6cc9-7441-b2cf-d97de4adeb65"
  },
  {
    id: "tntpin",
    name: "Tnt pin",
    categories: ["cursed", "fun"],
    author: "ReareKit",
    desc: "If you use pin, then you spawn tnt.",
    uuid: "01a032e2-78ee-79a4-b5b2-390bf3924f3f"
  },
  {
    id: "tntnomove",
    name: "Tnt no move",
    categories: ["cursed", "fun"],
    author: "ReareKit",
    desc: "When you no move, you spawn tnt.",
    uuid: "01a032e7-0c5e-7406-ab35-d4335eb8f907"
  },
  {
    id: "snake1",
    name: "Snake1",
    categories: ["minigame"],
    author: "ReareKit",
    desc: "Snake move when you move(only owner).",
    uuid: "01a0332d-6378-721a-9344-3edd037e6e10"
  },
  {
    id: "snake2",
    name: "Snake2",
    categories: ["minigame"],
    author: "ReareKit",
    desc: "Snake move when you move, 2 snakes.",
    uuid: "01a034f9-bfd1-7927-a57d-ccf705dc570e"
  },
  {
    id: "boxpin",
    name: "Box Pin",
    categories: ["fun"],
    author: "RearKit",
    desc: "When you use pin then you spawn powercube with 4500hp in all game modes.",
    uuid: "01a0328d-96df-7a43-85ea-6d5e04822b0f"
  },
  {
    id: "tntsec",
    name: "TNT every second",
    categories: ["fun", "cursed"],
    author: "RearKit",
    desc: "ALl player spawn tnt every second.",
    uuid: "01a03308-5749-732b-8612-4345a4e94224"
  },
  {
    id: "godzillapin",
    name: "Godzilla Pin",
    categories: ["crash"],
    author: "RearKit",
    desc: "When you use emote, you spawn godzilla. (WARRNING: KILL GODZILLA IS CRASH)",
    uuid: "01a03a41-e0ca-74a3-a493-e2831b986795"
  },
  {
    id: "snake3",
    name: "Snake all players",
    categories: ["fun", "minigame"],
    author: "RearKit",
    desc: "All players got snake, snake move when player move.",
    uuid: "01a03512-63ce-7139-9587-5c38ae6f422c"
  },
  {
    id: "snake4",
    name: "Players head snake",
    categories: ["fun", "minigame"],
    author: "RearKit",
    desc: "All players got snake, snake move when player move.",
    uuid: "01a04d1b-9cfd-7119-a550-18e35c64ec02"
  },
  {
    id: "ghost1",
    name: "primo ghost",
    categories: ["fun"],
    author: "RearKit",
    desc: "Primo is ghost",
    uuid: "01a05921-c0d0-7e2a-93d6-a1bf3b4c7c5b"
  },
  {
    id: "ghost2",
    name: "Host is ghost",
    categories: ["fun"],
    author: "RearKit",
    desc: "Host is ghost.",
    uuid: "01a059ee-5855-7998-b955-1c8a8409a567"
  },
  {
    id: "ghost3",
    name: "Bolt is ghost",
    categories: ["fun"],
    author: "RearKit",
    desc: "Bolt is ghost.",
    uuid: "01a05c14-82fc-78fb-af22-045684a4b48b"
  },
  {
    id: "amongus10",
    name: "Among Us",
    categories: ["minigame", "cursed"],
    author: "RearKit",
    desc: "This is implementation among us to null's brawl, use chat for rules.",
    uuid: "01a06e52-a90b-7608-9962-525b16d75321"
  },
  {
    id: "robotsw",
    name: "Swarm Robots",
    categories: ["robots"],
    author: "Evserym",
    desc: "Spawn 2 boss robot",
    uuid: "01a02ff3-491a-7088-9380-10016d9e7d8a"
  },
  {
    id: "crash1",
    name: "Crash",
    categories: ["crash"],
    author: "Evserym",
    desc: "Crash game when start.",
    uuid: "01a02b2e-839b-77df-a847-1884ae985a3f"
  },
  {
    id: "buffwalk",
    name: "Spawn buff when move",
    categories: ["fun", "cursed"],
    author: "Evresym",
    desc: "When owner move, then spawn buff items.",
    uuid: "01a035b6-c402-74a4-80c1-2110d7e5c3c5"
  },
  {
    id: "instantdeath",
    name: "Instant death",
    categories: ["cursed"],
    author: "Evresym",
    desc: "Just death.",
    uuid: "01a04ee3-5217-7cae-92dc-0adedc03a64f"
  },

  // --- NOWE SKRYPTY: lilmuff1 ---
  {
    id: "bedwars-beta",
    name: "BedWars beta",
    categories: ["minigame", "fun"],
    author: "lilmuff1",
    desc: "BedWars minigame beta version.",
    uuid: "01a04dd3-ab8f-77b6-ab1c-e388a78b10e1"
  },
  {
    id: "mine-lilmuff1",
    name: "Mine",
    categories: ["fun", "cursed"],
    author: "lilmuff1",
    desc: "Mine mechanics script.",
    uuid: "01a029da-3b65-7580-8001-1d72e7fe002b"
  },
  {
    id: "raidboss-lilmuff1",
    name: "RaidBoss",
    categories: ["robots", "minigame"],
    author: "lilmuff1",
    desc: "Custom Raid Boss fight mechanics.",
    uuid: "01a02a1b-f394-76ee-ae40-15ec1695773d"
  },
  {
    id: "orb-spawner",
    name: "OrbSpawner",
    categories: ["fun"],
    author: "lilmuff1",
    desc: "Spawns orbs in game.",
    uuid: "01a02ad6-9072-7376-87fd-7c8449d583bb"
  },
  {
    id: "fun-lilmuff1-1",
    name: "FUN",
    categories: ["fun"],
    author: "lilmuff1",
    desc: "Fun modifier script.",
    uuid: "01a029e9-592d-7869-8ed0-49c11b08d64d"
  },
  {
    id: "fun-lilmuff1-2",
    name: "FUN 2",
    categories: ["fun"],
    author: "lilmuff1",
    desc: "Fun modifier script part 2.",
    uuid: "01a029f1-c27b-7a26-bd2c-ba9fb7a7443c"
  },
  {
    id: "megaboss-warning-360",
    name: "MegaBossWarning360 on death",
    categories: ["robots", "cursed"],
    author: "lilmuff1",
    desc: "Triggers Mega Boss warning effect on death in a 360 pattern.",
    uuid: "01a024c2-9bde-70eb-8fdf-ff26d46e5cbf"
  },
  {
    id: "characters-gallery",
    name: "Characters Gallery",
    categories: ["fun"],
    author: "lilmuff1",
    desc: "Showcase / Gallery of characters.",
    uuid: "01a0258d-036f-7adf-b7a6-c950b73fd25c"
  },
  {
    id: "springboard-up-fullmap",
    name: "SpringBoardUp full map",
    categories: ["fun", "cursed"],
    author: "lilmuff1",
    desc: "Springboards across the entire map.",
    uuid: "01a029bb-ca43-7623-b234-3114d5bc9642"
  },
  {
    id: "oneshot",
    name: "ONESHOT",
    categories: ["cursed", "fun"],
    author: "lilmuff1",
    desc: "One shot kill mode.",
    uuid: "01a029a8-0990-771f-9d11-5b29a41bb0cc"
  },
  {
    id: "items-gallery",
    name: "items gallery",
    categories: ["fun"],
    author: "lilmuff1",
    desc: "Showcase gallery of items.",
    uuid: "01a0264a-0635-7193-87ba-ce4e9b2d6d13"
  },
  {
    id: "all-blocks-test",
    name: "all blocks test",
    categories: ["fun"],
    author: "lilmuff1",
    desc: "Test script showcasing all block types.",
    uuid: "01a023c9-5fe8-7dc6-99f4-d971bbc04449"
  },
  {
    id: "brawlball-lilmuff1",
    name: "BrawlBall",
    categories: ["minigame", "fun"],
    author: "lilmuff1",
    desc: "Custom Brawl Ball script.",
    uuid: "01a02487-07e5-7c3a-85c8-6e4c469f8cc9"
  },
  {
    id: "area-effects-gallery",
    name: "area effects gallery",
    categories: ["fun"],
    author: "lilmuff1",
    desc: "Showcase of area of effect visual markers and triggers.",
    uuid: "01a02436-130c-7e9b-9289-babbed97a913"
  },
  {
    id: "meeple-wall-default",
    name: "MeepleWallDefault",
    categories: ["fun"],
    author: "lilmuff1",
    desc: "Meeple wall mechanics / test script.",
    uuid: "01a023b6-23cd-797e-be5b-0ffdaffdcca9"
  },

  // --- NOWE SKRYPTY: denysdt ---
  {
    id: "tower-defence-2",
    name: "Tower Defence 2",
    categories: ["minigame", "robots"],
    author: "denysdt",
    desc: "Tower Defence mode v2.",
    uuid: "01a044ff-7594-768e-a557-99b89e9c3fb4"
  },
  {
    id: "pvp-denysdt",
    name: "pvp",
    categories: ["fun", "minigame"],
    author: "denysdt",
    desc: "Custom PvP battle script.",
    uuid: "01a03025-7ccd-74c7-878f-eb8a5c34cd13"
  },
  {
    id: "tower-defence-1",
    name: "tower defence",
    categories: ["minigame", "robots"],
    author: "denysdt",
    desc: "Classic Tower Defence minigame.",
    uuid: "01a0253f-8c4b-7fa3-91c9-a5979eb066f6"
  },
  {
    id: "spinner-denysdt",
    name: "spinner",
    categories: ["fun", "cursed"],
    author: "denysdt",
    desc: "Spinner mechanic.",
    uuid: "01a0445d-3b1f-729b-83a1-b0047c4ee31e"
  },
  {
    id: "random-blocks",
    name: "random blocks",
    categories: ["fun", "cursed"],
    author: "denysdt",
    desc: "Spawns or places random blocks across map.",
    uuid: "01a0235a-9757-7a99-98d1-96c2422a989b"
  },
  {
    id: "td-not-for-playing",
    name: "tower defence not for playing",
    categories: ["minigame"],
    author: "denysdt",
    desc: "Tower defence test / dev script.",
    uuid: "01a03065-3079-7477-9cea-37f8055abf7d"
  },
  {
    id: "td-godmode",
    name: "tower defence godmode",
    categories: ["minigame", "fun"],
    author: "denysdt",
    desc: "Tower defence with godmode enabled.",
    uuid: "01a03060-e08d-7cca-8484-8338cedd4dfb"
  },
  {
    id: "td-hardmode",
    name: "tower defence hardmode",
    categories: ["minigame", "cursed"],
    author: "denysdt",
    desc: "Tower defence hard difficulty.",
    uuid: "01a03058-2d37-71d8-88aa-cf295c4ef221"
  },
  {
    id: "for-rearekit-barrels",
    name: "for rearekit barrels",
    categories: ["fun"],
    author: "denysdt",
    desc: "Barrels modification script.",
    uuid: "01a02952-bf2f-7fd3-b5fa-0722abbfe112"
  },
  {
    id: "kenji-bullet-hell",
    name: "kenji bullet hell",
    categories: ["minigame", "cursed"],
    author: "denysdt",
    desc: "Kenji bullet hell projectile madness.",
    uuid: "01a00c05-f875-7920-8749-ac108f1f7ceb"
  },
  {
    id: "map-destroyer",
    name: "map destroyer",
    categories: ["crash", "cursed"],
    author: "denysdt",
    desc: "Destroys map blocks and environment.",
    uuid: "01a021a8-8781-7073-a811-ca8bb0ee83eb"
  },

  // --- NOWE SKRYPTY: Danila ---
  {
    id: "tic-tac-toe",
    name: "tic tac toe",
    categories: ["minigame"],
    author: "Danila",
    desc: "Playable Tic Tac Toe (kółko i krzyżyk) minigame.",
    uuid: "01a02a2d-97f0-7948-9b49-e1e0a29cc628"
  },
  {
    id: "d-pad",
    name: "d-pad",
    categories: ["fun", "minigame"],
    author: "Danila",
    desc: "D-pad controller script.",
    uuid: "01a03b5e-1768-74f6-9887-427dd7e209e1"
  },
  {
    id: "game-of-life",
    name: "game of life",
    categories: ["minigame", "fun"],
    author: "Danila",
    desc: "Conway's Game of Life simulation on map.",
    uuid: "01a03404-3e5e-73d2-a86e-c46d7df19553"
  },
  {
    id: "springboard-button",
    name: "springboard button",
    categories: ["fun"],
    author: "Danila",
    desc: "Button triggers springboard effect.",
    uuid: "01a0398a-e350-792f-b1f4-ecbf5684acc3"
  },
  {
    id: "snake-danila",
    name: "snake",
    categories: ["minigame"],
    author: "Danila",
    desc: "Snake minigame implementation.",
    uuid: "01a029fa-ae26-7366-a16f-a8d2e98e72b8"
  },
  {
    id: "blockeater",
    name: "blockeater",
    categories: ["cursed", "fun"],
    author: "Danila",
    desc: "Consumes map blocks.",
    uuid: "01a029a6-4c32-706b-bac7-7888187014d0"
  },
  {
    id: "snap-characters-to-tiles",
    name: "snap characters to tiles",
    categories: ["cursed", "minigame"],
    author: "Danila",
    desc: "Grid tile movement snapping for characters.",
    uuid: "01a02744-fd43-74f6-a6e7-006fb437c3c4"
  },
  {
    id: "split-damage-teammates",
    name: "split damage between teammates",
    categories: ["fun", "cursed"],
    author: "Danila",
    desc: "Damage taken is split evenly between teammates.",
    uuid: "01a02726-522e-7246-ab4d-5537952b80f3"
  },
  {
    id: "share-player-damage",
    name: "share player damage",
    categories: ["fun", "cursed"],
    author: "Danila",
    desc: "Shared damage pool among players.",
    uuid: "01a0194f-468d-7071-a59f-7ff652b78a22"
  },

  // --- NOWE SKRYPTY: Banaanae ---
  {
    id: "banaanae-script-19",
    name: "New Script 19",
    categories: ["fun"],
    author: "Banaanae",
    desc: "Custom script by Banaanae.",
    uuid: "01a0335e-0a16-75c9-945a-b5c771c72098"
  },
  {
    id: "banaanae-script-18",
    name: "New Script 18",
    categories: ["fun"],
    author: "Banaanae",
    desc: "Custom script by Banaanae.",
    uuid: "01a03343-d72d-7295-b00e-4a8f749f3972"
  },
  {
    id: "gzilla-banaanae",
    name: "gzilla",
    categories: ["robots", "cursed"],
    author: "Banaanae",
    desc: "Godzilla modification script.",
    uuid: "01a0325d-3958-752f-9f63-7dbab568d666"
  },
  {
    id: "banaanae-script-15",
    name: "New Script 15",
    categories: ["fun"],
    author: "Banaanae",
    desc: "Custom script by Banaanae.",
    uuid: "01a03250-3f6d-7cac-b1a2-be48e219338c"
  },
  {
    id: "godzilla-banaanae",
    name: "Godzilla",
    categories: ["robots", "fun"],
    author: "Banaanae",
    desc: "Godzilla script.",
    uuid: "01a03248-69e3-7e7c-a225-316ac2eff633"
  },
  {
    id: "kenji-funny",
    name: "Kenji funny",
    categories: ["fun", "cursed"],
    author: "Banaanae",
    desc: "Funny Kenji mechanics.",
    uuid: "01a02e05-9418-75be-b8d7-40852a354eef"
  },
  {
    id: "banaanae-script-13",
    name: "New Script 13",
    categories: ["fun"],
    author: "Banaanae",
    desc: "Custom script by Banaanae.",
    uuid: "01a02e0a-7a0b-702a-93df-86d4fa012e4e"
  },
  {
    id: "boss-minion-st",
    name: "BossMinionST",
    categories: ["robots"],
    author: "Banaanae",
    desc: "Boss Minion spawner / controller.",
    uuid: "01a02e04-1ced-71f3-ad9c-929beae11ba1"
  },
  {
    id: "megaboss-bear-nita",
    name: "MegaBossBearWithNitaCustom",
    categories: ["robots", "cursed"],
    author: "Banaanae",
    desc: "Custom Mega Boss Bear with Nita setup.",
    uuid: "01a02dfd-cf7f-7988-87d8-f5f2f67b228e"
  },
  {
    id: "mega-nita",
    name: "mega nita",
    categories: ["fun", "cursed"],
    author: "Banaanae",
    desc: "Mega Nita modification.",
    uuid: "01a02df8-21be-77b6-8360-4bd6e0005716"
  },
  {
    id: "spawn-lightyear",
    name: "Spawn lightyear",
    categories: ["fun"],
    author: "Banaanae",
    desc: "Spawns Lightyear entity.",
    uuid: "01a02de8-0bb6-7fd5-b965-bf215fe20a0a"
  },
  {
    id: "point-banaanae",
    name: "point",
    categories: ["minigame", "fun"],
    author: "Banaanae",
    desc: "Point / score mechanic.",
    uuid: "01a02dde-44d7-77a5-a7df-202217bf3cae"
  },
  {
    id: "reviver-banaanae",
    name: "Reviver",
    categories: ["fun"],
    author: "Banaanae",
    desc: "Revive mechanics script.",
    uuid: "01a02dd8-052d-7ea9-a2cc-908d4c845b9c"
  },
  {
    id: "test-new-uuid",
    name: "test new uuid",
    categories: ["fun"],
    author: "Banaanae",
    desc: "UUID test script.",
    uuid: "01a02dd6-d7ee-75c8-a3b9-d53b6fe1f55e"
  },
  {
    id: "banaanae-test-1",
    name: "test",
    categories: ["fun"],
    author: "Banaanae",
    desc: "Test script by Banaanae.",
    uuid: "01a02dcc-1ed7-722a-9224-45ba523c4d4f"
  },
  {
    id: "b2asic-lua",
    name: "b2asic.lua",
    categories: ["fun"],
    author: "Banaanae",
    desc: "Basic Lua script template / test.",
    uuid: "01a0293c-dec1-72a9-a8e8-19b99b61fc5b"
  },
  {
    id: "banaanae-script-2",
    name: "New Script 2",
    categories: ["fun"],
    author: "Banaanae",
    desc: "Custom script by Banaanae.",
    uuid: "01a0293c-b278-71e3-a000-bbcca402726d"
  },
  {
    id: "banaanae-test-2",
    name: "test",
    categories: ["fun"],
    author: "Banaanae",
    desc: "Test script by Banaanae.",
    uuid: "01a0293a-81ae-711d-9c65-30354db4879d"
  },

  // --- NOWE SKRYPTY: d2rkmean ---
  {
    id: "d2rkmean-script-35",
    name: "New Script 35",
    categories: ["fun"],
    author: "d2rkmean",
    desc: "Custom script by d2rkmean.",
    uuid: "01a02977-2953-7e27-a7bc-e378902ba13e"
  },

  // --- NOWE SKRYPTY: Егор ---
  {
    id: "roborubka-egor",
    name: "Роборубка",
    categories: ["robots", "minigame"],
    author: "Егор",
    desc: "Robo Rumble custom game mode.",
    uuid: "01a03f74-246a-7bbb-96d0-70e0421a5a35"
  },

  // --- NOWE SKRYPTY: Ьанчик ---
  {
    id: "teleport-home-slow-3x",
    name: "Teleport home slow 3x",
    categories: ["fun", "cursed"],
    author: "Ьанчик",
    desc: "Slowly teleports players home 3x.",
    uuid: "01a06d26-afc3-7b98-a529-7e1b12168b36"
  },
  {
    id: "teleport-home-fast-3x",
    name: "Teleport home fast 3x",
    categories: ["fun", "cursed"],
    author: "Ьанчик",
    desc: "Rapidly teleports players home 3x.",
    uuid: "01a06d22-4968-75bb-b2b3-3b4910d4a521"
  },
  {
    id: "teleport-home",
    name: "Teleport home",
    categories: ["fun", "cursed"],
    author: "Ьанчик",
    desc: "Teleports player to home / spawn point.",
    uuid: "01a06d1f-48cd-7d35-91bd-865269b44793"
  },
  {
    id: "pokemon-banchik",
    name: "POKEMON",
    categories: ["minigame", "fun"],
    author: "Ьанчик",
    desc: "Pokemon themed custom minigame / mode.",
    uuid: "01a069fa-fafd-7620-a742-69242a2626a9"
  }
];

export const SCRIPT_CATEGORIES = [
  { id: "all", label: "ALL" },
  { id: "robots", label: "🤖 ROBOTS" },
  { id: "cursed", label: "💀 CURSED" },
  { id: "minigame", label: "🎮 MINIGAME" },
  { id: "fun", label: "🎉 FUN" },
  { id: "crash", label: "💥 CRASH" }
];
