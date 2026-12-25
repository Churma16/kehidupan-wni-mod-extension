(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    bet: 250000
  };

  mod.registerJob({
    id: 'Pecandu Judol',
    name: 'Pecandu Judol',
    color: '#C92A2A',
    entry: 0,
    salary: 2200000,
    bpjs: false,
    desc: 'Gaji dan semua pembayaran dilempar dadu (kekurangan 2x masuk tunggakan). Wajib gamble Rp250 rb tiap giliran (Polisi menetralkan 5-6 giliran). Bandar dapat 10% kerugianmu.',
    config,
    hooks: {
      onPayday(ctx, current, player, salaryBefore) {
        const roll = ctx.rollD6();
        if (roll <= 2) {
          ctx.addCash(player, Math.round(salaryBefore));
        } else if (roll >= 5) {
          const loss = ctx.takeCash(player, Math.round(salaryBefore * 0.5));
          ctx.emit('onPlayerLoss', player, loss);
        }
      },
      onPay(ctx, player, amount, originalPay, engineThis) {
        if (typeof amount !== 'number' || amount >= 0) return null;
        const roll = ctx.rollD6();
        let mult = 1;
        if (roll <= 2) mult = 0.5;
        else if (roll >= 5) mult = 2;
        const basePaid = Math.max(0, -amount);
        const adjusted = Math.round(amount * mult);
        const before = player.cash;
        const result = originalPay.call(engineThis, player, adjusted);
        const paid = Math.max(0, before - player.cash);
        const addedArrears = result && typeof result.arrears === 'number' ? result.arrears : 0;
        if (mult === 2) {
          ctx.emit('onPlayerLoss', player, Math.max(0, paid + addedArrears - basePaid));
        }
        return { handled: true, result };
      },
      onTurnStart(ctx, current, player) {
        const roll = ctx.rollD6();
        if (roll >= 5 && ctx.hasJob('JOB-POLISI')) return;
        if (roll <= 2) {
          ctx.addCash(player, config.bet);
          ctx.toast('Kecanduan: menang Rp250 rb');
        } else if (roll >= 5) {
          const loss = ctx.takeCash(player, config.bet);
          ctx.emit('onPlayerLoss', player, loss);
          ctx.toast('Kecanduan: kalah Rp' + loss.toLocaleString('id-ID'));
        }
      }
    }
  });
})();
