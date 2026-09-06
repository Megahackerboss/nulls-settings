import { bridgeClient } from "../api/bridgeClient.js";
import { showToast } from "./modals.js";

let pollInterval = null;

export async function refreshBridgeStatus() {
  const statusBadge = document.getElementById("devBridgeStatusBadge");
  const rootBadge = document.getElementById("devRootStatusBadge");
  const modSwitch = document.getElementById("devPartyModSwitch");
  const statusInfo = document.getElementById("devStatusInfo");

  const data = await bridgeClient.getStatus();

  if (data.online !== false && data.status !== "error") {
    if (statusBadge) {
      statusBadge.textContent = "🟢 POŁĄCZONO (Port 8888)";
      statusBadge.className = "dev-badge badge-online";
    }
    if (rootBadge) {
      rootBadge.textContent = data.hasRoot ? "🛡️ ROOT: AKTYWNY" : "🛡️ ROOT: BRAK";
      rootBadge.className = data.hasRoot ? "dev-badge badge-root" : "dev-badge badge-noroot";
    }
    if (modSwitch) {
      modSwitch.checked = !!data.enabled;
    }
    if (statusInfo) {
      statusInfo.textContent = `Serwer tła sprawny. Zapisy do: NullsBrawlMods/af872f24-e356-4603-8915-0599514c7b94/content.json`;
    }
  } else {
    if (statusBadge) {
      statusBadge.textContent = "🔴 ROZŁĄCZONO";
      statusBadge.className = "dev-badge badge-offline";
    }
    if (rootBadge) {
      rootBadge.textContent = "🛡️ ROOT: ?";
      rootBadge.className = "dev-badge badge-noroot";
    }
    if (statusInfo) {
      statusInfo.textContent = "Brak kontaktu z aplikacją Null's Bridge APK. Uruchom aplikację na telefonie.";
    }
  }
}

export function initDevView() {
  const modSwitch = document.getElementById("devPartyModSwitch");
  if (modSwitch) {
    modSwitch.onchange = async (e) => {
      showToast("Wysyłanie do APK...");
      try {
        const res = await bridgeClient.sendToggle(e.target.checked);
        if (res.hasRoot) {
          showToast("Zapisano! Gra zrestartowana przez Root.");
        } else {
          showToast("Zapisano! Zrestartuj grę ręcznie.");
        }
        refreshBridgeStatus();
      } catch (err) {
        alert("Błąd połączenia z Bridge APK: " + err.message);
      }
    };
  }

  const restartBtn = document.getElementById("devRestartGameBtn");
  if (restartBtn) {
    restartBtn.onclick = async () => {
      showToast("Restartowanie Null's Brawl...");
      try {
        const res = await bridgeClient.restartGame();
        showToast(res.hasRoot ? "Gra pomyślnie zrestartowana." : "Wysłano sygnał startowy.");
      } catch (err) {
        alert("Błąd: " + err.message);
      }
    };
  }

  const injectRawBtn = document.getElementById("devInjectRawJsonBtn");
  if (injectRawBtn) {
    injectRawBtn.onclick = async () => {
      const rawText = document.getElementById("devRawJsonInput")?.value || "";
      try {
        const parsed = JSON.parse(rawText);
        showToast("Wgrywanie JSON do APK...");
        const res = await bridgeClient.injectMapJson(parsed);
        if (res.status === "success") {
          showToast("Pomyślnie wstrzyknięto do pliku content.json!");
        } else {
          alert("Błąd APK: " + res.error);
        }
      } catch (e) {
        alert("Błąd składni JSON: " + e.message);
      }
    };
  }

  const refreshBtn = document.getElementById("devRefreshStatusBtn");
  if (refreshBtn) {
    refreshBtn.onclick = refreshBridgeStatus;
  }

  refreshBridgeStatus();
  if (pollInterval) clearInterval(pollInterval);
  pollInterval = setInterval(refreshBridgeStatus, 5000);
}