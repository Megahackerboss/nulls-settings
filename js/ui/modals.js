export function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add("open");
    document.body.classList.add("modal-open");
  }
}

export function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove("open");
    
    // Jeśli nie ma innych otwartych modali, odblokuj przewijanie body
    const openModals = document.querySelectorAll(".modal-backdrop.open");
    if (openModals.length === 0) {
      document.body.classList.remove("modal-open");
    }

    // Jeśli zamykamy modal iframe, czyścimy źródło
    if (id === "scriptIframeModal") {
      const iframe = document.getElementById("scriptIframeElement");
      if (iframe) iframe.src = "about:blank";
    }
  }
}

export function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}