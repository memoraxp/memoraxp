(() => {
  const editionId = document.body.dataset.editionId || "toninho-borbo-biplano";
  const storageKey = `memora:${editionId}:capsule-records`;
  const escapeHtml = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const formatDate = (value) => { const [year, month, day] = String(value || "").split("-").map(Number); return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(year, month - 1, day)); };
  const sortTimeline = (timeline) => Array.from(timeline.children).sort((a, b) => (b.querySelector("time")?.dateTime || "").localeCompare(a.querySelector("time")?.dateTime || "")).forEach((entry) => timeline.appendChild(entry));
  const renderRecords = () => {
    const timeline = document.querySelector("#capsula [data-timeline-scroll]");
    if (!timeline) return;
    let records = [];
    try {
      const raw = localStorage.getItem(storageKey);
      records = raw === null && window.MemoraCapsuleSeed?.editionId === editionId ? [window.MemoraCapsuleSeed.launch] : JSON.parse(raw || "[]");
    } catch {
      if (window.MemoraCapsuleSeed?.editionId === editionId) records = [window.MemoraCapsuleSeed.launch];
    }
    try {
      const html = (Array.isArray(records) ? records : []).filter((record) => record && record.text && /^\d{4}-\d{2}-\d{2}$/.test(record.date)).map((record) => `<article class="toninho-timeline-mock-item" data-manager-record><span class="toninho-timeline-mock-marker" aria-hidden="true"></span><div class="toninho-timeline-mock-content">${record.image ? `<img src="${escapeHtml(record.image)}" alt="Foto da recordação">` : ""}<p>${escapeHtml(record.text)}</p><time datetime="${escapeHtml(record.date)}">${escapeHtml(formatDate(record.date))}${record.illustrativeDate ? " · data fictícia" : ""}</time></div></article>`).join("");
      timeline.querySelectorAll("[data-manager-record]").forEach((item) => item.remove());
      timeline.insertAdjacentHTML("afterbegin", html);
      sortTimeline(timeline);
    } catch { /* Keep the existing timeline if storage is unavailable. */ }
  };
  window.addEventListener("DOMContentLoaded", () => {
    renderRecords();
    const timeline = document.querySelector("#capsula [data-timeline-scroll]");
    if (timeline) timeline.scrollTop = 0;
    if (editionId !== "playoffs-nbb") document.querySelectorAll("#arte .biplano-menu-toggle").forEach((toggle) => {
      if (toggle.getAttribute("aria-expanded") === "false") toggle.click();
    });
  });
  window.addEventListener("storage", (event) => { if (!event.key || event.key === storageKey) renderRecords(); });
  window.addEventListener("pageshow", renderRecords);
  window.addEventListener("focus", renderRecords);
})();
