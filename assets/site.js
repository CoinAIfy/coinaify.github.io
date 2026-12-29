(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#navlinks");
  if (toggle && nav) {
    const close = () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded","false");
    };
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }
  const gallery=document.getElementById("gallery");
  if (gallery) {
    const prev=document.querySelector("[data-gallery-prev]");
    const next=document.querySelector("[data-gallery-next]");
    const update=()=>{
      prev.disabled=gallery.scrollLeft<6;
      next.disabled=gallery.scrollLeft+gallery.clientWidth>=gallery.scrollWidth-6;
    };
    const shift=(direction)=>{
      const card=gallery.querySelector("figure");
      if(!card)return;
      gallery.scrollBy({left:direction*(card.getBoundingClientRect().width+16),behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
    };
    prev.addEventListener("click",()=>shift(-1));
    next.addEventListener("click",()=>shift(1));
    gallery.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    update();
  }
  const dialog = document.getElementById("promo");
  const video = dialog?.querySelector("video");
  const play = document.getElementById("watch-promo");
  if (dialog && video && play) {
    const stop = () => { video.pause(); if (video.readyState) video.currentTime=0; };
    play.addEventListener("click", () => {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      video.play().catch(() => {}); // Native controls remain available if playback is blocked.
    });
    dialog.querySelector("[data-close]").addEventListener("click", () => {
      if (typeof dialog.close === "function") dialog.close();
      else { dialog.removeAttribute("open"); stop(); play.focus(); }
    });
    dialog.addEventListener("close", () => { stop(); play.focus(); });
    dialog.addEventListener("click", e => { if (e.target === dialog && typeof dialog.close === "function") dialog.close(); });
  }
})();
