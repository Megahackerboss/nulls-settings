export const CONFIG_SCHEMA = [
  // UPGRADE LEVELS
  { id: "hitPointsLevel", sec: "sec_upgrade", label: "Hit points level", type: "number", min: -13, max: 110, def: 11, step: 1, unit: "" },
  { id: "attackLevel", sec: "sec_upgrade", label: "Attack level", type: "number", min: -13, max: 110, def: 11, step: 1, unit: "" },
  { id: "superLevel", sec: "sec_upgrade", label: "Super level", type: "number", min: -13, max: 110, def: 11, step: 1, unit: "" },
  { id: "battleLevel", sec: "sec_upgrade", label: "Battle level", type: "number", min: -13, max: 110, def: 11, step: 1, unit: "" },

  // MULTIPLIERS
  { id: "movementSpeed", sec: "sec_multipliers", label: "Movement speed", type: "number", min: 0, max: 250, def: 100, step: 5, unit: "%" },
  { id: "reloadSpeed", sec: "sec_multipliers", label: "Reload speed", type: "number", min: 0, max: 600, def: 100, step: 10, unit: "%" },
  { id: "superCharge", sec: "sec_multipliers", label: "Super charge", type: "number", min: 0, max: 600, def: 100, step: 10, unit: "%" },

  // AUTO CHARGES
  { id: "periodicity", sec: "sec_auto", label: "Periodicity", type: "number", min: 1, max: 200, def: 20, step: 1, unit: "Δ" },
  { id: "chargeSuper", sec: "sec_auto", label: "Charge super", type: "number", min: 0, max: 100, def: 0, step: 5, unit: "%" },
  { id: "chargeHypercharge", sec: "sec_auto", label: "Charge hypercharge", type: "number", min: 0, max: 100, def: 0, step: 5, unit: "%" },

  // ITEMS DROP
  { id: "boxesPowerPoints", sec: "sec_items", label: "Showdown buffs from boxes", type: "number", min: 0, max: 15, def: 1, step: 1, unit: "" },
  { id: "brawlersPowerPointsRate", sec: "sec_items", label: "Showdown buffs from brawlers", type: "number", min: 0, max: 700, def: 100, step: 10, unit: "%" },

  // OTHER VALUES
  { id: "gadgetsCooldown", sec: "sec_other", label: "Gadgets cooldown", type: "number", min: 0, max: 300, def: 100, step: 10, unit: "%" },
  { id: "additionalPets", sec: "sec_other", label: "Additional pets", type: "number", min: 0, max: 20, def: 0, step: 1, unit: "" },
  { id: "poisonDamage", sec: "sec_other", label: "Poison damage", type: "number", min: 0, max: 100, def: 20, step: 1, unit: "%" },
  { id: "healthRegeneration", sec: "sec_other", label: "Health regeneration", type: "number", min: 0, max: 100, def: 13, step: 1, unit: "%" },
  { id: "botsAiDifficulty", sec: "sec_other", label: "Bots AI strength", type: "number", min: -1, max: 4, def: 4, step: 1, unit: "" },
  { id: "respawnShieldDuration", sec: "sec_other", label: "Respawn shield duration", type: "number", min: 0, max: 30, def: 3, step: 1, unit: "s" },
  { id: "baseSpawnOffset", sec: "sec_other", label: "Base player spawn point", type: "number", min: 0, max: 10, def: 0, step: 1, unit: "" },

  // FLAGS
  { id: "disablePoison", sec: "sec_flags", label: "Disable poison (completely)", type: "bool", def: false },
  { id: "disablePoisonProgressive", sec: "sec_flags", label: "Disable progressive poison damage", type: "bool", def: false },
  { id: "restrictJoining", sec: "sec_flags", label: "Restrict joining the room", type: "bool", def: false },
  { id: "showSelectedBrawlers", sec: "sec_flags", label: "Show all selected brawlers", type: "bool", def: false },
  { id: "allowEarlyExit", sec: "sec_flags", label: "Allow early exit from battle", type: "bool", def: false },
  { id: "showChat", sec: "sec_flags", label: "Show chat during the battle", type: "bool", def: false },

  // ABILITIES
  { id: "allowGadgets", sec: "sec_abilities", label: "Allow gadgets", type: "bool", def: true },
  { id: "allowStarPowers", sec: "sec_abilities", label: "Allow star powers", type: "bool", def: true },
  { id: "allowHypercharges", sec: "sec_abilities", label: "Allow hypercharges", type: "bool", def: true },
  { id: "numberOfGears", sec: "sec_abilities", label: "Number of gears", type: "number", min: 0, max: 2, def: 2, step: 1, unit: "" },
  { id: "allowBuffiesGadgets", sec: "sec_abilities", label: "Allow buffies for gadgets", type: "bool", def: true },
  { id: "allowBuffiesStarPowers", sec: "sec_abilities", label: "Allow buffies for star powers", type: "bool", def: true },
  { id: "allowBuffiesHypercharges", sec: "sec_abilities", label: "Allow buffies for hypercharges", type: "bool", def: true },

  // SERVER
  { id: "preferredLocation", sec: "sec_server", label: "Preferred location", type: "select", options: [null, "eu", "us", "asia", "sa"], def: null }
];