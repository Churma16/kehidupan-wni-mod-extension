(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const config = {
    donation: 200000,
    bpjsDonation: 300000
  };

  mod.registerJob({
    id: 'Pengemis',
    name: 'Pengemis',
    color: '#7048E8',
    entry: 0,
    salary: 1700000,
    bpjs: false,
    desc: 'Tiap pemain lain yang melewati petakmu wajib donasi Rp200 rb. Pemegang BPJS bayar Rp300 rb; Perampok tidak bayar.',
    config,
    hooks: {
      onTilePassed(ctx, current, mover, tile) {
        const beggar = ctx.holderOf('Pengemis');
        if (!beggar || !mover || beggar.i === mover.i || tile !== beggar.pos) return;
        let amount = config.donation;
        if (mover.job) {
          if (mover.job.id === 'JOB-PERAMPOK') amount = 0;
          else if (mover.job.bpjs) amount = config.bpjsDonation;
        }
        const paid = ctx.takeCash(mover, amount);
        ctx.addCash(beggar, paid);
      }
    }
  });
})();
