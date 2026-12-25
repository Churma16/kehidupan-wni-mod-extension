(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    propRate: 400000,
    propCap: 6,
    kreatorBonus: 600000
  };

  mod.registerJob({
    id: 'Artis',
    name: 'Artis',
    color: '#D6336C',
    entry: 1500000,
    salary: 4000000,
    bpjs: false,
    desc: 'Gaji +Rp400 rb untuk tiap properti milikmu (maks 6). +Rp600 rb kalau ada Kreator Konten di meja.',
    config,
    hooks: {
      onSalaryQuery(ctx, current, player, baseSalary) {
        if (player.intern) return baseSalary;
        const own = Math.min(config.propCap, ctx.ownedProperties(player.i, current));
        return baseSalary + config.propRate * own;
      },
      onPaydayBonus(ctx, current, player) {
        if (player.intern) return 0;
        const own = Math.min(config.propCap, ctx.ownedProperties(player.i, current));
        return config.propRate * own;
      },
      onPayday(ctx, current, player) {
        if (player.intern) return;
        const own = Math.min(config.propCap, ctx.ownedProperties(player.i, current));
        let bonus = config.propRate * own;
        if (ctx.hasJob('JOB-KREATOR')) bonus += config.kreatorBonus;
        ctx.addCash(player, bonus);
      }
    }
  });
})();
