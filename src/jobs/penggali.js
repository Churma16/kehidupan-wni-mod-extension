(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    deathReward: 2000000,
    critReward: 500000,
    hpLossReward: 150000
  };

  mod.registerJob({
    id: 'Tukang Gali',
    name: 'Tukang Gali',
    color: '#495057',
    entry: 0,
    salary: 2500000,
    bpjs: false,
    desc: 'Juru gali kubur: +Rp150 rb tiap 1 HP lawan berkurang, +Rp500 rb saat Kritis, +Rp2 jt saat wafat. Dukun atau Perampok: +50%, Dokter: -50% (wafat).',
    config,
    hooks: {
      onPlayerHpLoss(ctx, current, victim, lostHp) {
        const holder = ctx.holderOf('Tukang Gali');
        if (!holder || !victim || holder.i === victim.i || lostHp <= 0) return;
        ctx.addCash(holder, config.hpLossReward * lostHp);
      },
      onPlayerDeath(ctx, current, victim) {
        const holder = ctx.holderOf('Tukang Gali');
        if (!holder || (victim && holder.i === victim.i)) return;
        const hasDoctor = ctx.hasJob('JOB-DOKTER');
        const hasSource = ctx.hasJob('JOB-DUKUN') || ctx.hasJob('JOB-PERAMPOK');
        let mult = 1;
        if (hasDoctor && hasSource) mult = 1;
        else if (hasDoctor) mult = 0.5;
        else if (hasSource) mult = 1.5;
        ctx.addCash(holder, Math.round(config.deathReward * mult));
      },
      onPlayerCrit(ctx, current, victim) {
        const holder = ctx.holderOf('Tukang Gali');
        if (!holder || (victim && holder.i === victim.i)) return;
        ctx.addCash(holder, config.critReward);
      }
    }
  });
})();
