import { state } from "./state.js";
import { SUPPORTED_LANGUAGES, t } from "./config/i18n.js";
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
import { initScriptsView, renderScriptsList } from "./ui/scriptsView.js";
import { initMapsView, renderMapsList } from "./ui/mapsView.js";
import { initDevView, refreshBridgeStatus } from "./ui/devView.js";

function switchTab(tabName) {
  const views = {
    config: document.getElementById("configuratorView"),
    scripts: document.getElementById("scriptsView"),
    maps: document.getElementById("mapsView"),
    dev: document.getElementById("devView")
  };
  const buttons = {
    config: document.getElementById("tabBtnConfig"),
    scripts: document.getElementById("tabBtnScripts"),
    maps: document.getElementById("tabBtnMaps"),
    dev: document.getElementById("tabBtnDev")
  };

  Object.keys(views).forEach(k => {
    if (views[k]) views[k].classList.toggle("active", k === tabName);
    if (buttons[k]) buttons[k].classList.toggle("active", k === tabName);
  });

  const bottomBar = document.getElementById("bottomActionRoomBar");
  if (bottomBar) {
    bottomBar.style.display = tabName === "config" ? "flex" : "none";
  }

  if (tabName === "dev") {
    refreshBridgeStatus();
  }
}

function setTheme(tTheme) {
  state.currentTheme = tTheme;
  document.documentElement.setAttribute("data-theme", tTheme);
  localStorage.setItem("nb_theme", tTheme);
  const btn = document.getElementById("themeToggleBtn");
  if (btn) btn.textContent = tTheme === "dark" ? "🌙" : "☀️";
}

function renderLanguageList() {
  const container = document.getElementById("languageSelectionList");
  if (!container) return;
  container.innerHTML = "";

  SUPPORTED_LANGUAGES.forEach(lang => {
    const isSelected = state.currentLang === lang.code;
    const btn = document.createElement("button");
    btn.className = `language-item-btn ${isSelected ? 'active' : ''}`;
    btn.innerHTML = `
      <div class="lang-item-left">
        <span class="lang-flag">${lang.flag}</span>
        <span class="lang-name">${lang.label}</span>
      </div>
      <span class="lang-code">${lang.code.toUpperCase()}</span>
    `;
    btn.onclick = () => {
      setLanguage(lang.code);
      closeModal("languageModal");
    };
    container.appendChild(btn);
  });
}

function setLanguage(lang) {
  state.currentLang = lang;
  localStorage.setItem("nb_lang", lang);
  document.documentElement.setAttribute("lang", lang);

  const langObj = SUPPORTED_LANGUAGES.find(l => l.code === lang) || SUPPORTED_LANGUAGES[0];
  const flagEl = document.getElementById("currentLangFlag");
  const codeEl = document.getElementById("currentLangCode");
  if (flagEl) flagEl.textContent = langObj.flag;
  if (codeEl) codeEl.textContent = langObj.code.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key, lang);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    el.setAttribute("placeholder", t(key, lang));
  });

  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.getAttribute("data-i18n-title");
    el.setAttribute("title", t(key, lang));
  });

  renderSections();
  renderProfilesList();
  renderRarityChips();
  renderBrawlersModal();
  renderScriptsList();
  renderMapsList();
  renderLanguageList();
}

function applySettingsState() {
  document.body.classList.toggle("show-sliders", !!state.appSettings.showSliders);
  document.body.classList.toggle("hide-fav-stars", !state.appSettings.showFavStars);
  
  const slidersCheck = document.getElementById("toggleSlidersCheck");
  const favsCheck = document.getElementById("sortFavsCheck");
  const starsCheck = document.getElementById("showFavStarsCheck");
  const iframeCheck = document.getElementById("toggleUseIframeCheck");
  const mapsCheck = document.getElementById("toggleShowMapsCheck");
  const devCheck = document.getElementById("toggleShowDevCheck");

  if (slidersCheck) slidersCheck.checked = !!state.appSettings.showSliders;
  if (favsCheck) favsCheck.checked = !!state.appSettings.sortFavorites;
  if (starsCheck) starsCheck.checked = !!state.appSettings.showFavStars;
  if (iframeCheck) iframeCheck.checked = !!state.appSettings.useScriptIframe;
  if (mapsCheck) mapsCheck.checked = !!state.appSettings.showMapsTab;
  if (devCheck) devCheck.checked = !!state.appSettings.showDevTab;

  // Widoczność przycisków zakładek
  const tabBtnMaps = document.getElementById("tabBtnMaps");
  const tabBtnDev = document.getElementById("tabBtnDev");
  if (tabBtnMaps) tabBtnMaps.style.display = state.appSettings.showMapsTab ? "flex" : "none";
  if (tabBtnDev) tabBtnDev.style.display = state.appSettings.showDevTab ? "flex" : "none";
}

function renderProfilesList() {
  const customList = document.getElementById("customProfilesList");
  if (customList) {
    customList.innerHTML = "";
    if (state.customProfiles.length === 0) {
      customList.innerHTML = `<div style="font-size: 0.85rem; color: var(--text-muted); padding: 4px;">${t("noSavedProfiles", state.currentLang)}</div>`;
    } else {
      state.customProfiles.forEach((prof, idx) => {
        const row = document.createElement("div");
        row.style.cssText = "display: flex; justify-content: space-between; align-items: center; background: var(--input-bg); padding: 8px 12px; border-radius: 10px;";
        row.innerHTML = `
          <span style="font-weight: 700; font-size: 0.9rem;">${prof.name}</span>
          <div style="display: flex; gap: 4px;">
            <button class="tool-btn" style="padding: 4px 8px;" data-load-custom="${idx}">${t("loadBtn", state.currentLang)}</button>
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
        <button class="tool-btn" style="padding: 4px 8px;" data-load-default="${idx}">${t("loadBtn", state.currentLang)}</button>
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
  showToast(`${t("profileSaved", state.currentLang)} ${name}`);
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
  showToast(`${isDefault ? t("presetLoaded", state.currentLang) : t("profileLoaded", state.currentLang)} ${p.name}`);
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
  showToast(t("copiedBase64", state.currentLang));
}

function importProfileBase64() {
  const b64 = prompt(t("enterBase64Prompt", state.currentLang));
  if (!b64) return;
  try {
    const json = decodeURIComponent(escape(atob(b64.trim())));
    const parsed = JSON.parse(json);
    if (parsed && parsed.values) {
      state.resetToDefaults();
      state.currentValues = { ...state.currentValues, ...parsed.values };
      state.bannedBrawlers = parsed.banned || [];
      state.realmLocation = parsed.realm || null;
      state.currentProfileName = parsed.name || "Imported";
      
      const currentProfileEl = document.getElementById("currentProfileName");
      if (currentProfileEl) currentProfileEl.textContent = state.currentProfileName;
      
      renderSections();
      closeModal("profilesModal");
      showToast(t("base64ImportSuccess", state.currentLang));
    }
  } catch (e) {
    alert(t("invalidBase64Alert", state.currentLang));
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  setTheme(state.currentTheme);
  setLanguage(state.currentLang);
  applySettingsState();
  initScriptsView();
  initMapsView();
  initDevView();

  // Tab buttons
  document.querySelectorAll(".tab-btn[data-tab]").forEach(btn => {
    btn.onclick = () => switchTab(btn.getAttribute("data-tab"));
  });

  document.getElementById("langModalOpenBtn")?.addEventListener("click", () => {
    renderLanguageList();
    openModal("languageModal");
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
    if (confirm(t("resetConfirm", state.currentLang))) {
      state.resetToDefaults();
      state.currentProfileName = t("defaultProfileName", state.currentLang);
      const currentProfileEl = document.getElementById("currentProfileName");
      if (currentProfileEl) currentProfileEl.textContent = state.currentProfileName;
      renderSections();
      showToast(t("resetDone", state.currentLang));
    }
  });

  // Numpad
  document.querySelectorAll(".num-btn[data-key]").forEach(btn => {
    btn.onclick = () => handleNumpadInput(btn.getAttribute("data-key"));
  });
  document.getElementById("numpadBackspaceBtn")?.addEventListener("click", handleNumpadBackspace);
  document.getElementById("numpadToggleSignBtn")?.addEventListener("click", handleNumpadToggleSign);
  document.getElementById("numpadMinBtn")?.addEventListener("click", () => handleNumpadPreset("min"));
  document.getElementById("numpadDefBtn")?.addEventListener("click", () => handleNumpadPreset("def"));
  document.getElementById("numpadMaxBtn")?.addEventListener("click", () => handleNumpadPreset("max"));
  document.getElementById("numpadSubmitBtn")?.addEventListener("click", handleNumpadSubmit);

  // Pobranie danych Brawlerów
  state.brawlersApiData = await fetchBrawlersList();
  renderRarityChips();
  renderBrawlersModal();

  // Filtry postaci
  document.getElementById("brawlerSearchInput")?.addEventListener("input", renderBrawlersModal);
  document.getElementById("brawlerSortSelect")?.addEventListener("change", renderBrawlersModal);
  document.getElementById("btnInvertBans")?.addEventListener("click", invertBannedBrawlers);
  document.getElementById("btnBanAll")?.addEventListener("click", banVisibleBrawlers);
  document.getElementById("btnUnbanAll")?.addEventListener("click", unbanVisibleBrawlers);

  // Profile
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

  // Ustawienia
  const handleSettingChange = (key, val) => {
    state.appSettings[key] = val;
    state.saveSettings();
    applySettingsState();
    renderSections();
    if (key === "useScriptIframe") renderScriptsList();
  };
  document.getElementById("toggleSlidersCheck")?.addEventListener("change", (e) => handleSettingChange("showSliders", e.target.checked));
  document.getElementById("sortFavsCheck")?.addEventListener("change", (e) => handleSettingChange("sortFavorites", e.target.checked));
  document.getElementById("showFavStarsCheck")?.addEventListener("change", (e) => handleSettingChange("showFavStars", e.target.checked));
  document.getElementById("toggleUseIframeCheck")?.addEventListener("change", (e) => handleSettingChange("useScriptIframe", e.target.checked));
  document.getElementById("toggleShowMapsCheck")?.addEventListener("change", (e) => handleSettingChange("showMapsTab", e.target.checked));
  document.getElementById("toggleShowDevCheck")?.addEventListener("change", (e) => handleSettingChange("showDevTab", e.target.checked));

  // Modale
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close")));
  });

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Uruchomienie bitwy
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