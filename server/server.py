import os
import json
import urllib.parse
import requests
from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__, static_folder=".")
CORS(app)  # Zezwala na zapytania, jeśli frontend będzie na innej domenie (np. GitHub Pages)

API_BASE_URL = "https://scripting.donutquine.dev/api"
BASE62_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

def base62_encode(data: bytes) -> str:
    """Kodowanie Base62 zgodne z protokołem gry."""
    if not data:
        return ""
    num = int.from_bytes(data, byteorder="big")
    chars = []
    while num > 0:
        num, rem = divmod(num, 62)
        chars.append(BASE62_ALPHABET[rem])
    
    pad = 0
    for byte in data:
        if byte == 0:
            pad += 1
        else:
            break
            
    return (BASE62_ALPHABET[0] * pad) + "".join(reversed(chars))

def build_nulls_brawl_link(script_uuid: str, token: str) -> str:
    """Budowanie linku nullsbrawl://."""
    script_url = f"{API_BASE_URL}/scripts/{script_uuid}/content?token={urllib.parse.quote(token)}"
    payload = {
        "realm": "experiment:scripts",
        "script": script_url,
        "bp": [0, 0, 0, 0, 0, 0, 100, 0, 0, 0, 0, 0, 13, 0, 4, 0, 1, 1, 1, 2, 1, 0, 0, -1, 100, 0, 0, 1, 1, 1, 1, 20]
    }
    json_bytes = json.dumps(payload, separators=(',', ':')).encode('utf-8')
    encoded = base62_encode(json_bytes)
    return f"nullsbrawl://createAndJoinRoom?roomname=params:v2:{encoded}&friendly=1&side=0"

@app.route("/api/generate/<uuid>", methods=["POST", "GET"])
def api_generate(uuid):
    try:
        res = requests.post(f"{API_BASE_URL}/scripts/{uuid}/share", json={}, timeout=10)
        data = res.json() if res.content else {}

        if not res.ok:
            err_msg = data.get("error", f"Błąd API (status {res.status_code})")
            if err_msg == "author does not have connect":
                err_msg = "Autor skryptu nie połączył konta Null's Connect."
            return jsonify({"success": False, "error": err_msg}), res.status_code

        token = data.get("token")
        if not token:
            return jsonify({"success": False, "error": "Brak tokenu w odpowiedzi API"}), 500

        link = build_nulls_brawl_link(uuid, token)
        return jsonify({"success": True, "link": link, "token": token})

    except requests.exceptions.RequestException as e:
        return jsonify({"success": False, "error": f"Błąd połączenia: {str(e)}"}), 500

@app.route("/")
def serve_index():
    return send_from_directory(".", "index.html")

@app.route("/nulls-link.js")
def serve_js():
    return send_from_directory(".", "nulls-link.js")

if __name__ == "__main__":
    # Odczyt portu nadanego przez hosting (Pterodactyl przypisuje SERVER_PORT lub PORT)
    port = int(os.environ.get("PORT", os.environ.get("SERVER_PORT", 5000)))
    print(f"🚀 Serwer produkcyjny nasłuchuje na porcie: {port}")
    app.run(host="0.0.0.0", port=port)