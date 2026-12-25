(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    bpjsBonus: 250000,
    maxHp: 10,
    massageFee: 150000,
    massageHp: 1
  };

  function massageCustomer(ctx, current, therapist, customer) {
    if (!therapist || !customer || therapist.i === customer.i) return;
    if (therapist.dead || therapist.crit || therapist.bk || therapist.done || therapist.jail > 0) return;
    if (customer.dead || customer.crit || customer.bk || customer.done || customer.jail > 0) return;
    if (customer.job && customer.job.id === 'JOB-PERAMPOK') return;
    const cap = (window.CFG && typeof window.CFG.MAX_HP === 'number') ? window.CFG.MAX_HP : config.maxHp;
    if (customer.hp >= cap) return;
    const free = ctx.isTeammate(therapist, customer, current);
    if (!free && customer.cash < config.massageFee) return;
    const healed = ctx.healPlayer(customer, config.massageHp, config.maxHp);
    if (!healed) return;
    if (!free) {
      const paid = ctx.takeCash(customer, config.massageFee);
      ctx.addCash(therapist, paid);
      ctx.toast('Tukang Pijat: ' + (customer.name || 'Pemain') + ' +' + healed + ' HP (bayar Rp150 rb)');
    } else {
      ctx.toast('Tukang Pijat: rekan ' + (customer.name || 'Pemain') + ' +' + healed + ' HP (gratis)');
    }
  }

  mod.registerJob({
    id: 'Tukang Pijat',
    name: 'Tukang Pijat',
    color: '#2F9E63',
    entry: 300000,
    salary: 2800000,
    bpjs: true,
    desc: 'Tiap gajian +1 HP (maks 10) dan +Rp250 rb tiap lawan ber-BPJS. Bertemu lawan di petak sama: lawan +1 HP dan bayar Rp150 rb.',
    config,
    hooks: {
      onPayday(ctx, current, player) {
        const customers = ctx.otherPlayers(player).filter((entry) => entry.job && entry.job.bpjs);
        ctx.addCash(player, config.bpjsBonus * customers.length);
        ctx.healPlayer(player, 1, config.maxHp);
      },
      onEncounter(ctx, current, mover, tileIdx) {
        const therapist = ctx.holderOf('Tukang Pijat');
        if (!therapist || !mover) return;
        const pos = typeof tileIdx === 'number' ? tileIdx : mover.pos;
        if (therapist.i === mover.i) {
          ctx.otherPlayers(therapist)
            .filter((entry) => entry.pos === pos)
            .forEach((customer) => massageCustomer(ctx, current, therapist, customer));
        } else if (therapist.pos === pos) {
          massageCustomer(ctx, current, therapist, mover);
        }
      }
    }
  });
})();
