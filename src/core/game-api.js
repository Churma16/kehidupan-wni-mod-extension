// Game-state and player helper API exposed to job modules via ctx.
(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  function rollD6() {
    return Math.floor(Math.random() * 6) + 1;
  }

  function gameState() {
    return window.Game && window.Game.state ? window.Game.state : null;
  }

  function alivePlayers() {
    const current = gameState();
    return current ? current.players.filter((player) => !player.dead) : [];
  }

  function hasJob(jobId) {
    return alivePlayers().some((player) => player.job && player.job.id === jobId);
  }

  function holderOf(jobId) {
    return alivePlayers().find((player) => player.job && player.job.id === jobId) || null;
  }

  function ownedProperties(playerIndex, current) {
    const gs = current || gameState();
    const props = (gs && gs.props) || {};
    return Object.keys(props).filter((key) => props[key] && props[key].owner === playerIndex).length;
  }

  function otherPlayers(player) {
    return alivePlayers().filter((entry) => entry.i !== player.i);
  }

  function addCash(player, amount) {
    if (!player || !amount) return 0;
    player.cash += amount;
    return amount;
  }

  function takeCash(player, amount) {
    if (!player || amount <= 0) return 0;
    const taken = Math.min(amount, Math.max(0, player.cash));
    player.cash -= taken;
    return taken;
  }

  function toast(msg) {
    if (window.UI && typeof window.UI.toast === 'function') {
      window.UI.toast(msg);
    }
  }

  function isHostOrOffline() {
    if (window.Net && window.Net.inRoom && window.Net.inRoom() && !window.Net.isHost()) {
      return false;
    }
    return true;
  }

  mod.ctx = {
    rollD6,
    gameState,
    alivePlayers,
    hasJob,
    holderOf,
    ownedProperties,
    otherPlayers,
    addCash,
    takeCash,
    toast,
    isHostOrOffline
  };
})();
