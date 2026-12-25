(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    bpjsBonus: 150000,
    maxHp: 10
  };

  mod.registerJob({
    id: 'Tukang Pijat',
    name: 'Tukang Pijat',
    color: '#2F9E63',
    entry: 0,
    salary: 2000000,
    bpjs: false,
    desc: 'Tiap gajian +1 HP (maks 10) dan +Rp150 rb untuk tiap lawan yang punya BPJS.',
    config,
    hooks: {
      onPayday(ctx, current, player) {
        const customers = ctx.otherPlayers(player).filter((entry) => entry.job && entry.job.bpjs);
        ctx.addCash(player, config.bpjsBonus * customers.length);
        if (!player.dead && !player.crit && player.hp < config.maxHp) {
          player.hp += 1;
        }
      }
    }
  });
})();
