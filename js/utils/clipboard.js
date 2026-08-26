/**
 * Niezawodne kopiowanie tekstu do schowka działające w każdym środowisku
 * (HTTPS, HTTP, IP lokalne oraz In-App WebView).
 */
export async function copyToClipboard(text) {
  // 1. Nowoczesne API Schowka (jeśli dostępne w bezpiecznym kontekście)
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      console.warn("navigator.clipboard zablokowane, przejście do fallbacku:", err);
    }
  }

  // 2. Fallback: Ukryty element textarea + document.execCommand('copy')
  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    textArea.setAttribute("readonly", "");
    document.body.appendChild(textArea);
    
    textArea.focus();
    textArea.select();
    
    const successful = document.execCommand("copy");
    document.body.removeChild(textArea);
    
    if (successful) return true;
  } catch (err) {
    console.warn("document.execCommand('copy') nie powiódł się:", err);
  }

  // 3. Ostateczny fallback: Prompt dla użytkownika
  window.prompt("Skopiuj tekst ręcznie (Ctrl+C / Przytrzymaj):", text);
  return true;
}