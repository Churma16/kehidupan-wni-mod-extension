// Job-agnostic game state watchers (turn, movement, and death/crit transitions).
(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const { state, ctx, registry } = mod;

  function watchTurn() {
    const current = ctx.gameState();
    if (!current) return;
    const key = String(current.turn) + ':' + String(current.cur);
    if (state.lastTurnKey === key) return;
    state.lastTurnKey = key;
    const player = current.players[current.cur];
    if (!player || player.dead) return;
    if (!ctx.isHostOrOffline()) return;
    registry.invokeForPlayer(player, 'onTurnStart', current, player);
  }

  function watchMovement() {
    const current = ctx.gameState();
    if (!current) return;
    const positions = current.players.map((player) => player.pos);
    if (!state.lastPositions || state.lastPositions.length !== positions.length) {
      state.lastPositions = positions;
      return;
    }
    const tiles = ctx.tileCount();
    current.players.forEach((player, index) => {
      const previous = state.lastPositions[index];
      if (previous == null) {
        state.lastPositions[index] = player.pos;
        return;
      }
      if (player.pos === previous) return;
      let delta = player.pos - previous;
      if (delta < 0) delta += tiles;
      if (delta >= 1 && delta <= 12) {
        for (let step = 1; step <= delta; step++) {
          const tile = (previous + step) % tiles;
          ctx.emit('onTilePassed', current, player, tile);
        }
      }
      state.lastPositions[index] = player.pos;
    });
  }

  function watchStatus() {
    const current = ctx.gameState();
    if (!current) return;
    const dead = current.players.map((player) => !!player.dead);
    const crit = current.players.map((player) => !!player.crit);
    const hp = current.players.map((player) => player.hp);
    if (!state.lastDead || state.lastDead.length !== dead.length) {
      state.lastDead = dead;
      state.lastCrit = crit;
      state.lastHp = hp;
      return;
    }
    current.players.forEach((player, index) => {
      const prevHp = state.lastHp ? state.lastHp[index] : undefined;
      if (typeof prevHp === 'number' && typeof player.hp === 'number' && player.hp < prevHp) {
        ctx.emit('onPlayerHpLoss', current, player, prevHp - player.hp);
      }
      if (player.dead && !state.lastDead[index]) {
        ctx.emit('onPlayerDeath', current, player);
      } else if (player.crit && !state.lastCrit[index] && !player.dead) {
        ctx.emit('onPlayerCrit', current, player);
      }
    });
    state.lastDead = dead;
    state.lastCrit = crit;
    state.lastHp = hp;
  }

  function start() {
    if (state.watching) return;
    state.watching = true;
    setInterval(() => {
      if (!ctx.gameState()) return;
      if (!state.enabled) return;
      if (!ctx.isHostOrOffline()) return;
      try {
        watchTurn();
      } catch (error) {
        // ignore
      }
      try {
        watchMovement();
      } catch (error) {
        // ignore
      }
      try {
        watchStatus();
      } catch (error) {
        // ignore
      }
      if (mod.ui && typeof mod.ui.paintJobChips === 'function') {
        mod.ui.paintJobChips();
      }
    }, 400);
  }

  mod.watchers = {
    start,
    watchTurn,
    watchMovement,
    watchStatus
  };
})();
