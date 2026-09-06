import { state } from "../state.js";
import { t } from "../config/i18n.js";
import { showToast } from "./modals.js";

export function renderRarityChips() {
  const container = document.getElementById("rarityChips");
  if (!container) return;
  
  const rarities = ["ALL", ...new Set(state.brawlersApiData.map(b => b.rarity).filter(Boolean))];
  container.innerHTML = "";

  rarities.forEach(r => {
    const chip = document.createElement("button");
    chip.className = `category-pill ${state.selectedRarityFilter === r ? 'active' : ''}`;
    chip.textContent = r === "ALL" ? t("allRarities", state.currentLang) : r;
    chip.onclick = () => {
      state.selectedRarityFilter = r;
      renderRarityChips();
      renderBrawlersModal();
    };
    container.appendChild(chip);
  });
}

export function renderBrawlersModal() {
  const container = document.getElementById("brawlersList");
  if (!container) return;
  container.innerHTML = "";

  if (state.brawlersApiData.length === 0) {
    container.innerHTML = `<div class="loading-state">${t("loadingBrawlers", state.currentLang)}</div>`;
    return;
  }

  const q = (document.getElementById("brawlerSearchInput")?.value || "").toLowerCase();
  const sortType = document.getElementById("brawlerSortSelect")?.value || "name_asc";

  let filtered = state.brawlersApiData.filter(brawler => {
    const matchesQuery = !q || brawler.name.toLowerCase().includes(q);
    const matchesRarity = state.selectedRarityFilter === "ALL" || brawler.rarity === state.selectedRarityFilter;
    return matchesQuery && matchesRarity;
  });

  filtered.sort((a, b) => {
    if (sortType === "name_asc") return a.name.localeCompare(b.name);
    if (sortType === "name_desc") return b.name.localeCompare(a.name);
    if (sortType === "rarity") return (b.rarityId || 0) - (a.rarityId || 0);
    if (sortType === "id") return a.id - b.id;
    return 0;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="loading-state">${t("noBrawlersFound", state.currentLang)}</div>`;
    return;
  }

  filtered.forEach(brawler => {
    const isBanned = state.bannedBrawlers.includes(brawler.id);
    const card = document.createElement("div");
    card.className = `brawler-card ${isBanned ? 'banned' : ''}`;
    card.onclick = () => toggleBanBrawler(brawler.id);

    const img = document.createElement("img");
    img.src = brawler.avatar || "https://cdn.brawlapi.com/brawlers/border/16000000.png";
    img.alt = brawler.name;
    img.loading = "lazy";

    const name = document.createElement("span");
    name.textContent = brawler.name;

    card.appendChild(img);
    card.appendChild(name);
    container.appendChild(card);
  });

  const bannedCountEl = document.getElementById("bannedCount");
  if (bannedCountEl) bannedCountEl.textContent = state.bannedBrawlers.length;
}

export function toggleBanBrawler(id) {
  if (state.bannedBrawlers.includes(id)) {
    state.bannedBrawlers = state.bannedBrawlers.filter(x => x !== id);
  } else {
    state.bannedBrawlers.push(id);
  }
  renderBrawlersModal();
}

export function invertBannedBrawlers() {
  const allIds = state.brawlersApiData.map(b => b.id);
  state.bannedBrawlers = allIds.filter(id => !state.bannedBrawlers.includes(id));
  renderBrawlersModal();
  showToast(t("invertedBrawlersToast", state.currentLang));
}

export function banVisibleBrawlers() {
  const targetList = state.selectedRarityFilter === "ALL" 
    ? state.brawlersApiData 
    : state.brawlersApiData.filter(b => b.rarity === state.selectedRarityFilter);
    
  targetList.forEach(b => {
    if (!state.bannedBrawlers.includes(b.id)) state.bannedBrawlers.push(b.id);
  });
  renderBrawlersModal();
}

export function unbanVisibleBrawlers() {
  if (state.selectedRarityFilter === "ALL") {
    state.bannedBrawlers = [];
  } else {
    const targetIds = state.brawlersApiData.filter(b => b.rarity === state.selectedRarityFilter).map(b => b.id);
    state.bannedBrawlers = state.bannedBrawlers.filter(id => !targetIds.includes(id));
  }
  renderBrawlersModal();
}