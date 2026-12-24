// Kehidupan WNI Mod Profesi
// Adds five professions on top of the base 26. The host adds them to JOBS, so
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
      desc: 'Gaji +Rp300rb untuk tiap properti yang kamu miliki (maksimal 9 properti).'
    },
    {
      id: 'Bankir',
      name: 'Bankir',
      color: '#1C7ED6',
      entry: 1000000,
      salary: 2500000,
      bpjs: false,
      desc: 'Bunga 2% dari saldo kas setiap gajian (maksimal Rp3jt).'
    },
    {
      id: 'Pemulung',
      name: 'Pemulung',
      color: '#8A5A2B',
      entry: 0,
      salary: 1800000,
      bpjs: false,
      desc: 'Bonus Rp250rb setiap kali melewati Tanggal 1.'
    },
    {
      id: 'Kurir',
      name: 'Kurir',
      color: '#E8590C',
      entry: 150000,
      salary: 2600000,
      bpjs: false,
      desc: 'Tidak ada bonus khusus; gaji tetap di atas rata-rata.'
    },
    {
      id: 'Guru',
      name: 'Guru',
      color: '#2F9E63',
      entry: 250000,
      salary: 2400000,
      bpjs: false,
      desc: 'Tidak ada bonus khusus; biaya masuk rendah.'
    }
  ];

  const BY_ID = {};
  MOD_JOBS.forEach((job) => { BY_ID[job.id] = job; });

  // The HUD paints job chips with its own vanilla palette and falls back to a
  // grey "no job" colour for unknown ids. Repaint our chips after every HUD
  // render so modded jobs look like the original ones.
  const CHIP_COLORS = {};
  MOD_JOBS.forEach((job) => {
    CHIP_COLORS[job.name.replace(/\s+/g, '')] = job.color;
    CHIP_COLORS[job.id] = job.color;
  });

  function paintJobChips() {
    document.querySelectorAll('.pl-job').forEach((chip) => {
      const key = (chip.textContent || '').replace(/\s+/g, '');
      const color = CHIP_COLORS[key];
      if (color) chip.style.background = color;
    });
  }

  let chipObserver = null;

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

  const ARTIS_RATE = 300000;
  const ARTIS_CAP = 9;
  const BANKIR_RATE = 0.02;
  const BANKIR_CAP = 3000000;
  const PEMULUNG_BONUS = 250000;

  const state = {
    enabled: false,
    installed: false,
    bootTimer: 0
  };

  function ownedProperties(gameState, playerIndex) {
    const props = (gameState && gameState.props) || {};
    return Object.keys(props).filter((key) => props[key] && props[key].owner === playerIndex).length;
  }

  function paydayBonus(gameState, player) {
    if (!player || !player.job) return 0;
    switch (player.job.id) {
      case 'Artis':
        return ARTIS_RATE * Math.min(ARTIS_CAP, ownedProperties(gameState, player.i));
      case 'Bankir':
        return Math.min(BANKIR_CAP, Math.floor((player.cash || 0) * BANKIR_RATE));
      case 'Pemulung':
        return PEMULUNG_BONUS;
      default:
        return 0;
    }
  }

  function installHooks() {
    if (!window.Engine || !window.I18N || !window.JOBS) return false;
    if (state.installed) return true;
    state.installed = true;

    const originalPayday = Engine.payday;
    Engine.payday = function (gameState, player) {
      const result = originalPayday.apply(this, arguments);
      try {
        const bonus = paydayBonus(gameState, player);
        if (bonus > 0) player.cash += bonus;
      } catch (error) {
        // Never break the turn because of the mod.
      }
      return result;
    };

    const originalSalaryNow = Engine.salaryNow;
    Engine.salaryNow = function (gameState, player) {
      const salary = originalSalaryNow.apply(this, arguments);
      if (player && player.job && player.job.id === 'Artis' && !player.intern) {
        return salary + ARTIS_RATE * Math.min(ARTIS_CAP, ownedProperties(gameState, player.i));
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

  const style = document.createElement('style');
  style.id = 'wni-mod-style';
  style.textContent = [
    '#wni-mod-root{position:fixed;top:86px;left:18px;z-index:2147482900;pointer-events:none;font-family:"M PLUS Rounded 1c",system-ui,sans-serif}',
    '#wni-mod-panel{width:250px;background:#eafaf0;border:3px solid #101828;border-radius:16px;box-shadow:6px 6px 0 #101828;pointer-events:auto;color:#101828;overflow:hidden}',
    '#wni-mod-head{display:flex;align-items:center;gap:7px;padding:8px 10px;background:#7ee2a8;border-bottom:3px solid #101828;user-select:none}',
    '#wni-mod-head b{font-size:12px;letter-spacing:.08em}',
    '#wni-mod-tag{font-size:9px;font-weight:900;letter-spacing:.1em;background:#101828;color:#7ee2a8;padding:2px 6px;border-radius:6px}',
    '#wni-mod-min{margin-left:auto;width:22px;height:22px;padding:0;font-size:14px;line-height:1}',
    '#wni-mod-body{padding:9px;display:flex;flex-direction:column;gap:8px;max-height:60vh;overflow:auto}',
    '#wni-mod-panel button{font:inherit;font-weight:900;font-size:12px;color:#101828;background:#fff;border:2px solid #101828;border-radius:10px;box-shadow:2px 2px 0 #101828;padding:6px 8px;cursor:pointer}',
    '#wni-mod-panel button:active{transform:translate(2px,2px);box-shadow:none}',
    '#wni-mod-panel button.on{background:#2f9e63;color:#fff}',
    '#wni-mod-list{font-size:10px;font-weight:700;color:#3f4a5f;line-height:1.5}',
    '#wni-mod-list b{color:#101828}',
    '#wni-mod-note{font-size:9px;font-weight:700;color:#6b7688;line-height:1.35}',
    '#wni-mod-status{font-size:10px;font-weight:800;color:#3f4a5f;text-align:center}'
  ].join('\n');

  let root = null;
  let panel = null;
  let toggleButton = null;
  let tag = null;
  let status = null;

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
    panel = element.querySelector('#wni-mod-panel');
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
    list.innerHTML = MOD_JOBS.map((job) => '<div><b>' + job.name + '</b> - gaji ' + Math.round(job.salary / 1e6 * 10) / 10 + ' jt, masuk ' + (job.entry ? Math.round(job.entry / 1e6 * 10) / 10 + ' jt' : 'gratis') + '</div>').join('');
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

  function boot() {
    const ready = window.Game && window.Engine && window.I18N && window.JOBS && document.body;
    if (!ready) {
      state.bootTimer = setTimeout(boot, 500);
      return;
    }
    buildPanel();
    installHooks();
    render();
    setInterval(render, 1200);
  }

  window.__wniMod = {
    jobs: MOD_JOBS,
    isEnabled: () => state.enabled,
    setEnabled,
    paydayBonus
  };

  document.head.appendChild(style);
  boot();
})();
