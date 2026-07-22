/* Chế độ Vẽ Từng Bước: hiện nét mẫu từng bước, bé vẽ theo trên cùng khung tranh */
(() => {
  const canvas = document.getElementById('st-canvas');
  const ctx = canvas.getContext('2d');
  const listEl = document.getElementById('steps-list');
  const titleEl = document.getElementById('steps-title');
  const hintEl = document.getElementById('steps-hint-text');
  const nextBtn = document.getElementById('st-next');
  const prevBtn = document.getElementById('st-prev');

  let tut = null, stepIndex = 0;
  let color = '#333333';
  let scale = 1;
  let drawing = false, last = null;
  let ink = null, inkCtx = null;

  const keyOf = t => 'steps:' + t.id;

  /* ----- Menu bài học ----- */
  App.hooks['steps-menu'] = () => {
    listEl.innerHTML = '';
    STEP_TUTORIALS.forEach(t => {
      const stars = Store.starsFor(keyOf(t));
      const card = document.createElement('button');
      card.className = 'pic-card';
      card.innerHTML = `<span class="pic-emoji">${t.emoji}</span>
        <span class="pic-name">${t.name}</span>
        <span class="pic-level level-${t.level}">${['Dễ', 'Vừa', 'Khó'][t.level - 1]} · ${t.steps.length} bước</span>
        <span class="pic-stars">${stars ? '⭐'.repeat(stars) : ''}</span>`;
      card.addEventListener('click', () => {
        Sound.click(); tut = t; stepIndex = 0; App.show('steps');
      });
      listEl.appendChild(card);
    });
  };

  App.hooks['steps'] = () => requestAnimationFrame(setup);

  function setup() {
    if (!tut) return;
    titleEl.textContent = tut.emoji + ' ' + tut.name;
    const wrap = canvas.parentElement;
    const side = Math.min(wrap.clientWidth, wrap.clientHeight) - 16;
    canvas.width = side; canvas.height = side;
    scale = side / 400;
    ink = document.createElement('canvas');
    ink.width = side; ink.height = side;
    inkCtx = ink.getContext('2d');
    inkCtx.lineCap = 'round'; inkCtx.lineJoin = 'round';
    render();
  }

  function render() {
    const step = tut.steps[stepIndex];
    hintEl.textContent = `Bước ${stepIndex + 1}/${tut.steps.length}: ${step.hint}`;
    nextBtn.textContent = stepIndex === tut.steps.length - 1 ? 'Hoàn thành 🎉' : 'Bước tiếp →';
    prevBtn.style.visibility = stepIndex === 0 ? 'hidden' : 'visible';

    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(scale, scale);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // các bước trước: nét mờ nhạt để đối chiếu
    ctx.strokeStyle = '#eee2f5'; ctx.lineWidth = 6;
    for (let i = 0; i < stepIndex; i++)
      tut.steps[i].paths.forEach(d => ctx.stroke(new Path2D(d)));
    // bước hiện tại: nét đứt xanh nổi bật
    ctx.strokeStyle = '#8ec3ff'; ctx.lineWidth = 6;
    ctx.setLineDash([13, 11]);
    step.paths.forEach(d => ctx.stroke(new Path2D(d)));
    ctx.setLineDash([]);
    ctx.restore();
    ctx.drawImage(ink, 0, 0);
  }

  function pos(e) {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (canvas.width / r.width), y: (e.clientY - r.top) * (canvas.height / r.height) };
  }

  canvas.addEventListener('pointerdown', e => {
    e.preventDefault(); drawing = true; last = pos(e);
    inkCtx.beginPath();
    inkCtx.fillStyle = color;
    inkCtx.arc(last.x, last.y, 5 * scale + 2, 0, Math.PI * 2);
    inkCtx.fill();
    render();
  });
  canvas.addEventListener('pointermove', e => {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    inkCtx.strokeStyle = color;
    inkCtx.lineWidth = 10 * scale + 3;
    inkCtx.beginPath(); inkCtx.moveTo(last.x, last.y); inkCtx.lineTo(p.x, p.y); inkCtx.stroke();
    last = p;
    render();
  });
  window.addEventListener('pointerup', () => drawing = false);

  nextBtn.addEventListener('click', () => {
    Sound.click();
    if (stepIndex < tut.steps.length - 1) { stepIndex++; render(); }
    else {
      Store.complete(keyOf(tut), 3);
      App.reward(() => App.show('steps-menu'));
    }
  });
  prevBtn.addEventListener('click', () => {
    Sound.click();
    if (stepIndex > 0) { stepIndex--; render(); }
  });
  document.getElementById('st-clear').addEventListener('click', () => {
    Sound.click();
    inkCtx.clearRect(0, 0, ink.width, ink.height);
    render();
  });

  App.buildPalette(document.getElementById('st-palette'), c => color = c, '#333333');
})();
