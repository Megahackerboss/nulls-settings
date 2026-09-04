import { DEFAULT_SCRIPTS, SCRIPT_CATEGORIES } from "../config/scripts.js";
import { scriptClient } from "../api/scriptClient.js";
import { copyToClipboard } from "../utils/clipboard.js";
import { showToast } from "./modals.js";

let selectedCategories = new Set(["all"]);
let searchQuery = "";

/**
 * Otwiera link nullsbrawl:// w przeglądarce i WebView
 */
function openNullsLink(link) {
  window.location.href = link;
  const fallbackA = document.createElement("a");
  fallbackA.href = link;
  fallbackA.style.display = "none";
  document.body.appendChild(fallbackA);
  fallbackA.click();
  document.body.removeChild(fallbackA);
}

/**
 * Pobiera aktywny link z backendu dla wskazanego skryptu / UUID
 */
async function resolveScriptLink(scriptOrUuid) {
  if (typeof scriptOrUuid === "string") {
    const res = await scriptClient.getLink(scriptOrUuid);
    return res.link;
  }
  
  if (scriptOrUuid.uuid) {
    const res = await scriptClient.getLink(scriptOrUuid.uuid);
    return res.link;
  }
  
  if (scriptOrUuid.link) {
    return scriptOrUuid.link;
  }

  throw new Error("Brak zdefiniowanego UUID lub linku skryptu.");
}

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
    const scriptCats = Array.isArray(script.categories) ? script.categories : [script.category];
    const matchesCat = selectedCategories.has("all") || 
      [...selectedCategories].some(cat => scriptCats.includes(cat));

    const matchesQuery = !q || 
      script.name.toLowerCase().includes(q) || 
      script.desc.toLowerCase().includes(q) ||
      (script.author && script.author.toLowerCase().includes(q)) ||
      (script.uuid && script.uuid.toLowerCase().includes(q));

    return matchesCat && matchesQuery;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="loading-state">Nie znaleziono skryptów pasujących do filtrów.</div>`;
    return;
  }

  filtered.forEach(script => {
    const card = document.createElement("div");
    card.className = "script-card";

    const scriptCats = Array.isArray(script.categories) ? script.categories : [script.category];
    const tagsHtml = scriptCats
      .map(cat => `<span class="script-tag tag-${cat}">${cat.toUpperCase()}</span>`)
      .join("");

    card.innerHTML = `
      <div class="script-card-header">
        <div class="script-meta-tags">${tagsHtml}</div>
        <span class="script-author">👤 ${script.author || "Community"}</span>
      </div>
      <h3 class="script-title">${script.name}</h3>
      <p class="script-desc">${script.desc}</p>
      ${script.uuid ? `<div class="script-uuid-tag">UUID: ${script.uuid.substring(0, 13)}...</div>` : ''}
      <div class="script-actions">
        <button class="btn-script-launch">⚡ LAUNCH IN GAME</button>
        <button class="tool-btn btn-script-copy" title="Kopiuj link">📋</button>
      </div>
    `;

    const launchBtn = card.querySelector(".btn-script-launch");
    const copyBtn = card.querySelector(".btn-script-copy");

    // Kliknięcie LAUNCH IN GAME
    launchBtn.onclick = async (e) => {
      e.stopPropagation();
      const originalText = launchBtn.textContent;
      launchBtn.disabled = true;
      launchBtn.textContent = "⏳ GENEROWANIE...";

      try {
        const link = await resolveScriptLink(script);
        openNullsLink(link);
        showToast("Uruchamianie skryptu w grze...");
      } catch (err) {
        alert(`Błąd generowania linku: ${err.message}`);
      } finally {
        launchBtn.disabled = false;
        launchBtn.textContent = originalText;
      }
    };

    // Kliknięcie Kopiuj Link
    copyBtn.onclick = async (e) => {
      e.stopPropagation();
      copyBtn.textContent = "⏳";
      try {
        const link = await resolveScriptLink(script);
        await copyToClipboard(link);
        showToast("Aktywny link skryptu skopiowany!");
      } catch (err) {
        alert(`Błąd: ${err.message}`);
      } finally {
        copyBtn.textContent = "📋";
      }
    };

    container.appendChild(card);
  });
}

/**
 * Inicjalizacja widoku i formularza ręcznego UUID
 */
export function initScriptsView() {
  const searchInput = document.getElementById("scriptSearchInput");
  if (searchInput) {
    searchInput.oninput = (e) => {
      searchQuery = e.target.value;
      renderScriptsList();
    };
  }

  // Obsługa pola ręcznego wpisywania UUID
  const manualUuidInput = document.getElementById("manualScriptUuidInput");
  const manualLaunchBtn = document.getElementById("manualScriptLaunchBtn");
  const manualCopyBtn = document.getElementById("manualScriptCopyBtn");

  if (manualLaunchBtn) {
    manualLaunchBtn.onclick = async () => {
      const uuid = (manualUuidInput?.value || "").trim();
      if (!uuid) {
        alert("Wpisz UUID skryptu!");
        return;
      }

      manualLaunchBtn.disabled = true;
      manualLaunchBtn.textContent = "⏳ Generowanie...";

      try {
        const link = await resolveScriptLink(uuid);
        openNullsLink(link);
        showToast("Uruchamianie skryptu z UUID...");
      } catch (err) {
        alert(`Błąd: ${err.message}`);
      } finally {
        manualLaunchBtn.disabled = false;
        manualLaunchBtn.textContent = "🚀 Uruchom w grze";
      }
    };
  }

  if (manualCopyBtn) {
    manualCopyBtn.onclick = async () => {
      const uuid = (manualUuidInput?.value || "").trim();
      if (!uuid) {
        alert("Wpisz UUID skryptu!");
        return;
      }

      manualCopyBtn.disabled = true;
      manualCopyBtn.textContent = "⏳ Kopiowanie...";

      try {
        const link = await resolveScriptLink(uuid);
        await copyToClipboard(link);
        showToast("Skopiowano wygenerowany link do gry!");
      } catch (err) {
        alert(`Błąd: ${err.message}`);
      } finally {
        manualCopyBtn.disabled = false;
        manualCopyBtn.textContent = "📋 Kopiuj link";
      }
    };
  }

  renderScriptCategories();
  renderScriptsList();
}