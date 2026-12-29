(() => {
  "use strict";
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    const close = () => { nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "選單"; };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      nav.classList.toggle("is-open", open); toggle.setAttribute("aria-expanded", String(open)); toggle.textContent = open ? "關閉" : "選單";
    });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { close(); toggle.focus(); }});
    window.addEventListener("resize", () => { if (window.innerWidth > 980) close(); });
  }

  function videoId(value) {
    const idPattern = /^[A-Za-z0-9_-]{11}$/;
    if (typeof value !== "string") return "";
    value = value.trim();
    if (idPattern.test(value)) return value;
    try {
      const url = new URL(value);
      if (!["https:", "http:"].includes(url.protocol)) return "";
      const host = url.hostname.toLowerCase().replace(/^www\./, "");
      let id = "";
      if (host === "youtu.be") id = url.pathname.split("/")[1];
      else if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
        id = url.pathname === "/watch" ? url.searchParams.get("v") :
          /^\/(embed|shorts|live)\//.test(url.pathname) ? url.pathname.split("/")[2] : "";
      }
      return id && idPattern.test(id) ? id : "";
    } catch { return ""; }
  }
  document.querySelectorAll("[data-video]").forEach((box) => {
    const entry = (window.HCU_VIDEOS || {})[box.dataset.video] || {};
    const id = videoId(entry.url);
    const title = box.querySelector(".video-title");
    const hint = box.querySelector(".video-hint");
    const button = box.querySelector(".video-action");
    const link = box.parentElement.querySelector(".youtube-link");
    if (!id) return;  // 保留預設佔位畫面
    title.textContent = entry.title || "YouTube 影片";
    hint.textContent = "點選播放後，才會載入 YouTube。";
    button.hidden = false;
    if (link) { link.href = "https://www.youtube.com/watch?v=" + id; link.hidden = false; }
    button.addEventListener("click", () => {
      const player = document.createElement("iframe");
      player.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1";
      player.title = entry.title || "YouTube 影片";
      player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      player.referrerPolicy = "strict-origin-when-cross-origin";
      player.allowFullscreen = true;
      box.replaceChildren(player);
      player.focus();
    }, { once: true });
  });
})();
