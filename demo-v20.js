(() => {
  const dialog = document.getElementById("demo");
  const video = dialog?.querySelector("video");
  const play = document.getElementById("watch-demo");
  if (!dialog || !video || !play) return;
  const stop = () => { video.pause(); if (video.readyState) video.currentTime=0; };
  const close = () => {
    if (typeof dialog.close === "function") dialog.close();
    else { dialog.removeAttribute("open"); stop(); play.focus(); }
  };
  play.addEventListener("click", () => {
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    video.play().catch(() => {}); // Native controls remain available.
  });
  dialog.querySelector("[data-close]").addEventListener("click", close);
  dialog.addEventListener("close", () => { stop(); play.focus(); });
  dialog.addEventListener("click", e => { if (e.target === dialog) close(); });
  dialog.addEventListener("keydown", e => {
    if (e.key === "Escape" && typeof dialog.showModal !== "function") close();
  });
})();
