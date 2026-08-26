const BASE62_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

export function encodeBase62(sourceBytes) {
  if (sourceBytes.length === 0) return "";
  const digits = [0];
  for (let i = 0; i < sourceBytes.length; i++) {
    let carry = sourceBytes[i];
    for (let j = 0; j < digits.length; j++) {
      carry += digits[j] << 8;
      digits[j] = carry % 62;
      carry = (carry / 62) | 0;
    }
    while (carry > 0) {
      digits.push(carry % 62);
      carry = (carry / 62) | 0;
    }
  }
  let result = "";
  for (let k = 0; k < sourceBytes.length && sourceBytes[k] === 0; k++) {
    result += BASE62_ALPHABET[0];
  }
  for (let q = digits.length - 1; q >= 0; q--) {
    result += BASE62_ALPHABET[digits[q]];
  }
  return result;
}

export function createBattleSettingsLink(values, bannedBrawlers, realmLocation) {
  const c = values;
  const bp = [
    (c.hitPointsLevel ?? 11) - 11,
    (c.attackLevel ?? 11) - 11,
    (c.superLevel ?? 11) - 11,
    (c.battleLevel ?? 11) - 11,
    (c.movementSpeed ?? 100) - 100,
    (c.reloadSpeed ?? 100) - 100,
    c.superCharge ?? 100,
    c.chargeSuper ?? 0,
    c.chargeHypercharge ?? 0,
    (c.gadgetsCooldown ?? 100) - 100,
    c.additionalPets ?? 0,
    (c.poisonDamage ?? 20) - 20,
    c.healthRegeneration ?? 13,
    c.disablePoison ? 1 : 0,
    c.botsAiDifficulty ?? 4,
    (c.respawnShieldDuration ?? 3) - 3,
    c.allowGadgets ? 1 : 0,
    c.allowStarPowers ? 1 : 0,
    c.allowHypercharges ? 1 : 0,
    c.numberOfGears ?? 2,
    c.boxesPowerPoints ?? 1,
    c.disablePoisonProgressive ? 1 : 0,
    c.baseSpawnOffset ?? 0,
    c.restrictJoining ? 1 : -1,
    c.brawlersPowerPointsRate ?? 100,
    c.showSelectedBrawlers ? 1 : 0,
    c.allowEarlyExit ? 1 : 0,
    c.showChat ? 1 : 0,
    c.allowBuffiesGadgets ? 1 : 0,
    c.allowBuffiesStarPowers ? 1 : 0,
    c.allowBuffiesHypercharges ? 1 : 0,
    c.periodicity ?? 20
  ];

  const payload = {
    bp: bp,
    bc: bannedBrawlers,
    realm: realmLocation
  };

  const jsonBytes = new TextEncoder().encode(JSON.stringify(payload));
  const encodedData = encodeBase62(jsonBytes);
  return `nullsbrawl://createAndJoinRoom?roomname=params:v2:${encodedData}&friendly=1&side=0`;
}