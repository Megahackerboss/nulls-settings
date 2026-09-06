/**
 * Klient łączący się z lokalnym demonem serwera APK (Port 8888)
 */
export class BridgeClient {
  constructor(serverUrl = "http://127.0.0.1:8888") {
    this.serverUrl = serverUrl.replace(/\/$/, "");
  }

  async getStatus() {
    try {
      const res = await fetch(`${this.serverUrl}/status`, {
        method: "GET",
        mode: "cors",
        signal: AbortSignal.timeout(2000)
      });
      if (!res.ok) throw new Error("HTTP error " + res.status);
      return await res.json();
    } catch (e) {
      return { online: false, error: e.message };
    }
  }

  async sendToggle(isEnabled) {
    const res = await fetch(`${this.serverUrl}/toggle?enabled=${isEnabled}`, {
      method: "GET",
      mode: "cors"
    });
    return await res.json();
  }

  async injectMapJson(mapJsonObject) {
    const res = await fetch(`${this.serverUrl}/inject_map`, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mapJsonObject)
    });
    return await res.json();
  }

  async restartGame() {
    const res = await fetch(`${this.serverUrl}/restart_game`, {
      method: "GET",
      mode: "cors"
    });
    return await res.json();
  }
}

export const bridgeClient = new BridgeClient("http://127.0.0.1:8888");