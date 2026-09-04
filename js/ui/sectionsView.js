import { CONFIG_SCHEMA } from "../config/schema.js";
import { I18N } from "../config/i18n.js";
import { state } from "../state.js";
import { openModal, closeModal } from "./modals.js";

let numpadTargetItem = null;
let numpadCurrentString = "0";

export function renderSections() {
  const container = document.getElementById("sectionsContainer");
  if (!container) return;
  container.innerHTML = "";

  const sections = [...new Set(CONFIG_SCHEMA.map(s => s.sec))];
  let schemaToRender = [...CONFIG_SCHEMA];

  if (state.appSettings.sortFavorites) {
    schemaToRender.sort((a, b) => {
      const aFav = state.favorites.includes(a.id) ? 1 : 0;
      const bFav = state.favorites.includes(b.id) ? 1 : 0;
      return bFav - aFav;
    });
  }

  sections.forEach(secKey => {
    const secItems = schemaToRender.filter(item => item.sec === secKey);
    if (secItems.length === 0) return;

    const secTitle = document.createElement("h2");
    secTitle.className = "section-title";
    secTitle.textContent = I18N[state.currentLang][secKey] || secKey;
    container.appendChild(secTitle);

    const grid = document.createElement("div");
    grid.className = "settings-grid";

    secItems.forEach(item => {
      const row = document.createElement("div");
      row.className = "param-row";
      row.id = `row_${item.id}`;

      const isFav = state.favorites.includes(item.id);
      const isMod = state.currentValues[item.id] !== item.def;

      // Left side
      const left = document.createElement("div");
      left.className = "param-left";

      const favBtn = document.createElement("button");
      favBtn.className = `fav-btn ${isFav ? 'active' : ''}`;
      favBtn.innerHTML = "★";
      favBtn.title = "Ulubione";
      favBtn.onclick = () => toggleFavorite(item.id);

      const label = document.createElement("span");
      label.className = "param-label";
      label.textContent = item.label;

      const help = document.createElement("span");
      help.className = "param-help";
      help.textContent = "[?]";
      help.onclick = () => showInfoModal(item);

      left.appendChild(favBtn);
      left.appendChild(label);
      left.appendChild(help);
      row.appendChild(left);

      // Controls
      const controls = document.createElement("div");
      controls.className = "param-controls";

      if (item.type === "number") {
        const sliderWrap = document.createElement("div");
        sliderWrap.className = "slider-wrap";
        
        const slider = document.createElement("input");
        slider.type = "range";
        slider.min = item.min;
        slider.max = item.max;
        slider.step = item.step;
        slider.value = state.currentValues[item.id];
        
        slider.addEventListener("input", (e) => {
          updateVal(item.id, parseInt(e.target.value, 10));
        });
        
        sliderWrap.appendChild(slider);
        controls.appendChild(sliderWrap);

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.innerHTML = "✎";
        editBtn.title = "Wpisz z klawiatury";
        editBtn.onclick = () => openNumpad(item);

        const minusBtn = document.createElement("button");
        minusBtn.className = "stepper-btn";
        minusBtn.innerHTML = "−";
        minusBtn.onclick = () => stepValue(item.id, -item.step);

        const valDisplay = document.createElement("div");
        valDisplay.className = `val-display ${isMod ? 'modified' : ''}`;
        valDisplay.id = `val_${item.id}`;
        valDisplay.textContent = formatDisplayVal(item, state.currentValues[item.id]);

        const plusBtn = document.createElement("button");
        plusBtn.className = "stepper-btn";
        plusBtn.innerHTML = "+";
        plusBtn.onclick = () => stepValue(item.id, item.step);

        controls.appendChild(editBtn);
        controls.appendChild(minusBtn);
        controls.appendChild(valDisplay);
        controls.appendChild(plusBtn);
      } else if (item.type === "bool") {
        const switchGroup = document.createElement("div");
        switchGroup.className = "switch-group";

        const noBtn = document.createElement("button");
        noBtn.className = `switch-opt no ${!state.currentValues[item.id] ? 'active' : ''}`;
        noBtn.textContent = "No";
        noBtn.onclick = () => updateVal(item.id, false);

        const yesBtn = document.createElement("button");
        yesBtn.className = `switch-opt yes ${state.currentValues[item.id] ? 'active' : ''}`;
        yesBtn.textContent = "Yes";
        yesBtn.onclick = () => updateVal(item.id, true);

        switchGroup.appendChild(noBtn);
        switchGroup.appendChild(yesBtn);
        controls.appendChild(switchGroup);
      } else if (item.type === "select") {
        const valDisplay = document.createElement("div");
        valDisplay.className = `val-display ${state.realmLocation ? 'modified' : ''}`;
        valDisplay.id = `val_${item.id}`;
        valDisplay.textContent = state.realmLocation ? state.realmLocation.toUpperCase() : "Auto";

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.innerHTML = "✎";
        editBtn.onclick = () => {
          const realms = [null, "eu", "us", "asia"];
          let idx = realms.indexOf(state.realmLocation);
          idx = (idx + 1) % realms.length;
          state.realmLocation = realms[idx];
          renderSections();
        };

        controls.appendChild(valDisplay);
        controls.appendChild(editBtn);
      }

      row.appendChild(controls);
      grid.appendChild(row);
    });

    container.appendChild(grid);
  });

  const bannedCountEl = document.getElementById("bannedCount");
  if (bannedCountEl) bannedCountEl.textContent = state.bannedBrawlers.length;
}

export function formatDisplayVal(item, val) {
  if (item.unit === "%") return `${val}%`;
  if (item.unit === "s") return `${val}s`;
  if (item.unit === "Δ") return `${val}Δ`;
  return `${val}`;
}

/**
 * Naprawiona funkcja updateVal dla liczb i flag logicznych (Yes/No)
 */
export function updateVal(id, newVal) {
  const item = CONFIG_SCHEMA.find(x => x.id === id);
  if (!item) return;

  if (item.type === "number") {
    newVal = Math.max(item.min, Math.min(item.max, newVal));
  }
  state.currentValues[id] = newVal;

  const row = document.getElementById(`row_${id}`);
  if (row) {
    if (item.type === "number") {
      const slider = row.querySelector('input[type="range"]');
      if (slider && parseInt(slider.value, 10) !== newVal) {
        slider.value = newVal;
      }
      const valEl = document.getElementById(`val_${id}`);
      if (valEl) {
        valEl.textContent = formatDisplayVal(item, newVal);
        valEl.classList.toggle("modified", newVal !== item.def);
      }
    } else if (item.type === "bool") {
      // Prawidłowa aktualizacja stylów przycisków No / Yes
      const noBtn = row.querySelector(".switch-opt.no");
      const yesBtn = row.querySelector(".switch-opt.yes");
      if (noBtn && yesBtn) {
        noBtn.classList.toggle("active", !newVal);
        yesBtn.classList.toggle("active", !!newVal);
      }
    }
  }
}

function stepValue(id, delta) {
  const item = CONFIG_SCHEMA.find(x => x.id === id);
  if (!item) return;
  updateVal(id, (state.currentValues[id] ?? item.def) + delta);
}

function toggleFavorite(id) {
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter(x => x !== id);
  } else {
    state.favorites.push(id);
  }
  state.saveFavorites();
  renderSections();
}

function showInfoModal(item) {
  const descKey = `desc_${item.id}`;
  const descText = I18N[state.currentLang][descKey] || "Brak opisu.";
  document.getElementById("infoModalTitle").textContent = item.label;
  document.getElementById("infoModalText").textContent = descText;
  openModal("infoModal");
}

export function openNumpad(item) {
  numpadTargetItem = item;
  numpadCurrentString = String(state.currentValues[item.id] ?? item.def);
  document.getElementById("numpadTitle").textContent = `${item.label} (${item.min} ... ${item.max})`;
  updateNumpadDisplay();
  openModal("numpadModal");
}

export function updateNumpadDisplay() {
  document.getElementById("numpadScreen").textContent = numpadCurrentString;
}

export function handleNumpadInput(digit) {
  if (numpadCurrentString === "0") {
    numpadCurrentString = digit;
  } else if (numpadCurrentString === "-0") {
    numpadCurrentString = "-" + digit;
  } else if (numpadCurrentString.length < 6) {
    numpadCurrentString += digit;
  }
  updateNumpadDisplay();
}

export function handleNumpadBackspace() {
  if (numpadCurrentString.length > 1) {
    numpadCurrentString = numpadCurrentString.slice(0, -1);
    if (numpadCurrentString === "-") numpadCurrentString = "0";
  } else {
    numpadCurrentString = "0";
  }
  updateNumpadDisplay();
}

export function handleNumpadToggleSign() {
  if (numpadCurrentString.startsWith("-")) {
    numpadCurrentString = numpadCurrentString.substring(1);
  } else {
    numpadCurrentString = (numpadCurrentString !== "0") ? "-" + numpadCurrentString : "-0";
  }
  updateNumpadDisplay();
}

export function handleNumpadPreset(type) {
  if (!numpadTargetItem) return;
  if (type === "min") numpadCurrentString = String(numpadTargetItem.min);
  if (type === "def") numpadCurrentString = String(numpadTargetItem.def);
  if (type === "max") numpadCurrentString = String(numpadTargetItem.max);
  updateNumpadDisplay();
}

export function handleNumpadSubmit() {
  if (!numpadTargetItem) return;
  let parsed = parseInt(numpadCurrentString, 10);
  if (isNaN(parsed)) parsed = numpadTargetItem.def;
  updateVal(numpadTargetItem.id, parsed);
  closeModal("numpadModal");
}