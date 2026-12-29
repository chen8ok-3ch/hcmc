(() => {
  "use strict";
  // 招生管道篩選：不使用 JS 時，仍可閱讀完整清單。
  const controls = document.querySelector(".schedule-controls");
  const cards = [...document.querySelectorAll(".schedule-card")];
  const count = document.querySelector("#schedule-count");
  function filterSchedule(group) {
    if (!controls) return;
    let shown = 0;
    cards.forEach(card => { card.hidden = group !== "all" && card.dataset.group !== group; if (!card.hidden) shown++; });
    controls.querySelectorAll("button[data-filter]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === group)));
    if (count) count.textContent = "顯示 " + shown + " 個管道／考試";
  }
  if (controls) {
    controls.hidden = false;
    controls.addEventListener("click", (e) => {
      const button = e.target.closest("button[data-filter]");
      if (button && controls.contains(button)) filterSchedule(button.dataset.filter);
    });
    filterSchedule("hs");
  }
  // 照片放大：保留照片 caption，支援鍵盤操作與 Esc。
  if ("HTMLDialogElement" in window) {
    const images = document.querySelectorAll(".gallery figure img");
    if (images.length) {
      const dialog = document.createElement("dialog");
      dialog.className = "photo-dialog";
      dialog.setAttribute("aria-label", "實作照片預覽");
      const close = document.createElement("button");
      close.type = "button";
      close.className = "close-photo";
      close.textContent = "關閉 ×";
      const enlarged = document.createElement("img");
      const caption = document.createElement("h3");
      dialog.append(enlarged, caption, close);
      document.body.append(dialog);
      let opener = null;
      close.addEventListener("click", () => dialog.close());
      dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
      dialog.addEventListener("close", () => { if (opener) opener.focus(); });
      images.forEach(photo => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-expand";
        button.setAttribute("aria-label", "放大照片：" + photo.alt);
        photo.before(button);
        button.append(photo);
        const hint = document.createElement("span");
        hint.textContent = "放大照片";
        hint.setAttribute("aria-hidden", "true");
        button.append(hint);
        button.addEventListener("click", () => {
          opener = button;
          enlarged.src = photo.currentSrc || photo.src;
          enlarged.alt = photo.alt;
          caption.textContent = photo.alt;
          dialog.showModal();
          close.focus();
        });
      });
    }
  }
  // 捲動時自然浮現；不封鎖內容，尊重偏好的減少動畫設定。
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const sections = document.querySelectorAll(".section-head,.paths,.fee-banner,.learning-grid,.gallery,.experience-panel,.split,.video-section,.faq,.visit");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: "0px 0px -15px 0px" });
    sections.forEach(el => {
      if (el.getBoundingClientRect().top > window.innerHeight + 20) {
        el.classList.add("reveal-ready");
        observer.observe(el);
      }
    });
  }
})();
