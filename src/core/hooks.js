// Job-agnostic monkey-patches for Engine, Net, and I18N.
(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const { state, ctx, registry } = mod;

  function install() {
    if (!window.Engine || !window.I18N || !window.JOBS || !window.Net) return false;
    if (state.installed) return true;
    state.installed = true;

    const originalPayday = window.Engine.payday;
    window.Engine.payday = function (current, player) {
      let salaryBefore = 0;
      if (state.enabled) {
        try {
          salaryBefore = window.Engine.salaryNow(current, player);
        } catch (error) {
          salaryBefore = player && player.job ? player.job.salary : 0;
        }
      }
      const result = originalPayday.apply(this, arguments);
      if (state.enabled) {
        try {
          registry.invokeForPlayer(player, 'onPayday', current, player, salaryBefore);
        } catch (error) {
          // Never break the turn because of the mod.
        }
      }
      return result;
    };

    const originalPay = window.Engine.pay;
    window.Engine.pay = function (player, amount) {
      if (state.enabled) {
        try {
          const outcome = registry.invokeForPlayer(player, 'onPay', player, amount, originalPay, this);
          if (outcome && outcome.handled) {
            return outcome.result;
          }
        } catch (error) {
          // Fall through to the original payment.
        }
      }
      return originalPay.apply(this, arguments);
    };

    const originalSalaryNow = window.Engine.salaryNow;
    window.Engine.salaryNow = function (current, player) {
      const salary = originalSalaryNow.apply(this, arguments);
      if (state.enabled) {
        const modified = registry.invokeForPlayer(player, 'onSalaryQuery', current, player, salary);
        if (typeof modified === 'number') {
          return modified;
        }
      }
      return salary;
    };

    let inJudolRun = false;

    const originalBroadcast = window.Net.broadcast;
    window.Net.broadcast = function (message) {
      if (state.enabled && !inJudolRun) {
        try {
          if (message && message.t === 'JUDOL_SPIN' && window.Net.isHost()) {
            ctx.emit('onJudolSpin', message);
          }
        } catch (error) {
          // Never break networking because of the mod.
        }
      }
      return originalBroadcast.apply(this, arguments);
    };

    const originalTranslate = window.I18N.tm;
    window.I18N.tm = function (key, id) {
      const job = registry.getById(id);
      if (job) {
        if (key === 'jn') return job.name;
        if (key === 'jdh') return job.desc;
      }
      return originalTranslate.apply(this, arguments);
    };

    if (window.WNI && typeof window.WNI.jobColor === 'function') {
      const originalJobColor = window.WNI.jobColor;
      window.WNI.jobColor = function (job) {
        const registered = job && job.id ? registry.getById(job.id) : null;
        if (registered && registered.color) return registered.color;
        return originalJobColor.apply(this, arguments);
      };
    }

    if (window.WNI && typeof window.WNI.jobOffers === 'function') {
      const originalJobOffers = window.WNI.jobOffers;
      window.WNI.jobOffers = function (filter) {
        if (!state.enabled) return originalJobOffers.apply(this, arguments);
        const current = ctx.gameState();
        if (!current || !Array.isArray(window.JOBS)) {
          return originalJobOffers.apply(this, arguments);
        }
        const taken = current.players.map((q) => (q.job ? q.job.id : null)).filter(Boolean);
        const candidates = window.JOBS.filter((j) => !taken.includes(j.id) && (!filter || filter(j)));
        const shuffled = window.RNG && typeof window.RNG.shuffle === 'function'
          ? window.RNG.shuffle(candidates)
          : candidates.slice().sort(() => Math.random() - 0.5);
        return shuffled.slice(0, 4);
      };
    }

    if (window.WNI && typeof window.WNI.judolRun === 'function') {
      const originalJudolRun = window.WNI.judolRun;
      window.WNI.judolRun = async function () {
        const current = ctx.gameState();
        const spinner = current && current.players ? current.players[current.cur] : null;
        const outBefore = spinner ? (spinner.judolOut || 0) : 0;
        const inBefore = spinner ? (spinner.judolIn || 0) : 0;
        inJudolRun = true;
        try {
          return await originalJudolRun.apply(this, arguments);
        } finally {
          inJudolRun = false;
          if (state.enabled && spinner && ctx.isHostOrOffline()) {
            try {
              const spent = (spinner.judolOut || 0) - outBefore;
              const received = (spinner.judolIn || 0) - inBefore;
              if (spent > 0) {
                ctx.emit('onJudolSpin', { playerIdx: spinner.i, spent, received });
              }
            } catch (error) {
              // Never break judol flow because of the mod.
            }
          }
        }
      };
    }

    if (window.WNI && typeof window.WNI.encounter === 'function') {
      const originalEncounter = window.WNI.encounter;
      window.WNI.encounter = async function (player, tileIdx) {
        const result = await originalEncounter.apply(this, arguments);
        if (state.enabled && ctx.isHostOrOffline() && player && !player.dead && !player.crit) {
          try {
            const current = ctx.gameState();
            if (current) {
              ctx.emit('onEncounter', current, player, tileIdx);
            }
          } catch (error) {
            // Never break encounter flow because of the mod.
          }
        }
        return result;
      };
    }

    return true;
  }

  mod.hooks = { install };
})();
