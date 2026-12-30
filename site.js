const dialog = document.querySelector("#trailer-dialog");
const video = dialog.querySelector("video");
let trailerTrigger;

if (typeof dialog.showModal === "function") {
  for (const link of document.querySelectorAll("[data-trailer]")) {
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trailerTrigger = link;
      if (!video.getAttribute("src")) video.src = link.href;
      dialog.showModal();
      video.play().catch(() => {});
    });
  }

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    video.pause();
    trailerTrigger?.focus();
  });
}
