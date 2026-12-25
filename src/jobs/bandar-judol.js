(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    spinReward: 100000,
    polisiPenalty: 50000,
    artisBonus: 50000,
    lossCutRate: 0.1
  };

  mod.registerJob({
    id: 'Bandar Judol',
    name: 'Bandar Judol',
    color: '#0B7285',
    entry: 500000,
    salary: 2800000,
    bpjs: false,
    desc: 'Tiap spin Judol di meja kamu dapat Rp100 rb. Ada Polisi: jadi Rp50 rb. Ada Artis: +Rp50 rb.',
    config,
    hooks: {
      onJudolSpin(ctx) {
        const bandar = ctx.holderOf('Bandar Judol');
        if (!bandar) return;
        let amount = config.spinReward;
        if (ctx.hasJob('JOB-POLISI')) amount -= config.polisiPenalty;
        if (ctx.hasJob('Artis')) amount += config.artisBonus;
        ctx.addCash(bandar, Math.max(0, amount));
      },
      onPlayerLoss(ctx, loser, loss) {
        if (!loss) return;
        const bandar = ctx.holderOf('Bandar Judol');
        if (!bandar) return;
        ctx.addCash(bandar, Math.round(loss * config.lossCutRate));
      }
    }
  });
})();
