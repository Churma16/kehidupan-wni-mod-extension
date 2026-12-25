(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    propRate: 250000,
    propCap: 9,
    kreatorBonus: 400000
  };

  mod.registerJob({
    id: 'Artis',
    name: 'Artis',
    color: '#D6336C',
    entry: 800000,
    salary: 3000000,
    bpjs: false,
    desc: 'Gaji +Rp250 rb untuk tiap properti milikmu (maks 9). +Rp400 rb kalau ada Kreator Konten di meja.',
    config,
    hooks: {
      onSalaryQuery(ctx, current, player, baseSalary) {
        if (player.intern) return baseSalary;
        const own = Math.min(config.propCap, ctx.ownedProperties(player.i, current));
        return baseSalary + config.propRate * own;
      },
      onPaydayBonus(ctx, current, player) {
        const own = Math.min(config.propCap, ctx.ownedProperties(player.i, current));
        return config.propRate * own;
      },
      onPayday(ctx, current, player) {
        const own = Math.min(config.propCap, ctx.ownedProperties(player.i, current));
        let bonus = config.propRate * own;
        if (ctx.hasJob('JOB-KREATOR')) bonus += config.kreatorBonus;
        ctx.addCash(player, bonus);
      }
    }
  });
})();
