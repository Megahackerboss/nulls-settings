import { CONFIG_SCHEMA } from "./config/schema.js";

class AppState {
  constructor() {
    this.currentLang = localStorage.getItem("nb_lang") || "en";
    this.currentTheme = localStorage.getItem("nb_theme") || "dark";
    this.appSettings = JSON.parse(localStorage.getItem("nb_settings")) || {
      showSliders: false,
      sortFavorites: true,
      showFavStars: true,
      useScriptIframe: false,
      showDevTab: false,     // <-- Zakładka Developer / Beta
      showMapsTab: false     // <-- Zakładka Map List (.json)
    };
    this.favorites = JSON.parse(localStorage.getItem("nb_favs")) || ["hitPointsLevel"];
    this.scriptFavorites = JSON.parse(localStorage.getItem("nb_script_favs")) || [];
    this.mapFavorites = JSON.parse(localStorage.getItem("nb_map_favs")) || [];
    this.customProfiles = JSON.parse(localStorage.getItem("nb_custom_profiles")) || [];
    this.currentProfileName = "Default";
    
    this.currentValues = {};
    this.bannedBrawlers = [];
    this.realmLocation = null;
    
    this.brawlersApiData = [];
    this.selectedRarityFilter = "ALL";

    this.resetToDefaults();
  }

  resetToDefaults() {
    CONFIG_SCHEMA.forEach(opt => {
      this.currentValues[opt.id] = opt.def;
    });
    this.bannedBrawlers = [];
    this.realmLocation = null;
  }

  saveFavorites() {
    localStorage.setItem("nb_favs", JSON.stringify(this.favorites));
  }

  saveScriptFavorites() {
    localStorage.setItem("nb_script_favs", JSON.stringify(this.scriptFavorites));
  }

  saveMapFavorites() {
    localStorage.setItem("nb_map_favs", JSON.stringify(this.mapFavorites));
  }

  saveSettings() {
    localStorage.setItem("nb_settings", JSON.stringify(this.appSettings));
  }

  saveCustomProfiles() {
    localStorage.setItem("nb_custom_profiles", JSON.stringify(this.customProfiles));
  }
}

export const state = new AppState();