import { CONFIG_SCHEMA } from "./config/schema.js";

class AppState {
  constructor() {
    this.currentLang = localStorage.getItem("nb_lang") || "pl";
    this.currentTheme = localStorage.getItem("nb_theme") || "dark";
    this.appSettings = JSON.parse(localStorage.getItem("nb_settings")) || {
      showSliders: false,
      sortFavorites: true,
      showFavStars: true
    };
    this.favorites = JSON.parse(localStorage.getItem("nb_favs")) || ["hitPointsLevel"];
    this.customProfiles = JSON.parse(localStorage.getItem("nb_custom_profiles")) || [];
    this.currentProfileName = "Domyślny";
    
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

  saveSettings() {
    localStorage.setItem("nb_settings", JSON.stringify(this.appSettings));
  }

  saveCustomProfiles() {
    localStorage.setItem("nb_custom_profiles", JSON.stringify(this.customProfiles));
  }
}

export const state = new AppState();