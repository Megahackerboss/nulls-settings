import { state } from "./state.js";
import { I18N } from "./config/i18n.js";
import { DEFAULT_PRESETS } from "./config/presets.js";
import { fetchBrawlersList } from "./api/brawlApi.js";
import { createBattleSettingsLink } from "./utils/encoder.js";
import { copyToClipboard } from "./utils/clipboard.js";
import { openModal, closeModal, showToast } from "./ui/modals.js";
import { 
  renderSections, 
  handleNumpadInput, 
  handleNumpadBackspace, 
  handleNumpadToggleSign, 
  handleNumpadPreset, 
  handleNumpadSubmit 
} from "./ui/sectionsView.js";
import { 
  renderBrawlersModal, 
  renderRarityChips, 
  invertBannedBrawlers, 
  banVisibleBrawlers, 
  unbanVisibleBrawlers 
} from "./ui/brawlersView.js";
import { initScriptsView } from "./ui/scriptsView.js";

// Obsługa zakładek (Tabs)
function switchTab(tabName) {
  const configView = document.getElementById("configuratorView");
  const scriptsView = document.getElementById("scriptsView");
  const tabBtnConfig = document.getElementById("tabBtnConfig");
  const tabBtnScripts = document.getElementById("tabBtnScripts");
  const bottomBar = document.getElementById("bottomActionRoomBar");

  if (tabName === "config") {
    configView.classList.add("active");
    scriptsView.classList.remove("active");
    tabBtnConfig.classList.add("active");
    tabBtnScripts.classList.remove("active");
    if (bottomBar) bottomBar.style.display = "flex";
  } else {
    configView.classList.remove("active");
    scriptsView.classList.add("active");
    tabBtnConfig.classList.remove("active");
    tabBtnScripts.classList.add("active");
    if (bottomBar) bottomBar.style.display = "none"; // Schowaj dolny pasek konfiguratora w skryptach
  }
}

// Motyw i Język
function setTheme(t) {
  state.currentTheme = t;
  document.documentElement.setAttribute("data-theme", t);
  localStorage.setItem("nb_theme", t);
  const btn = document.getElementById("themeToggleBtn");
  if (btn) btn.textContent = t === "dark" ? "🌙" : "☀️";
}

function setLanguage(lang) {
  state.currentLang = lang;
  localStorage.setItem("nb_lang", lang);
  const langEl = document.getElementById("currentLang");
  if (langEl) langEl.textContent = lang.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang] && I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  renderSections();
}

function applySettingsState() {
  document.body.classList.toggle("show-sliders", !!state.appSettings.showSliders);
  document.body.classList.toggle("hide-fav-stars", !state.appSettings.showFavStars);
  
  const slidersCheck = document.getElementById("toggleSlidersCheck");
  const favsCheck = document.getElementById("sortFavsCheck");
  const starsCheck = document.getElementById("showFavStarsCheck");

  if (slidersCheck) slidersCheck.checked = !!state.appSettings.showSliders;
  if (favsCheck) favsCheck.checked = !!state.appSettings.sortFavorites;
  if (starsCheck) starsCheck.checked = !!state.appSettings.showFavStars;
}

// Profile
function renderProfilesList() {
  const customList = document.getElementById("customProfilesList");
  if (customList) {
    customList.innerHTML = "";
    if (state.customProfiles.length === 0) {
      customList.innerHTML = `<div style="font-size: 0.85rem; color: var(--text-muted); padding: 4px;">Brak zapisanych własnych profili.</div>`;
    } else {
      state.customProfiles.forEach((prof, idx) => {
        const row = document.createElement("div");
        row.style.cssText = "display: flex; justify-content: space-between; align-items: center; background: var(--input-bg); padding: 8px 12px; border-radius: 10px;";
        row.innerHTML = `
          <span style="font-weight: 700; font-size: 0.9rem;">${prof.name}</span>
          <div style="display: flex; gap: 4px;">
            <button class="tool-btn" style="padding: 4px 8px;" data-load-custom="${idx}">Wczytaj</button>
            <button class="tool-btn" style="padding: 4px 8px; color: var(--danger);" data-del-custom="${idx}">🗑</button>
          </div>
        `;
        customList.appendChild(row);
      });
    }
  }

  const defaultList = document.getElementById("defaultPresetsList");
  if (defaultList) {
    defaultList.innerHTML = "";
    DEFAULT_PRESETS.forEach((preset, idx) => {
      const row = document.createElement("div");
      row.style.cssText = "display: flex; justify-content: space-between; align-items: center; background: var(--input-bg); padding: 8px 12px; border-radius: 10px;";
      row.innerHTML = `
        <div>
          <div style="font-weight: 700; font-size: 0.9rem;">${preset.name}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">${preset.desc}</div>
        </div>
        <button class="tool-btn" style="padding: 4px 8px;" data-load-default="${idx}">Wczytaj</button>
      `;
      defaultList.appendChild(row);
    });
  }
}

function saveCurrentAsNewProfile() {
  const nameInput = document.getElementById("newProfileName");
  const name = (nameInput?.value || "").trim();
  if (!name) return;

  state.customProfiles.push({
    name,
    values: { ...state.currentValues },
    banned: [...state.bannedBrawlers],
    realm: state.realmLocation
  });
  state.saveCustomProfiles();
  if (nameInput) nameInput.value = "";
  state.currentProfileName = name;
  const currentProfileEl = document.getElementById("currentProfileName");
  if (currentProfileEl) currentProfileEl.textContent = name;
  renderProfilesList();
  showToast(`Zapisano profil: ${name}`);
}

function loadProfile(index, isDefault = false) {
  const p = isDefault ? DEFAULT_PRESETS[index] : state.customProfiles[index];
  if (!p) return;
  state.resetToDefaults();
  state.currentValues = { ...state.currentValues, ...p.values };
  state.bannedBrawlers = [...(p.banned || [])];
  state.realmLocation = p.realm || null;
  state.currentProfileName = p.name;
  
  const currentProfileEl = document.getElementById("currentProfileName");
  if (currentProfileEl) currentProfileEl.textContent = p.name;
  
  renderSections();
  closeModal("profilesModal");
  showToast(`Załadowano preset: ${p.name}`);
}

function deleteProfile(index) {
  state.customProfiles.splice(index, 1);
  state.saveCustomProfiles();
  renderProfilesList();
}

async function exportProfileBase64() {
  const data = {
    name: state.currentProfileName,
    values: state.currentValues,
    banned: state.bannedBrawlers,
    realm: state.realmLocation
  };
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(data))));
  await copyToClipboard(b64);
  showToast(I18N[state.currentLang].copiedBase64);
}

function importProfileBase64() {
  const b64 = prompt("Wklej kod Base64 profilu:");
  if (!b64) return;
  try {
    const json = decodeURIComponent(escape(atob(b64.trim())));
    const parsed = JSON.parse(json);
    if (parsed && parsed.values) {
      state.resetToDefaults();
      state.currentValues = { ...state.currentValues, ...parsed.values };
      state.bannedBrawlers = parsed.banned || [];
      state.realmLocation = parsed.realm || null;
      state.currentProfileName = parsed.name || "Zaimportowany";
      
      const currentProfileEl = document.getElementById("currentProfileName");
      if (currentProfileEl) currentProfileEl.textContent = state.currentProfileName;
      
      renderSections();
      closeModal("profilesModal");
      showToast("Profil zaimportowany pomyślnie!");
    }
  } catch (e) {
    alert("Nieprawidłowy format kodu Base64!");
  }
}

// Inicjalizacja Aplikacji
document.addEventListener("DOMContentLoaded", async () => {
  setTheme(state.currentTheme);
  setLanguage(state.currentLang);
  applySettingsState();
  renderSections();
  initScriptsView();

  // Przełączanie zakładek
  document.getElementById("tabBtnConfig")?.addEventListener("click", () => switchTab("config"));
  document.getElementById("tabBtnScripts")?.addEventListener("click", () => switchTab("scripts"));

  // Pobranie danych Brawlerów
  state.brawlersApiData = await fetchBrawlersList();
  renderRarityChips();
  renderBrawlersModal();

  // Pasek nawigacji
  document.getElementById("langToggleBtn")?.addEventListener("click", () => {
    setLanguage(state.currentLang === "pl" ? "en" : "pl");
  });
  document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    setTheme(state.currentTheme === "dark" ? "light" : "dark");
  });
  document.getElementById("openSettingsModalBtn")?.addEventListener("click", () => openModal("appSettingsModal"));
  document.getElementById("openProfilesModalBtn")?.addEventListener("click", () => {
    renderProfilesList();
    openModal("profilesModal");
  });
  document.getElementById("bannedModalOpenBtn")?.addEventListener("click", () => openModal("brawlersModal"));
  
  document.getElementById("resetCurrentBtn")?.addEventListener("click", () => {
    if (confirm("Czy na pewno chcesz zresetować parametry do domyślnych?")) {
      state.resetToDefaults();
      state.currentProfileName = "Domyślny";
      const currentProfileEl = document.getElementById("currentProfileName");
      if (currentProfileEl) currentProfileEl.textContent = state.currentProfileName;
      renderSections();
      showToast("Zresetowano ustawienia.");
    }
  });

  // Klawiatura numeryczna
  document.querySelectorAll(".num-btn[data-key]").forEach(btn => {
    btn.onclick = () => handleNumpadInput(btn.getAttribute("data-key"));
  });
  document.getElementById("numpadBackspaceBtn")?.addEventListener("click", handleNumpadBackspace);
  document.getElementById("numpadToggleSignBtn")?.addEventListener("click", handleNumpadToggleSign);
  document.getElementById("numpadMinBtn")?.addEventListener("click", () => handleNumpadPreset("min"));
  document.getElementById("numpadDefBtn")?.addEventListener("click", () => handleNumpadPreset("def"));
  document.getElementById("numpadMaxBtn")?.addEventListener("click", () => handleNumpadPreset("max"));
  document.getElementById("numpadSubmitBtn")?.addEventListener("click", handleNumpadSubmit);

  // Filtry postaci
  document.getElementById("brawlerSearchInput")?.addEventListener("input", renderBrawlersModal);
  document.getElementById("brawlerSortSelect")?.addEventListener("change", renderBrawlersModal);
  document.getElementById("btnInvertBans")?.addEventListener("click", invertBannedBrawlers);
  document.getElementById("btnBanAll")?.addEventListener("click", banVisibleBrawlers);
  document.getElementById("btnUnbanAll")?.addEventListener("click", unbanVisibleBrawlers);

  // Profile i Eksport
  document.getElementById("saveNewProfileBtn")?.addEventListener("click", saveCurrentAsNewProfile);
  document.getElementById("exportBase64Btn")?.addEventListener("click", exportProfileBase64);
  document.getElementById("importBase64Btn")?.addEventListener("click", importProfileBase64);

  document.getElementById("customProfilesList")?.addEventListener("click", (e) => {
    const target = e.target;
    const loadId = target.getAttribute("data-load-custom");
    const delId = target.getAttribute("data-del-custom");
    if (loadId !== null) loadProfile(parseInt(loadId, 10), false);
    if (delId !== null) deleteProfile(parseInt(delId, 10));
  });

  document.getElementById("defaultPresetsList")?.addEventListener("click", (e) => {
    const target = e.target;
    const loadId = target.getAttribute("data-load-default");
    if (loadId !== null) loadProfile(parseInt(loadId, 10), true);
  });

  // Ustawienia widoku
  const handleSettingChange = (key, val) => {
    state.appSettings[key] = val;
    state.saveSettings();
    applySettingsState();
    renderSections();
  };
  document.getElementById("toggleSlidersCheck")?.addEventListener("change", (e) => handleSettingChange("showSliders", e.target.checked));
  document.getElementById("sortFavsCheck")?.addEventListener("change", (e) => handleSettingChange("sortFavorites", e.target.checked));
  document.getElementById("showFavStarsCheck")?.addEventListener("change", (e) => handleSettingChange("showFavStars", e.target.checked));

  // Zamknięcie modali
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close")));
  });

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  });

  // Przycisk uruchomienia w grze
  document.getElementById("applyGameBtn")?.addEventListener("click", () => {
    const link = createBattleSettingsLink(state.currentValues, state.bannedBrawlers, state.realmLocation);
    window.location.href = link;

    const fallbackA = document.createElement("a");
    fallbackA.href = link;
    fallbackA.style.display = "none";
    document.body.appendChild(fallbackA);
    fallbackA.click();
    document.body.removeChild(fallbackA);
  });
});