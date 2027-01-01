(() => {
  const tabs = document.querySelector('.real-tabs');
  const panel = document.getElementById('real-panel');
  const players = ['main', 'global'].map(view => document.getElementById(`real-${view}`));
  const error = document.getElementById('real-error');
  let active = null;
  let position = 0;

  function select(index) {
    players.forEach(player => player.pause());
    active = null;
    position = 0;
    error.hidden = true;
    const run = REAL_RUNS[index];
    document.getElementById('real-title').textContent = run.title;
    document.getElementById('real-caption').textContent = run.caption;
    panel.setAttribute('aria-labelledby', `real-tab-${run.id}`);
    ['main', 'global'].forEach((view, i) => {
      const base = `static/videos/real_demo${run.id}_${view}`;
      players[i].poster = `${base}.jpg`;
      players[i].src = `${base}.mp4?v=2`;
      players[i].load();
    });
    [...tabs.children].forEach((button, i) => {
      button.setAttribute('aria-selected', String(i === index));
      button.tabIndex = i === index ? 0 : -1;
    });
  }

  REAL_RUNS.forEach((run, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = `real-tab-${run.id}`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', 'real-panel');
    button.textContent = run.label;
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', event => {
      let target;
      if (event.key === 'ArrowRight') target = (index + 1) % REAL_RUNS.length;
      if (event.key === 'ArrowLeft') target = (index + REAL_RUNS.length - 1) % REAL_RUNS.length;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = REAL_RUNS.length - 1;
      if (target === undefined) return;
      event.preventDefault();
      select(target);
      tabs.children[target].focus();
    });
    tabs.append(button);
  });

  players.forEach(player => {
    player.addEventListener('play', () => {
      if (active && active !== player) {
        position = active.currentTime;
        active.pause();
        player.currentTime = position;
      }
      active = player;
    });
    player.addEventListener('error', () => { error.hidden = false; });
  });
  document.querySelector('.earlier-runs').addEventListener('toggle', event => {
    if (!event.target.open) event.target.querySelectorAll('video').forEach(player => player.pause());
  });
  select(2);
})();
