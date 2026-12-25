// Entry point: wires core modules, UI, and public window.__wniMod API, then boots.
(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const { state, ctx, registry, hooks, watchers, ui } = mod;

  function setEnabled(next) {
    state.enabled = !!next;
    if (state.enabled) {
      hooks.install();
      registry.addJobsToPool();
    } else {
      registry.removeJobsFromPool();
    }
    ui.render();
  }

  function paydayBonus(current, player) {
    if (!player || !player.job) return 0;
    const bonus = registry.invokeForPlayer(player, 'onPaydayBonus', current, player);
    return typeof bonus === 'number' ? bonus : 0;
  }

  function boot() {
    const ready = window.Game && window.Engine && window.I18N && window.JOBS && window.Net && document.body;
    if (!ready) {
      state.bootTimer = setTimeout(boot, 500);
      return;
    }
    ui.buildPanel(setEnabled);
    hooks.install();
    ui.render();
    watchers.start();
    setInterval(ui.render, 1200);
  }

  window.__wniMod = {
    jobs: registry.getPlainJobs(),
    isEnabled: () => state.enabled,
    setEnabled,
    paydayBonus,
    hasJob: ctx.hasJob,
    holderOf: ctx.holderOf,
    rollD6: ctx.rollD6,
    registerJob: registry.register,
    ctx,
    registry,
    watchers
  };

  delete window.__wniModInternal;
  boot();
})();
