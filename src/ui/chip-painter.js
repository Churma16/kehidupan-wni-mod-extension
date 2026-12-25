// Repaints HUD profession chips using registered profession colors.
(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const { registry } = mod;
  let chipObserver = null;

  function paintJobChips() {
    document.querySelectorAll('.pl-job').forEach((chip) => {
      const key = (chip.textContent || '').replace(/\s+/g, '');
      const color = registry.getChipColor(key);
      if (color) chip.style.background = color;
    });
  }

  function ensureChipWatcher() {
    if (chipObserver) {
      paintJobChips();
      return;
    }
    const hud = document.getElementById('hud');
    const me = document.getElementById('me');
    if (!hud && !me) return;
    chipObserver = new MutationObserver(paintJobChips);
    [hud, me].forEach((box) => {
      if (box) chipObserver.observe(box, { childList: true, subtree: true });
    });
    paintJobChips();
  }

  mod.ui = mod.ui || {};
  mod.ui.paintJobChips = paintJobChips;
  mod.ui.ensureChipWatcher = ensureChipWatcher;
})();
