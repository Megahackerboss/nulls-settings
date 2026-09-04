/**
 * Klient API do generowania dynamicznych linków pokoju z tokenem autoryzacyjnym
 */
export class NullsLinkClient {
  constructor(serverUrl = "https://q9pwdil7sm.apps.bot-hosting.cloud") {
    this.serverUrl = serverUrl.replace(/\/$/, "");
  }

  async getLink(scriptUuid) {
    if (!scriptUuid || typeof scriptUuid !== "string") {
      throw new Error("Musisz podać prawidłowy UUID skryptu.");
    }

    const cleanUuid = scriptUuid.trim();
    const endpoint = `${this.serverUrl}/api/generate/${cleanUuid}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || !data.success) {
      throw new Error(data.error || `Błąd serwera (status ${response.status})`);
    }

    return {
      link: data.link,
      token: data.token
    };
  }
}

export const scriptClient = new NullsLinkClient("https://q9pwdil7sm.apps.bot-hosting.cloud");