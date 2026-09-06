import { DEFAULT_SCRIPTS, SCRIPT_CATEGORIES } from "../config/scripts.js";
import { scriptClient } from "../api/scriptClient.js";
import { state } from "../state.js";
import { t } from "../config/i18n.js";
import { copyToClipboard } from "../utils/clipboard.js";
import { showToast, openModal } from "./modals.js";

let selectedCategories = new Set(["all"]);
let searchQuery = "";

function openNullsLink(link) {
  window.location.href = link;
  const fallbackA = document.createElement("a");
  fallbackA.href = link;
  fallbackA.style.display = "none";
  document.body.appendChild(fallbackA);
  fallbackA.click();
  document.body.removeChild(fallbackA);
}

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

  throw new Error("Missing script UUID or link.");
}

function openScriptInIframe(script) {
  const uuid = script.uuid || (script.link ? script.link.split("script:")[1] : "");
  if (!uuid) {
    alert("This script has no valid UUID!");
    return;
  }

  const iframeUrl = `https://scripting.donutquine.dev/scripts/${uuid}`;
  const iframe = document.getElementById("scriptIframeElement");
  const title = document.getElementById("scriptIframeTitle");
  const extLink = document.getElementById("scriptIframeExternalLink");

  if (title) title.textContent = script.name;
  if (extLink) extLink.href = iframeUrl;
  if (iframe) iframe.src = iframeUrl;

  openModal("scriptIframeModal");
}

function toggleScriptFavorite(scriptId) {
  if (state.scriptFavorites.includes(scriptId)) {
    state.scriptFavorites = state.scriptFavorites.filter(id => id !== scriptId);
  } else {
    state.scriptFavorites.push(scriptId);
  }
  state.saveScriptFavorites();
  renderScriptsList();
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

  filtered.sort((a, b) => {
    const aFav = state.scriptFavorites.includes(a.id) ? 1 : 0;
    const bFav = state.scriptFavorites.includes(b.id) ? 1 : 0;
    return bFav - aFav;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="loading-state">${t("noScriptsFound", state.currentLang)}</div>`;
    return;
  }

  filtered.forEach(script => {
    const card = document.createElement("div");
    card.className = "script-card";

    const isFav = state.scriptFavorites.includes(script.id);
    const scriptCats = Array.isArray(script.categories) ? script.categories : [script.category];
    const tagsHtml = scriptCats
      .map(cat => `<span class="script-tag tag-${cat}">${cat.toUpperCase()}</span>`)
      .join("");

    const actionText = state.appSettings.useScriptIframe 
      ? t("openWebPage", state.currentLang) 
      : t("launchInGame", state.currentLang);

    card.innerHTML = `
      <div class="script-card-header">
        <div class="script-meta-left">
          <button class="fav-btn script-fav-btn ${isFav ? 'active' : ''}" title="Favorite">★</button>
          <div class="script-meta-tags">${tagsHtml}</div>
        </div>
        <span class="script-author">👤 ${script.author || "Community"}</span>
      </div>
      <h3 class="script-title">${script.name}</h3>
      <p class="script-desc">${script.desc}</p>
      ${script.uuid ? `<div class="script-uuid-tag">UUID: ${script.uuid.substring(0, 8)}...</div>` : ''}
      <div class="script-actions">
        <button class="btn-script-launch">⚡ ${actionText}</button>
        <button class="tool-btn btn-script-copy" title="${t("copyLinkTitle", state.currentLang)}">📋</button>
      </div>
    `;

    card.querySelector(".script-fav-btn").onclick = (e) => {
      e.stopPropagation();
      toggleScriptFavorite(script.id);
    };

    const launchBtn = card.querySelector(".btn-script-launch");
    const copyBtn = card.querySelector(".btn-script-copy");

    launchBtn.onclick = async (e) => {
      e.stopPropagation();

      if (state.appSettings.useScriptIframe) {
        openScriptInIframe(script);
        return;
      }

      const originalText = launchBtn.textContent;
      launchBtn.disabled = true;
      launchBtn.textContent = `⏳ ${t("generatingLink", state.currentLang)}`;

      try {
        const link = await resolveScriptLink(script);
        openNullsLink(link);
        showToast(t("scriptLaunching", state.currentLang));
      } catch (err) {
        alert(`Error: ${err.message}`);
      } finally {
        launchBtn.disabled = false;
        launchBtn.textContent = originalText;
      }
    };

    copyBtn.onclick = async (e) => {
      e.stopPropagation();
      copyBtn.textContent = "⏳";
      try {
        const link = await resolveScriptLink(script);
        await copyToClipboard(link);
        showToast(t("scriptLinkCopied", state.currentLang));
      } catch (err) {
        alert(`Error: ${err.message}`);
      } finally {
        copyBtn.textContent = "📋";
      }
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