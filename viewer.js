// Opens a photo larger in a <dialog>. Escape, the close button or a click outside closes it,
// and focus returns to the photo that opened it.
const viewer = document.querySelector(".viewer");
const img = viewer.querySelector("img");
let opener = null;

document.addEventListener("click", e => {
  const btn = e.target.closest("[data-open]");
  if (!btn) return;
  opener = btn;
  img.src = btn.dataset.open;
  img.alt = btn.dataset.alt;
  viewer.showModal();
});
viewer.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("close", () => { img.removeAttribute("src"); opener?.focus(); });
