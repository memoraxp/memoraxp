(() => {
  const editionId = document.body.dataset.managerEdition || document.body.dataset.editionId;
  const supported = ["vito-quintans", "alberto-mina", "aura", "black-phoenix", "distance", "fourkaos", "playoffs-nbb", "toninho-borbo-biplano"];
  if (!supported.includes(editionId)) return;
  const storageKey = `memora:${editionId}:capsule-records`;
  const versionKey = `memora:${editionId}:capsule-launch-reset-v1`;
  const launch = { id: "edition-launch-2026", text: "Lançamento da edição", date: "2026-12-01", image: "assets/home/mlogo.png", illustrativeDate: true };
  window.MemoraCapsuleSeed = { editionId, launch };
  try {
    if (localStorage.getItem(versionKey) !== "done") {
      localStorage.setItem(storageKey, JSON.stringify([launch]));
      if (editionId === "playoffs-nbb") localStorage.removeItem("memora:playoffs-nbb:timeline");
      localStorage.setItem(versionKey, "done");
    }
  } catch { /* The seed remains available for read-only display. */ }
})();
