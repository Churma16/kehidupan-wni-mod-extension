(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    spinReward: 200000,
    polisiPenalty: 100000,
    artisBonus: 100000,
    lossCutRate: 0.1
  };

  mod.registerJob({
    id: 'Bandar Judol',
    name: 'Bandar Judol',
    color: '#0B7285',
    entry: 1000000,
    salary: 3800000,
    bpjs: false,
    desc: 'Tiap spin Judol di meja dapat Rp200 rb (ada Polisi: Rp100 rb; ada Artis: +Rp100 rb) plus 10% kerugian spin Judol dan kerugian Pecandu Judol.',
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
        if (!loss || loss <= 0) return;
        const bandar = ctx.holderOf('Bandar Judol');
        if (!bandar) return;
        ctx.addCash(bandar, Math.round(loss * config.lossCutRate));
      }
    }
  });
})();
