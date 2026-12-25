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
    desc: 'Gaji dan semua pembayaran dilempar dadu. Wajib gamble Rp250 rb tiap giliran. Bandar Judol dapat 10% kerugianmu; Polisi menetralkan hasil 5-6.',
    config,
    hooks: {
      onPayday(ctx, current, player, salaryBefore) {
        const roll = ctx.rollD6();
        if (roll >= 5 && ctx.hasJob('JOB-POLISI')) return;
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
        if (roll >= 5 && ctx.hasJob('JOB-POLISI')) mult = 1;
        const basePaid = Math.max(0, -amount);
        let adjusted = Math.round(amount * mult);
        adjusted = Math.max(adjusted, -Math.max(0, player.cash));
        const before = player.cash;
        const result = originalPay.call(engineThis, player, adjusted);
        const paid = Math.max(0, before - player.cash);
        if (mult === 2) {
          ctx.emit('onPlayerLoss', player, Math.max(0, paid - basePaid));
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
