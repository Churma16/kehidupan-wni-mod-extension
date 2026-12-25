(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    spinReward: 100000,
    polisiPenalty: 50000,
    artisBonus: 50000,
    judolLossCutRate: 0.5,
    judolWinCutRate: 0.2,
    lossCutRate: 0.1
  };

  mod.registerJob({
    id: 'Bandar Judol',
    name: 'Bandar Judol',
    color: '#0B7285',
    entry: 1000000,
    salary: 4200000,
    bpjs: false,
    desc: 'Tiap spin Judol dapat Rp100 rb (ada Polisi: Rp50 rb; ada Artis: +Rp50 rb), plus 50% rugi bersih & 20% untung bersih spin Judol, serta 10% kerugian Pecandu Judol.',
    config,
    hooks: {
      onJudolSpin(ctx, payload) {
        const bandar = ctx.holderOf('Bandar Judol');
        if (!bandar) return;
        let amount = config.spinReward;
        if (ctx.hasJob('JOB-POLISI')) amount -= config.polisiPenalty;
        if (ctx.hasJob('Artis')) amount += config.artisBonus;
        amount = Math.max(0, amount);
        if (payload && typeof payload.spent === 'number' && typeof payload.received === 'number') {
          const net = payload.received - payload.spent;
          if (net < 0) {
            amount += Math.round(-net * config.judolLossCutRate);
          } else if (net > 0) {
            amount += Math.round(net * config.judolWinCutRate);
          }
        }
        ctx.addCash(bandar, amount);
      },
      onPlayerLoss(ctx, loser, loss) {
        if (!loss || loss <= 0) return;
        const bandar = ctx.holderOf('Bandar Judol');
        if (!bandar) return;
        ctx.addCash(bandar, Math.round(loss * config.lossCutRate));
      }
    }
  });
})();
