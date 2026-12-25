// Floating control panel UI for toggling extra professions.
(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const { state, ctx, registry } = mod;

  let root = null;
  let toggleButton = null;
  let tag = null;
  let status = null;

  function buildPanel(onToggle) {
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
      if (!ctx.gameState()) return;
      if (typeof onToggle === 'function') {
        onToggle(!state.enabled);
      }
    });

    const list = element.querySelector('#wni-mod-list');
    list.innerHTML = registry.getAll().map((job) =>
      '<div><b>' + job.name + '</b> - gaji ' + Math.round(job.salary / 1e6 * 10) / 10 + ' jt, masuk ' +
      (job.entry ? Math.round(job.entry / 1e6 * 10) / 10 + ' jt' : 'gratis') + '</div>'
    ).join('');
  }

  function render() {
    if (!toggleButton) return;
    if (mod.ui && typeof mod.ui.ensureChipWatcher === 'function') {
      mod.ui.ensureChipWatcher();
    }
    toggleButton.textContent = state.enabled ? 'MATIKAN PROFESI+' : 'AKTIFKAN PROFESI+';
    toggleButton.classList.toggle('on', state.enabled);
    tag.textContent = state.enabled ? 'ON' : 'OFF';
    if (window.Net) {
      const online = window.Net.inRoom && window.Net.inRoom();
      status.textContent = online
        ? (window.Net.isHost() ? 'Online: host' : 'Online: klien (host yang mengatur)')
        : 'Solo / hotseat';
    }
  }

  mod.ui = mod.ui || {};
  mod.ui.buildPanel = buildPanel;
  mod.ui.render = render;
})();
