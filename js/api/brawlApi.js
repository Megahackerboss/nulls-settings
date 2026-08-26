export async function fetchBrawlersList() {
  try {
    const res = await fetch("https://api.brawlapi.com/v1/brawlers");
    const data = await res.json();
    if (!data || !data.list) return [];

    return data.list.map(b => ({
      id: b.id,
      name: b.name,
      avatar: b.imageUrl || (b.avatar ? b.avatar.imageUrl : ""),
      rarity: b.rarity ? b.rarity.name : "Inne",
      rarityId: b.rarity ? b.rarity.id : 0,
      className: b.class ? b.class.name : "Inne"
    }));
  } catch (err) {
    console.error("BrawlAPI fetch error:", err);
    return [];
  }
}