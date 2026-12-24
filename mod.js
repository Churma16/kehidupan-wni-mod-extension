// Kehidupan WNI Mod Profesi
// Adds six professions on top of the base 26. The host adds them to JOBS, so
// every player in an online room can be offered/hold them; clients only show
// the job id as the label, which is why the ids are readable words.
(() => {
  if (window.__wniModInstalled) return;
  window.__wniModInstalled = true;

  const MOD_JOBS = [
    {
      id: 'Artis',
      name: 'Artis',
      color: '#D6336C',
      entry: 800000,
      salary: 3000000,
      bpjs: false,
      desc: 'Gaji +Rp250 rb untuk tiap properti milikmu (maks 9). +Rp400 rb kalau ada Kreator Konten di meja.'
    },
    {
      id: 'Pengemis',
      name: 'Pengemis',
      color: '#7048E8',
      entry: 0,
      salary: 1700000,
      bpjs: false,
      desc: 'Tiap pemain lain yang melewati petakmu wajib donasi Rp200 rb. Pemegang BPJS bayar Rp300 rb; Perampok tidak bayar.'
    },
    {
      id: 'Bandar Judol',
      name: 'Bandar Judol',
      color: '#0B7285',
      entry: 500000,
      salary: 2800000,
      bpjs: false,
      desc: 'Tiap spin Judol di meja kamu dapat Rp100 rb. Ada Polisi: jadi Rp50 rb. Ada Artis: +Rp50 rb.'
    },
    {
      id: 'Penggali',
      name: 'Penggali',
      color: '#495057',
      entry: 0,
      salary: 2000000,
      bpjs: false,
      desc: 'Juru gali kubur: +Rp2 jt tiap pemain lain wafat, +Rp500 rb tiap pemain Kritis. Dukun atau Perampok di meja: +50%. Dokter: -50%.'
    },
    {
      id: 'Tukang Pijat',
      name: 'Tukang Pijat',
      color: '#2F9E63',
      entry: 0,
      salary: 2000000,
      bpjs: false,
      desc: 'Tiap gajian +1 HP (maks 10) dan +Rp150 rb untuk tiap lawan yang punya BPJS.'
    },
    {
      id: 'Pecandu Judol',
      name: 'Pecandu Judol',
      color: '#C92A2A',
      entry: 0,
      salary: 2200000,
      bpjs: false,
      desc: 'Gaji dan semua pembayaran dilempar dadu. Wajib gamble Rp250 rb tiap giliran. Bandar Judol dapat 10% kerugianmu; Polisi menetralkan hasil 5-6.'
    }
  ];

  const BY_ID = {};
  MOD_JOBS.forEach((job) => { BY_ID[job.id] = job; });

  const ARTIS_RATE = 250000;
  const ARTIS_CAP = 9;
  const ARTIS_KREATOR = 400000;
  const PENGEMIS_DONATION = 200000;
  const PENGEMIS_BPJS = 300000;
  const BANDAR_SPIN = 100000;
  const BANDAR_POLISI = 50000;
  const BANDAR_ARTIS = 50000;
  const PENGGALI_DEATH = 2000000;
  const PENGGALI_CRIT = 500000;
  const TERAPIS_BPJS = 150000;
  const PECANDU_BET = 250000;

  const CHIP_COLORS = {};
  MOD_JOBS.forEach((job) => {
    CHIP_COLORS[job.name.replace(/\s+/g, '')] = job.color;
    CHIP_COLORS[job.id] = job.color;
  });

  const state = {
    enabled: false,
    installed: false,
    bootTimer: 0,
    lastTurnKey: null,
    lastPositions: null,
    lastDead: null,
    lastCrit: null,
    watching: false
  };

  function rollD6() {
    return Math.floor(Math.random() * 6) + 1;
  }

  function gameState() {
    return window.Game && Game.state ? Game.state : null;
  }

  function alivePlayers() {
    const current = gameState();
    return current ? current.players.filter((player) => !player.dead) : [];
  }

  function hasJob(jobId) {
    return alivePlayers().some((player) => player.job && player.job.id === jobId);
  }

  function holderOf(jobId) {
    return alivePlayers().find((player) => player.job && player.job.id === jobId) || null;
  }

  function ownedProperties(current, playerIndex) {
    const props = (current && current.props) || {};
    return Object.keys(props).filter((key) => props[key] && props[key].owner === playerIndex).length;
  }

  function otherPlayers(player) {
    return alivePlayers().filter((entry) => entry.i !== player.i);
  }

  function addCash(player, amount) {
    if (!player || !amount) return 0;
    player.cash += amount;
    return amount;
  }

  function takeCash(player, amount) {
    if (!player || amount <= 0) return 0;
    const taken = Math.min(amount, Math.max(0, player.cash));
    player.cash -= taken;
    return taken;
  }

  function policeOnTable() {
    return hasJob('JOB-POLISI');
  }

  function bandarCut(loss) {
    if (!loss) return;
    const bandar = holderOf('Bandar Judol');
    if (!bandar) return;
    addCash(bandar, Math.round(loss * 0.1));
  }

  function paydayArtis(current, player) {
    const own = Math.min(ARTIS_CAP, ownedProperties(current, player.i));
    let bonus = ARTIS_RATE * own;
    if (hasJob('JOB-KREATOR')) bonus += ARTIS_KREATOR;
    addCash(player, bonus);
  }

  function paydayTerapis(player) {
    const customers = otherPlayers(player).filter((entry) => entry.job && entry.job.bpjs);
    addCash(player, TERAPIS_BPJS * customers.length);
    if (!player.dead && !player.crit && player.hp < 10) player.hp += 1;
  }

  function paydayPecandu(current, player, salaryBefore) {
    const roll = rollD6();
    if (roll >= 5 && policeOnTable()) return;
    if (roll <= 2) {
      addCash(player, Math.round(salaryBefore));
    } else if (roll >= 5) {
      const loss = takeCash(player, Math.round(salaryBefore * 0.5));
      bandarCut(loss);
    }
  }

  function penggaliMultiplier() {
    const hasDoctor = hasJob('JOB-DOKTER');
    const hasSource = hasJob('JOB-DUKUN') || hasJob('JOB-PERAMPOK');
    if (hasDoctor && hasSource) return 1;
    if (hasDoctor) return 0.5;
    if (hasSource) return 1.5;
    return 1;
  }

  function payPenggaliDeath(victim) {
    const holder = holderOf('Penggali');
    if (!holder || (victim && holder.i === victim.i)) return;
    addCash(holder, Math.round(PENGGALI_DEATH * penggaliMultiplier()));
  }

  function payPenggaliCrit(victim) {
    const holder = holderOf('Penggali');
    if (!holder || (victim && holder.i === victim.i)) return;
    addCash(holder, PENGGALI_CRIT);
  }

  function payBandarSpin() {
    const bandar = holderOf('Bandar Judol');
    if (!bandar) return;
    let amount = BANDAR_SPIN;
    if (policeOnTable()) amount -= BANDAR_POLISI;
    if (hasJob('Artis')) amount += BANDAR_ARTIS;
    addCash(bandar, Math.max(0, amount));
  }

  function pengemisDonation(payer) {
    if (!payer || !payer.job) return PENGEMIS_DONATION;
    if (payer.job.id === 'JOB-PERAMPOK') return 0;
    if (payer.job.bpjs) return PENGEMIS_BPJS;
    return PENGEMIS_DONATION;
  }

  function paydayBonus(current, player) {
    if (!player || !player.job) return 0;
    switch (player.job.id) {
      case 'Artis':
        return ARTIS_RATE * Math.min(ARTIS_CAP, ownedProperties(current, player.i));
      default:
        return 0;
    }
  }

  function installHooks() {
    if (!window.Engine || !window.I18N || !window.JOBS || !window.Net) return false;
    if (state.installed) return true;
    state.installed = true;

    const originalPayday = Engine.payday;
    Engine.payday = function (current, player) {
      let salaryBefore = 0;
      try {
        salaryBefore = Engine.salaryNow(current, player);
      } catch (error) {
        salaryBefore = player && player.job ? player.job.salary : 0;
      }
      const result = originalPayday.apply(this, arguments);
      try {
        if (player && player.job) {
          if (player.job.id === 'Artis') paydayArtis(current, player);
          else if (player.job.id === 'Tukang Pijat') paydayTerapis(player);
          else if (player.job.id === 'Pecandu Judol') paydayPecandu(current, player, salaryBefore);
        }
      } catch (error) {
        // Never break the turn because of the mod.
      }
      return result;
    };

    const originalPay = Engine.pay;
    Engine.pay = function (player, amount) {
      try {
        if (player && player.job && player.job.id === 'Pecandu Judol' && typeof amount === 'number' && amount < 0) {
          const roll = rollD6();
          let multiplier = 1;
          if (roll <= 2) multiplier = 0.5;
          else if (roll >= 5) multiplier = 2;
          if (roll >= 5 && policeOnTable()) multiplier = 1;
          const basePaid = Math.max(0, -amount);
          let adjusted = Math.round(amount * multiplier);
          adjusted = Math.max(adjusted, -Math.max(0, player.cash));
          const before = player.cash;
          const result = originalPay.call(this, player, adjusted);
          const paid = Math.max(0, before - player.cash);
          if (multiplier === 2) bandarCut(Math.max(0, paid - basePaid));
          return result;
        }
      } catch (error) {
        // Fall through to the original payment.
      }
      return originalPay.apply(this, arguments);
    };

    const originalBroadcast = Net.broadcast;
    Net.broadcast = function (message) {
      try {
        if (message && message.t === 'JUDOL_SPIN' && Net.isHost()) payBandarSpin();
      } catch (error) {
        // Never break networking because of the mod.
      }
      return originalBroadcast.apply(this, arguments);
    };

    const originalSalaryNow = Engine.salaryNow;
    Engine.salaryNow = function (current, player) {
      const salary = originalSalaryNow.apply(this, arguments);
      if (player && player.job && player.job.id === 'Artis' && !player.intern) {
        return salary + ARTIS_RATE * Math.min(ARTIS_CAP, ownedProperties(current, player.i));
      }
      return salary;
    };

    const originalTranslate = I18N.tm;
    I18N.tm = function (key, id) {
      const job = BY_ID[id];
      if (job) {
        if (key === 'jn') return job.name;
        if (key === 'jdh') return job.desc;
      }
      return originalTranslate.apply(this, arguments);
    };

    return true;
  }

  function addJobs() {
    if (!window.JOBS) return;
    const pool = window.JOBS;
    MOD_JOBS.forEach((job) => {
      if (!pool.some((existing) => existing.id === job.id)) pool.push(job);
    });
  }

  function removeJobs() {
    if (!window.JOBS) return;
    const pool = window.JOBS;
    for (let index = pool.length - 1; index >= 0; index--) {
      if (BY_ID[pool[index].id]) pool.splice(index, 1);
    }
  }

  function setEnabled(next) {
    state.enabled = next;
    if (next) {
      installHooks();
      addJobs();
    } else {
      removeJobs();
    }
    render();
  }

  function watchTurn() {
    const current = gameState();
    if (!current) return;
    const key = String(current.turn) + ':' + String(current.cur);
    if (state.lastTurnKey === key) return;
    state.lastTurnKey = key;
    const player = current.players[current.cur];
    if (!player || !player.job || player.job.id !== 'Pecandu Judol' || player.dead) return;
    if (window.Net && Net.inRoom && Net.inRoom() && !Net.isHost()) return;
    const roll = rollD6();
    if (roll >= 5 && policeOnTable()) return;
    if (roll <= 2) {
      addCash(player, PECANDU_BET);
      if (window.UI && UI.toast) UI.toast('Kecanduan: menang Rp250 rb');
    } else if (roll >= 5) {
      const loss = takeCash(player, PECANDU_BET);
      bandarCut(loss);
      if (window.UI && UI.toast) UI.toast('Kecanduan: kalah Rp' + loss.toLocaleString('id-ID'));
    }
  }

  function watchPengemis() {
    const current = gameState();
    if (!current) return;
    const beggar = holderOf('Pengemis');
    const positions = current.players.map((player) => player.pos);
    if (!state.lastPositions) {
      state.lastPositions = positions;
      return;
    }
    current.players.forEach((player, index) => {
      const previous = state.lastPositions[index];
      if (previous == null || player.pos === previous) return;
      let delta = player.pos - previous;
      if (delta < 0) delta += 30;
      if (delta >= 1 && delta <= 12 && beggar && beggar.i !== player.i) {
        for (let step = 1; step <= delta; step++) {
          const tile = (previous + step) % 30;
          if (tile === beggar.pos) {
            const amount = pengemisDonation(player);
            const paid = takeCash(player, amount);
            addCash(beggar, paid);
            break;
          }
        }
      }
      state.lastPositions[index] = player.pos;
    });
  }

  function watchStatus() {
    const current = gameState();
    if (!current) return;
    const dead = current.players.map((player) => !!player.dead);
    const crit = current.players.map((player) => !!player.crit);
    if (!state.lastDead) {
      state.lastDead = dead;
      state.lastCrit = crit;
      return;
    }
    current.players.forEach((player, index) => {
      if (player.dead && !state.lastDead[index]) payPenggaliDeath(player);
      else if (player.crit && !state.lastCrit[index] && !player.dead) payPenggaliCrit(player);
    });
    state.lastDead = dead;
    state.lastCrit = crit;
  }

  const style = document.createElement('style');
  style.id = 'wni-mod-style';
  style.textContent = [
    '#wni-mod-root{position:fixed;top:86px;left:18px;z-index:2147482900;pointer-events:none;font-family:"M PLUS Rounded 1c",system-ui,sans-serif}',
    '#wni-mod-panel{width:258px;background:#eafaf0;border:3px solid #101828;border-radius:16px;box-shadow:6px 6px 0 #101828;pointer-events:auto;color:#101828;overflow:hidden}',
    '#wni-mod-head{display:flex;align-items:center;gap:7px;padding:8px 10px;background:#7ee2a8;border-bottom:3px solid #101828;user-select:none}',
    '#wni-mod-head b{font-size:12px;letter-spacing:.08em}',
    '#wni-mod-tag{font-size:9px;font-weight:900;letter-spacing:.1em;background:#101828;color:#7ee2a8;padding:2px 6px;border-radius:6px}',
    '#wni-mod-min{margin-left:auto;width:22px;height:22px;padding:0;font-size:14px;line-height:1}',
    '#wni-mod-body{padding:9px;display:flex;flex-direction:column;gap:8px;max-height:62vh;overflow:auto}',
    '#wni-mod-panel button{font:inherit;font-weight:900;font-size:12px;color:#101828;background:#fff;border:2px solid #101828;border-radius:10px;box-shadow:2px 2px 0 #101828;padding:6px 8px;cursor:pointer}',
    '#wni-mod-panel button:active{transform:translate(2px,2px);box-shadow:none}',
    '#wni-mod-panel button.on{background:#2f9e63;color:#fff}',
    '#wni-mod-list{font-size:10px;font-weight:700;color:#3f4a5f;line-height:1.5}',
    '#wni-mod-list b{color:#101828}',
    '#wni-mod-note{font-size:9px;font-weight:700;color:#6b7688;line-height:1.35}',
    '#wni-mod-status{font-size:10px;font-weight:800;color:#3f4a5f;text-align:center}'
  ].join('\n');

  let root = null;
  let toggleButton = null;
  let tag = null;
  let status = null;
  let chipObserver = null;

  function paintJobChips() {
    document.querySelectorAll('.pl-job').forEach((chip) => {
      const key = (chip.textContent || '').replace(/\s+/g, '');
      const color = CHIP_COLORS[key];
      if (color) chip.style.background = color;
    });
  }

  function ensureChipWatcher() {
    if (chipObserver) {
      paintJobChips();
      return;
    }
    const hud = document.getElementById('hud');
    const me = document.getElementById('me');
    if (!hud && !me) return;
    chipObserver = new MutationObserver(paintJobChips);
    [hud, me].forEach((box) => {
      if (box) chipObserver.observe(box, { childList: true, subtree: true });
    });
    paintJobChips();
  }

  function buildPanel() {
    const element = document.createElement('div');
    element.id = 'wni-mod-root';
    element.innerHTML =
      '<div id="wni-mod-panel">' +
        '<div id="wni-mod-head"><b>MOD PROFESI</b><span id="wni-mod-tag">OFF</span><button id="wni-mod-min" title="Sembunyikan">&minus;</button></div>' +
        '<div id="wni-mod-body">' +
          '<button id="wni-mod-toggle">AKTIFKAN PROFESI+</button>' +
          '<div id="wni-mod-list"></div>' +
          '<div id="wni-mod-status">Menunggu game...</div>' +
          '<div id="wni-mod-note">Host cukup punya mod ini. Pemain lain tidak perlu memasang apa pun; nama profesi tampil dari id.</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(element);
    root = element;
    toggleButton = element.querySelector('#wni-mod-toggle');
    tag = element.querySelector('#wni-mod-tag');
    status = element.querySelector('#wni-mod-status');

    element.querySelector('#wni-mod-min').addEventListener('click', () => {
      const body = element.querySelector('#wni-mod-body');
      body.style.display = body.style.display === 'none' ? '' : 'none';
    });

    toggleButton.addEventListener('click', () => {
      if (!window.Game || !Game.state) return;
      setEnabled(!state.enabled);
    });

    const list = element.querySelector('#wni-mod-list');
    list.innerHTML = MOD_JOBS.map((job) =>
      '<div><b>' + job.name + '</b> - gaji ' + Math.round(job.salary / 1e6 * 10) / 10 + ' jt, masuk ' +
      (job.entry ? Math.round(job.entry / 1e6 * 10) / 10 + ' jt' : 'gratis') + '</div>'
    ).join('');
  }

  function render() {
    if (!toggleButton) return;
    ensureChipWatcher();
    toggleButton.textContent = state.enabled ? 'MATIKAN PROFESI+' : 'AKTIFKAN PROFESI+';
    toggleButton.classList.toggle('on', state.enabled);
    tag.textContent = state.enabled ? 'ON' : 'OFF';
    if (window.Net) {
      const online = Net.inRoom && Net.inRoom();
      status.textContent = online ? (Net.isHost() ? 'Online: host' : 'Online: klien (host yang mengatur)') : 'Solo / hotseat';
    }
  }

  function startWatchers() {
    if (state.watching) return;
    state.watching = true;
    setInterval(() => {
      if (!window.Game || !Game.state) return;
      if (!state.enabled) return;
      if (window.Net && Net.inRoom && Net.inRoom() && !Net.isHost()) return;
      try {
        watchTurn();
      } catch (error) {
        // ignore
      }
      try {
        watchPengemis();
      } catch (error) {
        // ignore
      }
      try {
        watchStatus();
      } catch (error) {
        // ignore
      }
      paintJobChips();
    }, 400);
  }

  function boot() {
    const ready = window.Game && window.Engine && window.I18N && window.JOBS && window.Net && document.body;
    if (!ready) {
      state.bootTimer = setTimeout(boot, 500);
      return;
    }
    buildPanel();
    installHooks();
    render();
    startWatchers();
    setInterval(render, 1200);
  }

  window.__wniMod = {
    jobs: MOD_JOBS,
    isEnabled: () => state.enabled,
    setEnabled,
    paydayBonus,
    hasJob,
    holderOf,
    rollD6,
    debug: {
      paydayArtis,
      paydayTerapis,
      paydayPecandu,
      payPenggaliDeath,
      payPenggaliCrit,
      payBandarSpin,
      pengemisDonation,
      watchTurn,
      watchPengemis,
      watchStatus
    }
  };

  document.head.appendChild(style);
  boot();
})();
