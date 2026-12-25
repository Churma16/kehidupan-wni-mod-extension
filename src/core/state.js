// Kehidupan WNI Mod Profesi — shared bootstrap state and double-install guard.
(() => {
  if (window.__wniModInstalled) return;
  window.__wniModInstalled = true;

  window.__wniModInternal = {
    state: {
      enabled: false,
      installed: false,
      bootTimer: 0,
      lastTurnKey: null,
      lastPositions: null,
      lastDead: null,
      lastCrit: null,
      lastHp: null,
      watching: false
    }
  };
})();
