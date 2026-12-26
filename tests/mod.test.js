'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'manifest.json');

function loadManifest() {
  return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
}

function createMockElement(tagName, ownerDocument) {
  const listeners = {};
  const classes = new Set();
  const el = {
    tagName: String(tagName || 'DIV').toUpperCase(),
    id: '',
    textContent: '',
    _innerHTML: '',
    style: {},
    children: [],
    classList: {
      add(cls) { classes.add(cls); },
      remove(cls) { classes.delete(cls); },
      contains(cls) { return classes.has(cls); },
      toggle(cls, force) {
        if (force === undefined) {
          if (classes.has(cls)) {
            classes.delete(cls);
            return false;
          }
          classes.add(cls);
          return true;
        }
        if (force) classes.add(cls);
        else classes.delete(cls);
        return !!force;
      }
    },
    addEventListener(event, fn) {
      if (!listeners[event]) listeners[event] = [];
      listeners[event].push(fn);
    },
    click() {
      (listeners.click || []).forEach((fn) => fn({ target: el }));
    },
    appendChild(child) {
      el.children.push(child);
      if (child.id) ownerDocument._byId.set(child.id, child);
      return child;
    },
    querySelector(selector) {
      if (selector.startsWith('#')) {
        const id = selector.slice(1);
        return el._byId.get(id) || ownerDocument._byId.get(id) || null;
      }
      return null;
    },
    _byId: new Map()
  };

  Object.defineProperty(el, 'innerHTML', {
    get() { return el._innerHTML; },
    set(html) {
      el._innerHTML = String(html);
      const idRegex = /id="([^"]+)"/g;
      let match;
      while ((match = idRegex.exec(el._innerHTML)) !== null) {
        const childId = match[1];
        if (!el._byId.has(childId)) {
          const child = createMockElement('div', ownerDocument);
          child.id = childId;
          el._byId.set(childId, child);
          ownerDocument._byId.set(childId, child);
        }
      }
    }
  });

  return el;
}

function createSandbox(options = {}) {
  const manifest = loadManifest();
  const jsFiles = manifest.content_scripts[0].js;

  const byId = new Map();
  const chips = options.chips || [];
  const document = {
    _byId: byId,
    body: null,
    head: null,
    createElement(tag) {
      return createMockElement(tag, document);
    },
    getElementById(id) {
      return byId.get(id) || null;
    },
    querySelectorAll(selector) {
      if (selector === '.pl-job') return chips;
      return [];
    }
  };
  document.body = createMockElement('body', document);
  document.head = createMockElement('head', document);

  if (options.withHud !== false) {
    const hud = createMockElement('div', document);
    hud.id = 'hud';
    byId.set('hud', hud);
  }

  const intervals = [];
  const timeouts = [];
  const observerCalls = [];

  class MockMutationObserver {
    constructor(cb) {
      this.cb = cb;
      observerCalls.push(this);
    }
    observe(target, config) {
      this.lastObserved = { target, config };
    }
    disconnect() {}
  }

  const baseJobs = [
    { id: 'JOB-KREATOR', name: 'Kreator Konten', color: '#111111', entry: 0, salary: 2000000, bpjs: false, desc: 'Base kreator' },
    { id: 'JOB-POLISI', name: 'Polisi', color: '#222222', entry: 0, salary: 2500000, bpjs: true, desc: 'Base polisi' },
    { id: 'JOB-DOKTER', name: 'Dokter', color: '#333333', entry: 0, salary: 4000000, bpjs: true, desc: 'Base dokter' },
    { id: 'JOB-DUKUN', name: 'Dukun', color: '#444444', entry: 0, salary: 2000000, bpjs: false, desc: 'Base dukun' },
    { id: 'JOB-PERAMPOK', name: 'Perampok', color: '#555555', entry: 0, salary: 1500000, bpjs: false, desc: 'Base perampok' },
    { id: 'JOB-PNS', name: 'PNS', color: '#666666', entry: 0, salary: 2200000, bpjs: true, desc: 'Base PNS' }
  ];

  const toasts = [];
  const broadcasts = [];
  const chats = [];
  let isHost = options.isHost !== undefined ? options.isHost : true;
  let inRoom = options.inRoom !== undefined ? options.inRoom : false;

  const Game = {
    state: options.gameState || {
      turn: 1,
      cur: 0,
      players: [],
      props: {}
    }
  };

  const Engine = {
    salaryNow(_current, player) {
      return player && player.job ? player.job.salary : 0;
    },
    payday(_current, player) {
      const sal = player && player.job ? player.job.salary : 0;
      player.cash += sal;
      return sal;
    },
    pay(player, amount) {
      if (amount >= 0) {
        player.cash += amount;
        return { cash: amount, arrears: 0 };
      }
      const need = -amount;
      if (player.cash >= need) {
        player.cash -= need;
        return { cash: -need, arrears: 0 };
      }
      const paid = Math.max(0, player.cash);
      player.cash = 0;
      player.arr = (player.arr || 0) + (need - paid);
      return { cash: -paid, arrears: need - paid };
    },
    hp(player, delta) {
      if (player.crit) return { dead: false };
      player.hp = Math.min(10, Math.max(0, player.hp + delta));
      return { dead: player.hp <= 0 };
    },
    mates(current, a, b) {
      const pa = current.players[a];
      const pb = current.players[b];
      return !!(pa && pb && pa.team != null && pa.team === pb.team);
    }
  };

  const I18N = {
    tm(key, id) {
      return `orig:${key}:${id}`;
    }
  };

  const Net = {
    broadcast(message) {
      broadcasts.push(message);
      return 'broadcast-ok';
    },
    isHost() {
      return isHost;
    },
    inRoom() {
      return inRoom;
    },
    _setHost(v) { isHost = v; },
    _setInRoom(v) { inRoom = v; }
  };

  const UI = {
    toast(msg) {
      toasts.push(msg);
    }
  };

  const CFG = {
    TILE_COUNT: options.tileCount || 30,
    MAX_HP: 10
  };

  let nextJudolOutcome = { spent: 100000, received: 100000, broadcast: false };
  const WNI = {
    LOCAL_PLAYER_ID: 0,
    chatHostIn(playerIndex, text, team) {
      chats.push({ i: playerIndex, x: text, tm: team });
    },
    jobColor(job) {
      return job && job.id && job.id.startsWith('JOB-') ? '#1E4FA3' : '#6F7890';
    },
    jobOffers(filter) {
      const taken = Game.state.players.map((q) => (q.job ? q.job.id : null)).filter(Boolean);
      return sandbox.JOBS.filter((j) => !taken.includes(j.id) && (!filter || filter(j))).slice(0, 3);
    },
    async judolRun() {
      const spinner = Game.state && Game.state.players[Game.state.cur];
      if (!spinner) return;
      if (nextJudolOutcome.spent > 0) {
        spinner.judolOut = (spinner.judolOut || 0) + nextJudolOutcome.spent;
        spinner.judolIn = (spinner.judolIn || 0) + nextJudolOutcome.received;
        if (nextJudolOutcome.broadcast) {
          sandbox.Net.broadcast({ t: 'JUDOL_SPIN', playerIdx: spinner.i });
        }
      }
    },
    async encounter(_player, _tileIdx) {
      return false;
    }
  };

  let randomQueue = [];
  const customMath = Object.create(Math);
  customMath.random = () => {
    if (randomQueue.length > 0) return randomQueue.shift();
    return 0.5;
  };

  const sandbox = {
    console,
    Math: customMath,
    document,
    MutationObserver: MockMutationObserver,
    Game,
    Engine,
    I18N,
    JOBS: baseJobs.slice(),
    Net,
    UI,
    CFG,
    WNI,
    setInterval(fn, ms) {
      const id = intervals.length + 1;
      intervals.push({ id, fn, ms, cleared: false });
      return id;
    },
    clearInterval(id) {
      const entry = intervals.find((item) => item.id === id);
      if (entry) entry.cleared = true;
    },
    setTimeout(fn, ms) {
      const id = timeouts.length + 1;
      timeouts.push({ id, fn, ms, cleared: false });
      return id;
    },
    clearTimeout(id) {
      const entry = timeouts.find((item) => item.id === id);
      if (entry) entry.cleared = true;
    }
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;

  const context = vm.createContext(sandbox);

  function loadScripts() {
    for (const relPath of jsFiles) {
      const absPath = path.join(ROOT, relPath);
      const code = fs.readFileSync(absPath, 'utf8');
      vm.runInContext(code, context, { filename: relPath });
    }
  }

  if (options.autoLoad !== false) {
    loadScripts();
  }

  return {
    sandbox,
    context,
    document,
    Game,
    Engine,
    I18N,
    Net,
    UI,
    CFG,
    WNI,
    setNextJudol(outcome) {
      nextJudolOutcome = { spent: 100000, received: 100000, broadcast: false, ...outcome };
    },
    toasts,
    broadcasts,
    chats,
    intervals,
    timeouts,
    observerCalls,
    loadScripts,
    setNextRolls(...rolls) {
      randomQueue = rolls.map((roll) => (roll - 1) / 6 + 0.01);
    },
    tickWatchers() {
      const watcherInterval = intervals.find((item) => item.ms === 400 && !item.cleared);
      assert.ok(watcherInterval, '400ms watcher interval should be registered');
      watcherInterval.fn();
    }
  };
}

function makePlayer(overrides) {
  return {
    i: 0,
    name: 'P0',
    cash: 5000000,
    arr: 0,
    pos: 0,
    hp: 8,
    dead: false,
    crit: false,
    bk: false,
    done: false,
    jail: 0,
    intern: false,
    judolOut: 0,
    judolIn: 0,
    job: null,
    ...overrides
  };
}

test('1. manifest.json validation, file existence, load order, and Open/Closed compliance', () => {
  const manifest = loadManifest();
  assert.equal(manifest.manifest_version, 3);
  assert.ok(Array.isArray(manifest.content_scripts) && manifest.content_scripts.length >= 1);

  const cs = manifest.content_scripts[0];
  assert.equal(cs.world, 'MAIN');
  assert.equal(cs.run_at, 'document_idle');
  assert.equal(cs.all_frames, true);

  for (const rel of [...(cs.css || []), ...(cs.js || [])]) {
    const abs = path.join(ROOT, rel);
    assert.ok(fs.existsSync(abs), `Declared manifest asset missing on disk: ${rel}`);
  }

  // Verify dependency load order
  const idx = (file) => cs.js.indexOf(file);
  assert.equal(idx('src/core/state.js'), 0);
  assert.ok(idx('src/core/state.js') < idx('src/core/game-api.js'));
  assert.ok(idx('src/core/game-api.js') < idx('src/core/registry.js'));
  assert.ok(idx('src/core/registry.js') < idx('src/core/hooks.js'));
  assert.ok(idx('src/core/registry.js') < idx('src/core/watchers.js'));

  const jobFiles = cs.js.filter((f) => f.startsWith('src/jobs/'));
  assert.equal(jobFiles.length, 6);
  for (const jf of jobFiles) {
    assert.ok(idx('src/core/registry.js') < idx(jf), `${jf} must load after registry.js`);
    assert.ok(idx(jf) < idx('src/main.js'), `${jf} must load before main.js`);
  }
  assert.ok(idx('src/ui/chip-painter.js') < idx('src/main.js'));
  assert.ok(idx('src/ui/panel.js') < idx('src/main.js'));
  assert.equal(idx('src/main.js'), cs.js.length - 1);

  // Open/Closed check: zero hardcoded profession IDs in src/core/, src/ui/, src/main.js
  const forbidden = ['Artis', 'Pengemis', 'Bandar Judol', 'Tukang Gali', 'Tukang Pijat', 'Pecandu Judol'];
  const checkDirs = ['src/core', 'src/ui'];
  const filesToInspect = [path.join(ROOT, 'src/main.js')];
  for (const dir of checkDirs) {
    const absDir = path.join(ROOT, dir);
    for (const entry of fs.readdirSync(absDir)) {
      filesToInspect.push(path.join(absDir, entry));
    }
  }
  for (const file of filesToInspect) {
    const content = fs.readFileSync(file, 'utf8');
    for (const jobId of forbidden) {
      assert.equal(
        content.includes(jobId),
        false,
        `Open/Closed violation: ${path.relative(ROOT, file)} contains hardcoded profession ID "${jobId}"`
      );
    }
  }
});

test('2. Bootstrapping, double-install guard, and __wniModInternal cleanup', () => {
  const env = createSandbox();
  const { sandbox } = env;

  assert.equal(sandbox.__wniModInstalled, true);
  assert.equal(sandbox.__wniModInternal, undefined, 'window.__wniModInternal must be deleted after boot');
  assert.ok(sandbox.__wniMod, 'window.__wniMod must be exposed');
  assert.equal(sandbox.__wniMod.jobs.length, 6);
  assert.equal(sandbox.__wniMod.isEnabled(), false);

  const initialPaydayFn = sandbox.Engine.payday;
  const initialIntervals = env.intervals.length;

  // Re-running all scripts should be a complete no-op due to double-install guard
  env.loadScripts();
  assert.equal(sandbox.__wniMod.jobs.length, 6);
  assert.equal(sandbox.Engine.payday, initialPaydayFn);
  assert.equal(env.intervals.length, initialIntervals);
  assert.equal(sandbox.__wniModInternal, undefined);
});

test('3. Toggle ON/OFF adds/removes 6 plain job objects and disables hooks when OFF', () => {
  const env = createSandbox();
  const { sandbox, Game, Engine, Net } = env;
  const mod = sandbox.__wniMod;
  const baseCount = sandbox.JOBS.length;

  // Disabled state: hooks should not fire
  const artisJob = mod.jobs.find((j) => j.id === 'Artis');
  const bandarJob = mod.jobs.find((j) => j.id === 'Bandar Judol');
  const p0 = makePlayer({ i: 0, cash: 1000000, job: artisJob });
  const p1 = makePlayer({ i: 1, cash: 1000000, job: bandarJob });
  Game.state = {
    turn: 1,
    cur: 0,
    players: [p0, p1],
    props: { a: { owner: 0 }, b: { owner: 0 } }
  };

  assert.equal(Engine.salaryNow(Game.state, p0), 4000000, 'Artis salary bonus must not apply when disabled');
  Engine.payday(Game.state, p0);
  assert.equal(p0.cash, 5000000, 'Artis payday bonus must not apply when disabled');
  Net.broadcast({ t: 'JUDOL_SPIN' });
  assert.equal(p1.cash, 1000000, 'Bandar JUDOL_SPIN must not apply when disabled');

  // Enable mod
  mod.setEnabled(true);
  assert.equal(mod.isEnabled(), true);
  assert.equal(sandbox.JOBS.length, baseCount + 6);

  const addedJobs = sandbox.JOBS.slice(baseCount);
  assert.deepEqual(
    addedJobs.map((j) => j.id),
    ['Artis', 'Pengemis', 'Bandar Judol', 'Tukang Gali', 'Tukang Pijat', 'Pecandu Judol']
  );
  for (const job of addedJobs) {
    assert.deepEqual(
      Object.keys(job).sort(),
      ['bpjs', 'color', 'desc', 'entry', 'id', 'name', 'salary'],
      `Pool job ${job.id} must be a plain object without hooks/config`
    );
  }

  // Now hooks fire
  assert.equal(Engine.salaryNow(Game.state, p0), 4800000);
  Net.broadcast({ t: 'JUDOL_SPIN' });
  assert.equal(p1.cash, 1150000); // 100k + 50k Artis bonus

  // Disable mod
  mod.setEnabled(false);
  assert.equal(mod.isEnabled(), false);
  assert.equal(sandbox.JOBS.length, baseCount);
  assert.equal(Engine.salaryNow(Game.state, p0), 4000000);
  Net.broadcast({ t: 'JUDOL_SPIN' });
  assert.equal(p1.cash, 1150000);
});

test('4. I18N.tm returns name/desc for all 6 jobs and delegates unknown IDs', () => {
  const env = createSandbox();
  const { I18N, sandbox } = env;
  const mod = sandbox.__wniMod;

  for (const job of mod.jobs) {
    assert.equal(I18N.tm('jn', job.id), job.name);
    assert.equal(I18N.tm('jdh', job.id), job.desc);
    assert.equal(I18N.tm('other', job.id), `orig:other:${job.id}`);
  }
  assert.equal(I18N.tm('jn', 'JOB-DOKTER'), 'orig:jn:JOB-DOKTER');
});

test('5. Artis: salaryNow (+400k/prop capped at 6, 0 if intern) & payday (+400k/prop + 600k with JOB-KREATOR, 0 if intern)', () => {
  const env = createSandbox();
  const { sandbox, Game, Engine } = env;
  const mod = sandbox.__wniMod;
  mod.setEnabled(true);

  const artisJob = mod.jobs.find((j) => j.id === 'Artis');
  const kreatorJob = sandbox.JOBS.find((j) => j.id === 'JOB-KREATOR');
  assert.equal(artisJob.entry, 1500000);
  assert.equal(artisJob.salary, 4000000);

  const props = {};
  for (let i = 0; i < 12; i++) {
    props[`p${i}`] = { owner: 0 };
  }

  const artis = makePlayer({ i: 0, cash: 0, job: artisJob, intern: false });
  const kreator = makePlayer({ i: 1, cash: 0, job: kreatorJob, dead: false });
  Game.state = { turn: 1, cur: 0, players: [artis], props };

  // 12 owned properties -> capped at 6 * 400k = 2.4M
  assert.equal(Engine.salaryNow(Game.state, artis), 4000000 + 2400000);
  assert.equal(mod.paydayBonus(Game.state, artis), 2400000);

  // Intern gets 0 property/Kreator bonus in salaryNow, paydayBonus, and payday
  Game.state.players = [artis, kreator];
  artis.intern = true;
  assert.equal(Engine.salaryNow(Game.state, artis), 4000000);
  assert.equal(mod.paydayBonus(Game.state, artis), 0);
  artis.cash = 0;
  Engine.payday(Game.state, artis);
  assert.equal(artis.cash, 4000000);
  artis.intern = false;

  // Payday without Kreator: base 4M + 2.4M property bonus = 6.4M
  Game.state.players = [artis];
  artis.cash = 0;
  Engine.payday(Game.state, artis);
  assert.equal(artis.cash, 4000000 + 2400000);

  // Payday with alive Kreator: extra +600k = 7.0M
  Game.state.players = [artis, kreator];
  artis.cash = 0;
  Engine.payday(Game.state, artis);
  assert.equal(artis.cash, 4000000 + 2400000 + 600000);

  // Dead Kreator does not grant +600k
  kreator.dead = true;
  artis.cash = 0;
  Engine.payday(Game.state, artis);
  assert.equal(artis.cash, 4000000 + 2400000);
});

test('6. Pengemis: tile-pass donation (200k default, 300k BPJS, 0 Perampok, wrap-around at 30 & 40 tiles, ignores self)', () => {
  const env = createSandbox();
  const { sandbox, Game } = env;
  const mod = sandbox.__wniMod;
  mod.setEnabled(true);

  const pengemisJob = mod.jobs.find((j) => j.id === 'Pengemis');
  const pnsJob = sandbox.JOBS.find((j) => j.id === 'JOB-PNS'); // bpjs: true
  const perampokJob = sandbox.JOBS.find((j) => j.id === 'JOB-PERAMPOK');
  const dukunJob = sandbox.JOBS.find((j) => j.id === 'JOB-DUKUN'); // bpjs: false

  const beggar = makePlayer({ i: 0, cash: 1000000, pos: 5, job: pengemisJob });
  const normal = makePlayer({ i: 1, cash: 1000000, pos: 3, job: dukunJob });
  const bpjsPlayer = makePlayer({ i: 2, cash: 1000000, pos: 3, job: pnsJob });
  const robber = makePlayer({ i: 3, cash: 1000000, pos: 3, job: perampokJob });

  Game.state = { turn: 1, cur: 0, players: [beggar, normal, bpjsPlayer, robber], props: {} };

  // First tick initializes lastPositions
  env.tickWatchers();

  // Normal player moves 3 -> 7 (passes 5): pays 200k
  normal.pos = 7;
  // BPJS player moves 3 -> 5 (lands on 5): pays 300k
  bpjsPlayer.pos = 5;
  // Perampok moves 3 -> 8 (passes 5): pays 0
  robber.pos = 8;
  env.tickWatchers();

  assert.equal(normal.cash, 800000);
  assert.equal(bpjsPlayer.cash, 700000);
  assert.equal(robber.cash, 1000000);
  assert.equal(beggar.cash, 1500000);

  // Wrap-around at tile 30: beggar at tile 0, normal moves 28 -> 2 (passes 29, 0, 1, 2)
  beggar.pos = 0;
  normal.pos = 28;
  env.tickWatchers();
  const beggarCashBeforeWrap = beggar.cash;
  normal.pos = 2;
  env.tickWatchers();
  assert.equal(normal.cash, 600000);
  assert.equal(beggar.cash, beggarCashBeforeWrap + 200000);

  // Self movement does not trigger donation
  const cashBeforeSelf = beggar.cash;
  beggar.pos = 3;
  env.tickWatchers();
  assert.equal(beggar.cash, cashBeforeSelf);

  // 40-tile board (tradisional40): beggar at tile 39, mover moves 37 -> 2 (passes 38, 39, 0, 1, 2)
  const env40 = createSandbox({ tileCount: 40 });
  env40.sandbox.__wniMod.setEnabled(true);
  const b40 = makePlayer({ i: 0, cash: 1000000, pos: 39, job: pengemisJob });
  const m40 = makePlayer({ i: 1, cash: 1000000, pos: 37, job: dukunJob });
  env40.Game.state = { turn: 1, cur: 0, players: [b40, m40], props: {} };
  env40.tickWatchers();
  m40.pos = 2;
  env40.tickWatchers();
  assert.equal(m40.cash, 800000);
  assert.equal(b40.cash, 1200000);
});

test('7. Bandar Judol: WNI.judolRun (Solo & Online, no double-count), 100k base / 50k Polisi / +50k Artis, 50% slot loss & 20% slot win cut', async () => {
  const env = createSandbox();
  const { sandbox, Game, Net, WNI } = env;
  const mod = sandbox.__wniMod;
  mod.setEnabled(true);

  const bandarJob = mod.jobs.find((j) => j.id === 'Bandar Judol');
  const artisJob = mod.jobs.find((j) => j.id === 'Artis');
  const polisiJob = sandbox.JOBS.find((j) => j.id === 'JOB-POLISI');
  assert.equal(bandarJob.entry, 1000000);
  assert.equal(bandarJob.salary, 4200000);

  const bandar = makePlayer({ i: 0, cash: 0, job: bandarJob });
  const spinner = makePlayer({ i: 1, cash: 1000000, job: null });
  const polisi = makePlayer({ i: 2, cash: 0, job: polisiJob });
  const artis = makePlayer({ i: 3, cash: 0, job: artisJob });

  // Solo/Hotseat via WNI.judolRun (loss): 100k base + 50% of 80k net loss = 140k
  Net._setInRoom(false);
  Net._setHost(false);
  Game.state = { turn: 1, cur: 1, players: [bandar, spinner], props: {} };
  env.setNextJudol({ spent: 100000, received: 20000, broadcast: false });
  await WNI.judolRun();
  assert.equal(bandar.cash, 140000);

  // Cancelled spin (spent=0): pays nothing
  env.setNextJudol({ spent: 0, received: 0, broadcast: false });
  await WNI.judolRun();
  assert.equal(bandar.cash, 140000);

  // Online Host with broadcast inside judolRun (win 5M jackpot -> net +4.9M): 100k + 20% * 4.9M = 1.08M, no double-count
  Net._setInRoom(true);
  Net._setHost(true);
  bandar.cash = 0;
  env.setNextJudol({ spent: 100000, received: 5000000, broadcast: true });
  await WNI.judolRun();
  assert.equal(bandar.cash, 100000 + 980000);

  // With Polisi (even spin): 50k
  Game.state.players = [bandar, spinner, polisi];
  bandar.cash = 0;
  env.setNextJudol({ spent: 100000, received: 100000, broadcast: true });
  await WNI.judolRun();
  assert.equal(bandar.cash, 50000);

  // With Artis (even spin): 150k
  Game.state.players = [bandar, spinner, artis];
  bandar.cash = 0;
  await WNI.judolRun();
  assert.equal(bandar.cash, 150000);

  // With both Polisi and Artis (even spin): 100k
  Game.state.players = [bandar, spinner, polisi, artis];
  bandar.cash = 0;
  await WNI.judolRun();
  assert.equal(bandar.cash, 100000);

  // Online client (inRoom=true, isHost=false) should not trigger
  Net._setHost(false);
  bandar.cash = 0;
  await WNI.judolRun();
  assert.equal(bandar.cash, 0);

  // Direct Net.broadcast JUDOL_SPIN fallback still works when host outside judolRun
  Net._setHost(true);
  Game.state.players = [bandar];
  Net.broadcast({ t: 'JUDOL_SPIN' });
  assert.equal(bandar.cash, 100000);
  Net.broadcast({ t: 'OTHER_EVENT' });
  assert.equal(bandar.cash, 100000);
});

test('8. Tukang Gali: HP loss (+150k/HP), death (+2M base, +50% Dukun/Perampok, -50% Dokter, 1x both), crit (+500k), ignores self', () => {
  const env = createSandbox();
  const { sandbox, Game } = env;
  const mod = sandbox.__wniMod;
  mod.setEnabled(true);

  const penggaliJob = mod.jobs.find((j) => j.id === 'Tukang Gali');
  const dokterJob = sandbox.JOBS.find((j) => j.id === 'JOB-DOKTER');
  const dukunJob = sandbox.JOBS.find((j) => j.id === 'JOB-DUKUN');
  const perampokJob = sandbox.JOBS.find((j) => j.id === 'JOB-PERAMPOK');
  assert.equal(penggaliJob.salary, 2500000);

  const penggali = makePlayer({ i: 0, cash: 0, hp: 10, job: penggaliJob });
  const v1 = makePlayer({ i: 1, cash: 0, hp: 10 });
  const v2 = makePlayer({ i: 2, cash: 0, hp: 10 });
  const v3 = makePlayer({ i: 3, cash: 0, hp: 10 });
  const v4 = makePlayer({ i: 4, cash: 0, hp: 10 });
  const v5 = makePlayer({ i: 5, cash: 0, hp: 10 });

  // HP loss (+150k/HP), crit (+500k), and death (+2M)
  Game.state = { turn: 1, cur: 0, players: [penggali, v1, v2], props: {} };
  env.tickWatchers(); // init lastDead/lastCrit/lastHp

  v1.hp = 7; // lost 3 HP -> +450k
  env.tickWatchers();
  assert.equal(penggali.cash, 450000);

  v1.hp = 9; // healing does not pay
  env.tickWatchers();
  assert.equal(penggali.cash, 450000);

  penggali.hp = 6; // self HP loss ignored
  env.tickWatchers();
  assert.equal(penggali.cash, 450000);

  v1.crit = true;
  env.tickWatchers();
  assert.equal(penggali.cash, 950000);

  // Repeated tick doesn't double-pay
  env.tickWatchers();
  assert.equal(penggali.cash, 950000);

  v1.dead = true;
  env.tickWatchers();
  assert.equal(penggali.cash, 2950000);

  // With Dukun (+50% => +3M)
  const envDukun = createSandbox();
  envDukun.sandbox.__wniMod.setEnabled(true);
  const pg2 = makePlayer({ i: 0, cash: 0, job: penggaliJob });
  const vicDukun = makePlayer({ i: 1, cash: 0 });
  envDukun.Game.state = { turn: 1, cur: 0, players: [pg2, vicDukun, makePlayer({ i: 2, job: dukunJob })], props: {} };
  envDukun.tickWatchers();
  vicDukun.dead = true;
  envDukun.tickWatchers();
  assert.equal(pg2.cash, 3000000);

  // With Perampok (+50% => +3M)
  const envRobber = createSandbox();
  envRobber.sandbox.__wniMod.setEnabled(true);
  const pg3 = makePlayer({ i: 0, cash: 0, job: penggaliJob });
  const vicRobber = makePlayer({ i: 1, cash: 0 });
  envRobber.Game.state = { turn: 1, cur: 0, players: [pg3, vicRobber, makePlayer({ i: 2, job: perampokJob })], props: {} };
  envRobber.tickWatchers();
  vicRobber.dead = true;
  envRobber.tickWatchers();
  assert.equal(pg3.cash, 3000000);

  // With Dokter (-50% => +1M)
  const envDoc = createSandbox();
  envDoc.sandbox.__wniMod.setEnabled(true);
  const pg4 = makePlayer({ i: 0, cash: 0, job: penggaliJob });
  const vicDoc = makePlayer({ i: 1, cash: 0 });
  envDoc.Game.state = { turn: 1, cur: 0, players: [pg4, vicDoc, makePlayer({ i: 2, job: dokterJob })], props: {} };
  envDoc.tickWatchers();
  vicDoc.dead = true;
  envDoc.tickWatchers();
  assert.equal(pg4.cash, 1000000);

  // With both Dokter and Dukun (1x => +2M)
  const envBoth = createSandbox();
  envBoth.sandbox.__wniMod.setEnabled(true);
  const pg5 = makePlayer({ i: 0, cash: 0, job: penggaliJob });
  const vicBoth = makePlayer({ i: 1, cash: 0 });
  envBoth.Game.state = {
    turn: 1,
    cur: 0,
    players: [pg5, vicBoth, makePlayer({ i: 2, job: dokterJob }), makePlayer({ i: 3, job: dukunJob })],
    props: {}
  };
  envBoth.tickWatchers();
  vicBoth.dead = true;
  envBoth.tickWatchers();
  assert.equal(pg5.cash, 2000000);

  // Ignores self crit and self death
  const envSelf = createSandbox();
  envSelf.sandbox.__wniMod.setEnabled(true);
  const pgSelf = makePlayer({ i: 0, cash: 0, job: penggaliJob });
  envSelf.Game.state = { turn: 1, cur: 0, players: [pgSelf, v3, v4, v5], props: {} };
  envSelf.tickWatchers();
  pgSelf.crit = true;
  envSelf.tickWatchers();
  assert.equal(pgSelf.cash, 0);
  pgSelf.dead = true;
  envSelf.tickWatchers();
  assert.equal(pgSelf.cash, 0);
});

test('9. Tukang Pijat: BPJS, payday (+250k/BPJS opp, +1 HP cap 10), and WNI.encounter massage (+1 HP, Rp150k, skips Perampok, free teammate)', async () => {
  const env = createSandbox();
  const { sandbox, Game, Engine, WNI } = env;
  const mod = sandbox.__wniMod;
  mod.setEnabled(true);

  const pijatJob = mod.jobs.find((j) => j.id === 'Tukang Pijat');
  const pnsJob = sandbox.JOBS.find((j) => j.id === 'JOB-PNS'); // bpjs: true
  const dokterJob = sandbox.JOBS.find((j) => j.id === 'JOB-DOKTER'); // bpjs: true
  const dukunJob = sandbox.JOBS.find((j) => j.id === 'JOB-DUKUN'); // bpjs: false
  const perampokJob = sandbox.JOBS.find((j) => j.id === 'JOB-PERAMPOK');
  assert.equal(pijatJob.entry, 300000);
  assert.equal(pijatJob.salary, 2800000);
  assert.equal(pijatJob.bpjs, true);

  const pijat = makePlayer({ i: 0, name: 'Pijat', cash: 0, hp: 9, pos: 4, team: 0, job: pijatJob });
  const opp1 = makePlayer({ i: 1, name: 'Opp1', cash: 500000, hp: 7, pos: 4, team: 1, job: pnsJob, dead: false });
  const opp2 = makePlayer({ i: 2, name: 'Opp2', cash: 500000, hp: 10, pos: 4, team: 1, job: dokterJob, dead: false });
  const opp3Dead = makePlayer({ i: 3, name: 'Dead', cash: 500000, hp: 5, pos: 4, team: 1, job: pnsJob, dead: true });
  const opp4Robber = makePlayer({ i: 4, name: 'Rob', cash: 500000, hp: 6, pos: 4, team: 1, job: perampokJob, dead: false });
  const mate = makePlayer({ i: 5, name: 'Mate', cash: 0, hp: 6, pos: 4, team: 0, job: dukunJob, dead: false });

  Game.state = { turn: 1, cur: 0, players: [pijat, opp1, opp2, opp3Dead, opp4Robber, mate], props: {} };

  // 2 alive BPJS opponents (opp1, opp2) => +500k on top of 2.8M salary, hp 9 -> 10
  Engine.payday(Game.state, pijat);
  assert.equal(pijat.cash, 2800000 + 500000);
  assert.equal(pijat.hp, 10);

  // Already at max HP (10): stays 10
  Engine.payday(Game.state, pijat);
  assert.equal(pijat.hp, 10);

  // Encounter: Tukang Pijat lands on tile 4 -> heals opp1 (+1 HP, pays 150k) and mate (+1 HP, free!); skips full-HP opp2, dead opp3, Perampok opp4
  pijat.cash = 0;
  await WNI.encounter(pijat, 4);
  assert.equal(opp1.hp, 8);
  assert.equal(opp1.cash, 350000);
  assert.equal(mate.hp, 7);
  assert.equal(mate.cash, 0);
  assert.equal(opp4Robber.hp, 6);
  assert.equal(pijat.cash, 150000);

  // Encounter reverse: opp1 lands on Tukang Pijat's tile -> heals opp1 again
  await WNI.encounter(opp1, 4);
  assert.equal(opp1.hp, 9);
  assert.equal(opp1.cash, 200000);
  assert.equal(pijat.cash, 300000);

  // Crit player does not heal on payday
  pijat.hp = 5;
  pijat.crit = true;
  Engine.payday(Game.state, pijat);
  assert.equal(pijat.hp, 5);
});

test('10. Pecandu Judol: payday, Engine.pay (2x shortfall -> arrears, no cap exploit), turn-start gamble, Bandar 10% cut, Polisi only on turn-start', () => {
  const env = createSandbox();
  const { sandbox, Game, Engine, toasts } = env;
  const mod = sandbox.__wniMod;
  mod.setEnabled(true);

  const pecanduJob = mod.jobs.find((j) => j.id === 'Pecandu Judol');
  const bandarJob = mod.jobs.find((j) => j.id === 'Bandar Judol');
  const polisiJob = sandbox.JOBS.find((j) => j.id === 'JOB-POLISI');

  const pecandu = makePlayer({ i: 0, cash: 1000000, arr: 0, job: pecanduJob });
  const bandar = makePlayer({ i: 1, cash: 0, job: bandarJob });
  const polisi = makePlayer({ i: 2, cash: 0, job: polisiJob });

  Game.state = { turn: 1, cur: 0, players: [pecandu, bandar], props: {} };

  // --- Payday rolls ---
  pecandu.cash = 0;
  env.setNextRolls(2);
  Engine.payday(Game.state, pecandu);
  assert.equal(pecandu.cash, 4400000);

  pecandu.cash = 0;
  env.setNextRolls(3);
  Engine.payday(Game.state, pecandu);
  assert.equal(pecandu.cash, 2200000);

  pecandu.cash = 0;
  bandar.cash = 0;
  env.setNextRolls(6);
  Engine.payday(Game.state, pecandu);
  assert.equal(pecandu.cash, 1100000);
  assert.equal(bandar.cash, 110000);

  // Roll 5-6 on payday WITH Polisi: Polisi NO LONGER neutralizes payday!
  Game.state.players = [pecandu, bandar, polisi];
  pecandu.cash = 0;
  bandar.cash = 0;
  env.setNextRolls(5);
  Engine.payday(Game.state, pecandu);
  assert.equal(pecandu.cash, 1100000);
  assert.equal(bandar.cash, 110000);

  // --- Engine.pay rolls ---
  Game.state.players = [pecandu, bandar];

  pecandu.cash = 1000000;
  Engine.pay(pecandu, 500000);
  assert.equal(pecandu.cash, 1500000);

  pecandu.cash = 1000000;
  env.setNextRolls(1);
  Engine.pay(pecandu, -400000);
  assert.equal(pecandu.cash, 800000);

  pecandu.cash = 1000000;
  env.setNextRolls(4);
  Engine.pay(pecandu, -400000);
  assert.equal(pecandu.cash, 600000);

  // Roll 5-6: 2x payment (-800k), extra loss = 400k -> Bandar gets 10% (40k)
  pecandu.cash = 1000000;
  pecandu.arr = 0;
  bandar.cash = 0;
  env.setNextRolls(5);
  Engine.pay(pecandu, -400000);
  assert.equal(pecandu.cash, 200000);
  assert.equal(pecandu.arr, 0);
  assert.equal(bandar.cash, 40000);

  // Roll 5-6 with insufficient cash (Option 2A): cash 500k, base -400k, 2x = -800k -> cash 0, arrears 300k, extra loss = 400k -> Bandar gets 40k
  pecandu.cash = 500000;
  pecandu.arr = 0;
  bandar.cash = 0;
  env.setNextRolls(6);
  Engine.pay(pecandu, -400000);
  assert.equal(pecandu.cash, 0);
  assert.equal(pecandu.arr, 300000);
  assert.equal(bandar.cash, 40000);

  // Roll 5-6 on Engine.pay WITH Polisi: Polisi NO LONGER neutralizes Engine.pay!
  Game.state.players = [pecandu, bandar, polisi];
  pecandu.cash = 1000000;
  pecandu.arr = 0;
  bandar.cash = 0;
  env.setNextRolls(6);
  Engine.pay(pecandu, -400000);
  assert.equal(pecandu.cash, 200000);
  assert.equal(bandar.cash, 40000);

  // --- Turn-start forced gamble (Rp100k) ---
  Game.state.players = [pecandu, bandar];

  pecandu.cash = 1000000;
  toasts.length = 0;
  Game.state.turn = 2;
  Game.state.cur = 0;
  env.setNextRolls(2);
  env.tickWatchers();
  assert.equal(pecandu.cash, 1100000);
  assert.deepEqual(toasts, ['Kecanduan: menang Rp100 rb']);

  pecandu.cash = 1000000;
  bandar.cash = 0;
  toasts.length = 0;
  Game.state.turn = 3;
  Game.state.cur = 0;
  env.setNextRolls(5);
  env.tickWatchers();
  assert.equal(pecandu.cash, 900000);
  assert.equal(bandar.cash, 10000);
  assert.equal(toasts.length, 1);
  assert.equal(toasts[0], 'Kecanduan: kalah Rp' + (100000).toLocaleString('id-ID'));

  // Roll 5-6 on turn-start WITH Polisi: STILL neutralized!
  Game.state.players = [pecandu, bandar, polisi];
  pecandu.cash = 1000000;
  bandar.cash = 0;
  toasts.length = 0;
  Game.state.turn = 4;
  Game.state.cur = 0;
  env.setNextRolls(6);
  env.tickWatchers();
  assert.equal(pecandu.cash, 1000000);
  assert.equal(bandar.cash, 0);
  assert.deepEqual(toasts, []);
});

test('11. Extensibility: dynamically registering a 7th dummy job works without touching core files', () => {
  const chipEl = { textContent: 'Kang Bakso', style: {} };
  const env = createSandbox({ chips: [chipEl] });
  const { sandbox, Game, Engine, I18N } = env;
  const mod = sandbox.__wniMod;
  mod.setEnabled(true);

  let turnHookFired = 0;
  mod.registerJob({
    id: 'Kang Bakso',
    name: 'Kang Bakso',
    color: '#FF9900',
    entry: 100000,
    salary: 1800000,
    bpjs: false,
    desc: 'Bonus Rp100 rb tiap gajian.',
    hooks: {
      onPayday(ctx, _current, player) {
        ctx.addCash(player, 100000);
      },
      onTurnStart() {
        turnHookFired += 1;
      }
    }
  });

  // Added to window.JOBS as plain object
  const poolJob = sandbox.JOBS.find((j) => j.id === 'Kang Bakso');
  assert.ok(poolJob, '7th job should be added to window.JOBS immediately when enabled');
  assert.deepEqual(Object.keys(poolJob).sort(), ['bpjs', 'color', 'desc', 'entry', 'id', 'name', 'salary']);

  // Translates via I18N.tm
  assert.equal(I18N.tm('jn', 'Kang Bakso'), 'Kang Bakso');
  assert.equal(I18N.tm('jdh', 'Kang Bakso'), 'Bonus Rp100 rb tiap gajian.');

  // Hooks fire
  const vendor = makePlayer({ i: 0, cash: 0, job: poolJob });
  Game.state = { turn: 10, cur: 0, players: [vendor], props: {} };
  Engine.payday(Game.state, vendor);
  assert.equal(vendor.cash, 1900000);

  // Watcher fires turn hook and paints chip color
  env.tickWatchers();
  assert.equal(turnHookFired, 1);
  assert.equal(chipEl.style.background, '#FF9900');

  // Disabling removes the 7th job too
  mod.setEnabled(false);
  assert.equal(sandbox.JOBS.some((j) => j.id === 'Kang Bakso'), false);
});

test('12. WNI.jobColor returns mod colors (for Host HUD & Client job picker packets) and delegates vanilla jobs', () => {
  const { sandbox, WNI } = createSandbox();
  const mod = sandbox.__wniMod;
  mod.setEnabled(true);

  for (const job of mod.jobs) {
    assert.equal(WNI.jobColor({ id: job.id }), job.color, `WNI.jobColor should return color for ${job.id}`);
  }
  assert.equal(WNI.jobColor({ id: 'JOB-POLISI' }), '#1E4FA3');
  assert.equal(WNI.jobColor({ id: 'UNKNOWN-JOB' }), '#6F7890');
  assert.equal(WNI.jobColor(null), '#6F7890');

  // Dynamically registered jobs also get their color immediately
  mod.registerJob({
    id: 'Kang Sate',
    name: 'Kang Sate',
    color: '#D9480F',
    entry: 0,
    salary: 1900000,
    bpjs: false,
    desc: 'Tes warna.'
  });
  assert.equal(WNI.jobColor({ id: 'Kang Sate' }), '#D9480F');
});

test('13. WNI.jobOffers returns 4 cards when enabled (respecting taken & filter) and 3 when disabled', () => {
  const { sandbox, Game, WNI } = createSandbox();
  const mod = sandbox.__wniMod;
  const pnsJob = sandbox.JOBS.find((j) => j.id === 'JOB-PNS');
  Game.state = { turn: 1, cur: 0, players: [makePlayer({ i: 0, job: pnsJob })], props: {} };

  // Disabled: original 3 cards
  const offOffers = WNI.jobOffers();
  assert.equal(offOffers.length, 3);
  assert.equal(offOffers.some((j) => j.id === 'JOB-PNS'), false);

  // Enabled: 4 unique untaken cards
  mod.setEnabled(true);
  const onOffers = WNI.jobOffers();
  assert.equal(onOffers.length, 4);
  assert.equal(new Set(onOffers.map((j) => j.id)).size, 4);
  assert.equal(onOffers.some((j) => j.id === 'JOB-PNS'), false);

  // Respects filter predicate (e.g. starterPick excludes JOB-PERAMPOK)
  const filtered = WNI.jobOffers((j) => j.id !== 'JOB-PERAMPOK');
  assert.equal(filtered.length, 4);
  assert.equal(filtered.some((j) => j.id === 'JOB-PERAMPOK'), false);
});

test('14. Enabling/disabling announces in host chat once (online host only)', () => {
  const env = createSandbox({ isHost: true, inRoom: true });
  const { sandbox, Game, chats } = env;
  const mod = sandbox.__wniMod;

  Game.state = { turn: 1, cur: 0, players: [makePlayer({ i: 0 })], props: {} };

  mod.setEnabled(true);
  assert.equal(chats.length, 1, 'enabling should post exactly one chat line');
  assert.equal(chats[0].i, sandbox.WNI.LOCAL_PLAYER_ID);
  assert.match(chats[0].x, /aktif/i);
  assert.equal(chats[0].tm, false, 'announcement must not be a team-only message');

  mod.setEnabled(false);
  assert.equal(chats.length, 2, 'disabling should post a second chat line');
  assert.match(chats[1].x, /dimatikan/i);

  // Clients never announce (only the host owns the authoritative chat relay).
  const client = createSandbox({ isHost: false, inRoom: true });
  client.Game.state = { turn: 1, cur: 0, players: [makePlayer({ i: 0 })], props: {} };
  client.sandbox.__wniMod.setEnabled(true);
  assert.equal(client.chats.length, 0, 'non-host client must not broadcast a chat line');

  // Solo/hotseat (not in a room) must stay silent.
  const solo = createSandbox({ isHost: true, inRoom: false });
  solo.Game.state = { turn: 1, cur: 0, players: [makePlayer({ i: 0 })], props: {} };
  solo.sandbox.__wniMod.setEnabled(true);
  assert.equal(solo.chats.length, 0, 'offline/solo host must not announce to nobody');
});
