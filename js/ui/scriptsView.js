import { DEFAULT_SCRIPTS, SCRIPT_CATEGORIES } from "../config/scripts.js";
import { copyToClipboard } from "../utils/clipboard.js";
import { showToast } from "./modals.js";

// Zbiór aktywnych kategorii filtrów
let selectedCategories = new Set(["all"]);
let searchQuery = "";

/**
 * Uruchamia dowolny link skryptu w grze Null's Brawl
 */
export function launchScriptInGame(linkOrUrl) {
  let targetLink = linkOrUrl;
  
  if (linkOrUrl.startsWith("http://") || linkOrUrl.startsWith("https://")) {
    targetLink = `nullsbrawl://createAndJoinRoom?roomname=script:${encodeURIComponent(linkOrUrl)}&friendly=1&side=0`;
  }

  window.location.href = targetLink;

  const fallbackA = document.createElement("a");
  fallbackA.href = targetLink;
  fallbackA.style.display = "none";
  document.body.appendChild(fallbackA);
  fallbackA.click();
  document.body.removeChild(fallbackA);

  showToast("Uruchamianie skryptu w Null's Brawl...");
}

/**
 * Obsługa kliknięcia w pigułkę kategorii (Multi-select)
 */
function handleCategoryClick(catId) {
  if (catId === "all") {
    selectedCategories.clear();
    selectedCategories.add("all");
  } else {
    selectedCategories.delete("all");
    
    if (selectedCategories.has(catId)) {
      selectedCategories.delete(catId);
    } else {
      selectedCategories.add(catId);
    }

    // Jeśli odznaczono wszystkie, wróć do "ALL"
    if (selectedCategories.size === 0) {
      selectedCategories.add("all");
    }
  }

  renderScriptCategories();
  renderScriptsList();
}

export function renderScriptCategories() {
  const container = document.getElementById("scriptCategoryChips");
  if (!container) return;
  container.innerHTML = "";

  SCRIPT_CATEGORIES.forEach(cat => {
    const isSelected = selectedCategories.has(cat.id);
    const pill = document.createElement("button");
    pill.className = `category-pill ${isSelected ? 'active' : ''}`;
    pill.textContent = cat.label;
    pill.onclick = () => handleCategoryClick(cat.id);
    container.appendChild(pill);
  });
}

export function renderScriptsList() {
  const container = document.getElementById("scriptsListContainer");
  if (!container) return;
  container.innerHTML = "";

  const q = searchQuery.toLowerCase().trim();

  let filtered = DEFAULT_SCRIPTS.filter(script => {
    // Sprawdzenie kategorii (jeśli zaznaczono 'all' lub skrypt zawiera przynajmniej jedną z wybranych kategorii)
    const scriptCats = Array.isArray(script.categories) ? script.categories : [script.category];
    const matchesCat = selectedCategories.has("all") || 
      [...selectedCategories].some(cat => scriptCats.includes(cat));

    // Wyszukiwarka tekstowa
    const matchesQuery = !q || 
      script.name.toLowerCase().includes(q) || 
      script.desc.toLowerCase().includes(q) ||
      (script.author && script.author.toLowerCase().includes(q));

    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="loading-state">No scripts found matching the selected filters.</div>`;
    return;
  }

  filtered.forEach(script => {
    const card = document.createElement("div");
    card.className = "script-card";

    const scriptCats = Array.isArray(script.categories) ? script.categories : [script.category];

    // Generowanie wielu kolorowych tagów
    const tagsHtml = scriptCats
      .map(cat => `<span class="script-tag tag-${cat}">${cat.toUpperCase()}</span>`)
      .join("");

    card.innerHTML = `
      <div class="script-card-header">
        <div class="script-meta-tags">
          ${tagsHtml}
        </div>
        <span class="script-author">👤 ${script.author || "Community"}</span>
      </div>
      <h3 class="script-title">${script.name}</h3>
      <p class="script-desc">${script.desc}</p>
      <div class="script-actions">
        <button class="btn-script-launch">⚡ LAUNCH IN GAME</button>
        <button class="tool-btn btn-script-copy" title="Copy link">📋</button>
      </div>
    `;

    // Uruchomienie skryptu w grze
    card.querySelector(".btn-script-launch").onclick = (e) => {
      e.stopPropagation();
      launchScriptInGame(script.link);
    };

    // Kopiowanie linku
    card.querySelector(".btn-script-copy").onclick = async (e) => {
      e.stopPropagation();
      await copyToClipboard(script.link);
      showToast("Script link copied to clipboard!");
    };

    container.appendChild(card);
  });
}

export function initScriptsView() {
  const searchInput = document.getElementById("scriptSearchInput");
  if (searchInput) {
    searchInput.oninput = (e) => {
      searchQuery = e.target.value;
      renderScriptsList();
    };
  }
  renderScriptCategories();
  renderScriptsList();
}