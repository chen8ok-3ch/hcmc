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

  // The HTML iframe and watch link already work without JavaScript.
  // Valid config entries override the embedded fallback; empty/invalid entries retain it.
  function seconds(value) {
    if (!value) return 0;
    if (/^\d+$/.test(value)) return Number(value);
    const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(value);
    return m ? Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0) : 0;
  }
  function videoInfo(value) {
    const idPattern = /^[A-Za-z0-9_-]{11}$/;
    if (typeof value !== "string") return null;
    value = value.trim();
    let id = "", start = 0;
    if (idPattern.test(value)) id = value;
    else {
      try {
        const url = new URL(value);
        if (!["https:", "http:"].includes(url.protocol)) return null;
        const host = url.hostname.toLowerCase().replace(/^www\./, "");
        if (host === "youtu.be") id = url.pathname.split("/")[1];
        else if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
          id = url.pathname === "/watch" ? url.searchParams.get("v") :
            /^\/(embed|shorts|live)\//.test(url.pathname) ? url.pathname.split("/")[2] : "";
        }
        start = seconds(url.searchParams.get("start") || url.searchParams.get("t"));
      } catch { return null; }
    }
    if (!id || !idPattern.test(id)) return null;
    return {
      id,
      embed: "https://www.youtube-nocookie.com/embed/" + id + "?playsinline=1" + (start > 0 ? "&start=" + start : ""),
      watch: "https://www.youtube.com/watch?v=" + id + (start > 0 ? "&t=" + start + "s" : "")
    };
  }
  document.querySelectorAll("[data-video]").forEach((box) => {
    const entry = (window.HCU_VIDEOS || {})[box.dataset.video] || {};
    const iframe = box.querySelector("iframe");
    const link = box.parentElement.querySelector(".youtube-link");
    if (entry.disabled === true) {
      if (iframe) iframe.remove();
      box.textContent = "影片位置保留";
      if (link) link.hidden = true;
      return;
    }
    const info = videoInfo(entry.url);
    if (!info || !iframe) return;
    if (iframe.getAttribute("src") !== info.embed) iframe.setAttribute("src", info.embed);
    if (entry.title) iframe.title = String(entry.title);
    if (link) { link.href = info.watch; link.hidden = false; }
  });
})();
