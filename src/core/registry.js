// Profession registry and hook dispatcher (Open/Closed core).
(() => {
  const mod = window.__wniModInternal;
  if (!mod) return;

  const jobs = [];
  const plainJobs = [];
  const byId = {};
  const chipColors = {};

  function toPlainJob(jobDef) {
    return {
      id: jobDef.id,
      name: jobDef.name,
      color: jobDef.color,
      entry: jobDef.entry,
      salary: jobDef.salary,
      bpjs: !!jobDef.bpjs,
      desc: jobDef.desc
    };
  }

  function registerJob(jobDef) {
    if (!jobDef || !jobDef.id || byId[jobDef.id]) return;
    const plain = toPlainJob(jobDef);
    jobs.push(jobDef);
    plainJobs.push(plain);
    byId[jobDef.id] = jobDef;

    if (jobDef.color) {
      if (jobDef.name) chipColors[jobDef.name.replace(/\s+/g, '')] = jobDef.color;
      chipColors[jobDef.id] = jobDef.color;
    }

    if (mod.state.enabled && window.JOBS) {
      const pool = window.JOBS;
      if (!pool.some((existing) => existing.id === plain.id)) {
        pool.push(plain);
      }
    }
  }

  function getAll() {
    return jobs.slice();
  }

  function getPlainJobs() {
    return plainJobs;
  }

  function getById(id) {
    return byId[id] || null;
  }

  function getChipColor(key) {
    return chipColors[key] || null;
  }

  function addJobsToPool() {
    if (!window.JOBS) return;
    const pool = window.JOBS;
    plainJobs.forEach((job) => {
      if (!pool.some((existing) => existing.id === job.id)) {
        pool.push(job);
      }
    });
  }

  function removeJobsFromPool() {
    if (!window.JOBS) return;
    const pool = window.JOBS;
    for (let index = pool.length - 1; index >= 0; index--) {
      if (byId[pool[index].id]) {
        pool.splice(index, 1);
      }
    }
  }

  function emit(hookName, ...args) {
    for (let i = 0; i < jobs.length; i++) {
      const job = jobs[i];
      if (!job.hooks || typeof job.hooks[hookName] !== 'function') continue;
      try {
        job.hooks[hookName](mod.ctx, ...args);
      } catch (error) {
        // Isolate individual job hook failures so other jobs and game flow continue.
      }
    }
  }

  function invokeForPlayer(player, hookName, ...args) {
    if (!player || !player.job || !player.job.id) return undefined;
    const job = byId[player.job.id];
    if (!job || !job.hooks || typeof job.hooks[hookName] !== 'function') return undefined;
    try {
      return job.hooks[hookName](mod.ctx, ...args);
    } catch (error) {
      return undefined;
    }
  }

  mod.registry = {
    register: registerJob,
    getAll,
    getPlainJobs,
    getById,
    getChipColor,
    addJobsToPool,
    removeJobsFromPool,
    emit,
    invokeForPlayer
  };

  mod.registerJob = registerJob;
  mod.ctx.emit = emit;
})();
