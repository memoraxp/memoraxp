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
      if (localStorage.getItem(storageKey) === null) localStorage.setItem(storageKey, JSON.stringify([launch]));
      localStorage.setItem(versionKey, "done");
    }
    if (editionId === "alberto-mina") {
      const restoreKey = `memora:${editionId}:capsule-launch-restored-v1`;
      if (localStorage.getItem(restoreKey) !== "done") {
        const records = JSON.parse(localStorage.getItem(storageKey) || "[]");
        if (Array.isArray(records) && !records.some((record) => record.id === launch.id)) {
          records.push(launch);
          localStorage.setItem(storageKey, JSON.stringify(records));
        }
        localStorage.setItem(restoreKey, "done");
      }
    }
  } catch { /* The seed remains available for read-only display. */ }
})();
