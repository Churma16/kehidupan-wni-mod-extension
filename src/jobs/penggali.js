(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    deathReward: 2000000,
    critReward: 500000
  };

  mod.registerJob({
    id: 'Penggali',
    name: 'Penggali',
    color: '#495057',
    entry: 0,
    salary: 2000000,
    bpjs: false,
    desc: 'Juru gali kubur: +Rp2 jt tiap pemain lain wafat, +Rp500 rb tiap pemain Kritis. Dukun atau Perampok di meja: +50%. Dokter: -50%.',
    config,
    hooks: {
      onPlayerDeath(ctx, current, victim) {
        const holder = ctx.holderOf('Penggali');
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
        const holder = ctx.holderOf('Penggali');
        if (!holder || (victim && holder.i === victim.i)) return;
        ctx.addCash(holder, config.critReward);
      }
    }
  });
})();
