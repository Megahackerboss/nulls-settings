import { DEFAULT_MAPS, MAP_CATEGORIES } from "../config/maps.js";
import { bridgeClient } from "../api/bridgeClient.js";
import { state } from "../state.js";
import { t } from "../config/i18n.js";
import { copyToClipboard } from "../utils/clipboard.js";
import { showToast } from "./modals.js";

let selectedMapCategories = new Set(["all"]);
let mapSearchQuery = "";

function downloadMapJson(map) {
  const jsonStr = JSON.stringify(map.mapJson, null, 2);
  const blob = new Blob([jsonStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${map.id}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(t("mapDownloaded", state.currentLang));
}

async function injectMapToApk(map) {
  showToast(t("injectingMap", state.currentLang));
  try {
    const res = await bridgeClient.injectMapJson(map.mapJson);
    if (res.status === "success") {
      showToast(t("mapInjectedSuccess", state.currentLang));
    } else {
      alert("Błąd Bridge APK: " + (res.error || "Nieznany błąd"));
    }
  } catch (err) {
    alert("Brak połączenia z Bridge APK (Port 8888). Upewnij się, że aplikacja Null's Bridge działa w tle.");
  }
}

function toggleMapFavorite(mapId) {
  if (state.mapFavorites.includes(mapId)) {
    state.mapFavorites = state.mapFavorites.filter(id => id !== mapId);
  } else {
    state.mapFavorites.push(mapId);
  }
  state.saveMapFavorites();
  renderMapsList();
}

function handleMapCategoryClick(catId) {
  if (catId === "all") {
    selectedMapCategories.clear();
    selectedMapCategories.add("all");
  } else {
    selectedMapCategories.delete("all");
    if (selectedMapCategories.has(catId)) {
      selectedMapCategories.delete(catId);
    } else {
      selectedMapCategories.add(catId);
    }
    if (selectedMapCategories.size === 0) selectedMapCategories.add("all");
  }
  renderMapCategoryChips();
  renderMapsList();
}

export function renderMapCategoryChips() {
  const container = document.getElementById("mapCategoryChips");
  if (!container) return;
  container.innerHTML = "";

  MAP_CATEGORIES.forEach(cat => {
    const isSelected = selectedMapCategories.has(cat.id);
    const pill = document.createElement("button");
    pill.className = `category-pill ${isSelected ? 'active' : ''}`;
    pill.textContent = cat.label;
    pill.onclick = () => handleMapCategoryClick(cat.id);
    container.appendChild(pill);
  });
}

export function renderMapsList() {
  const container = document.getElementById("mapsListContainer");
  if (!container) return;
  container.innerHTML = "";

  const q = mapSearchQuery.toLowerCase().trim();

  let filtered = DEFAULT_MAPS.filter(map => {
    const matchesCat = selectedMapCategories.has("all") || 
      map.categories.some(c => selectedMapCategories.has(c));
    const matchesQuery = !q || 
      map.name.toLowerCase().includes(q) || 
      map.desc.toLowerCase().includes(q) ||
      map.author.toLowerCase().includes(q) ||
      map.gameMode.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  filtered.sort((a, b) => {
    const aFav = state.mapFavorites.includes(a.id) ? 1 : 0;
    const bFav = state.mapFavorites.includes(b.id) ? 1 : 0;
    return bFav - aFav;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="loading-state">${t("noMapsFound", state.currentLang)}</div>`;
    return;
  }

  filtered.forEach(map => {
    const card = document.createElement("div");
    card.className = "script-card";

    const isFav = state.mapFavorites.includes(map.id);
    const tagsHtml = map.categories
      .map(cat => `<span class="script-tag tag-minigame">${cat.toUpperCase()}</span>`)
      .join("");

    card.innerHTML = `
      <div class="script-card-header">
        <div class="script-meta-left">
          <button class="fav-btn script-fav-btn ${isFav ? 'active' : ''}" title="Favorite">★</button>
          <div class="script-meta-tags">${tagsHtml}</div>
        </div>
        <span class="script-author">👤 ${map.author}</span>
      </div>
      <h3 class="script-title">${map.name}</h3>
      <p class="script-desc">${map.desc}</p>
      <div class="script-uuid-tag">Mode: ${map.gameMode}</div>
      <div class="script-actions" style="margin-top: 8px;">
        <button class="btn-script-launch btn-inject-map" style="background: linear-gradient(90deg, #10b981 0%, #059669 100%);">
          📲 Wgraj przez APK
        </button>
        <button class="tool-btn btn-copy-json" title="Kopiuj JSON">📋</button>
        <button class="tool-btn btn-dl-json" title="Pobierz plik .JSON">💾</button>
      </div>
    `;

    card.querySelector(".script-fav-btn").onclick = (e) => {
      e.stopPropagation();
      toggleMapFavorite(map.id);
    };

    card.querySelector(".btn-inject-map").onclick = (e) => {
      e.stopPropagation();
      injectMapToApk(map);
    };

    card.querySelector(".btn-copy-json").onclick = async (e) => {
      e.stopPropagation();
      await copyToClipboard(JSON.stringify(map.mapJson, null, 2));
      showToast(t("mapJsonCopied", state.currentLang));
    };

    card.querySelector(".btn-dl-json").onclick = (e) => {
      e.stopPropagation();
      downloadMapJson(map);
    };

    container.appendChild(card);
  });
}

export function initMapsView() {
  const searchInput = document.getElementById("mapSearchInput");
  if (searchInput) {
    searchInput.oninput = (e) => {
      mapSearchQuery = e.target.value;
      renderMapsList();
    };
  }
  renderMapCategoryChips();
  renderMapsList();
}