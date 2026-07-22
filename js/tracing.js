/* Chế độ Tập Đồ Nét: đồ theo nét đứt, chấm điểm bằng độ phủ nét vẽ */
(() => {
  const canvas = document.getElementById('tr-canvas');
  const ctx = canvas.getContext('2d');
  const listEl = document.getElementById('tracing-list');
  const titleEl = document.getElementById('tracing-title');

  let cat = null, itemIndex = 0;
  let color = '#3f8ef7';
  let scale = 1;
  let drawing = false, last = null;
  let ink = null, inkCtx = null; // lớp riêng ghi nét của bé để chấm điểm
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const keyOf = item => 'tracing:' + item.id;

  /* ----- Menu 3 nhóm ----- */
  App.hooks['tracing-menu'] = () => {
    listEl.innerHTML = '';
    TRACING_CATEGORIES.forEach(c => {
      const done = c.items.filter(i => Store.isDone(keyOf(i))).length;
      const card = document.createElement('button');
      card.className = 'theme-card';
      card.style.background = c.color;
      card.innerHTML = `<span class="theme-icon">${c.icon}</span>
        <span class="theme-info">
          <span class="theme-name">${c.name} <small>(Cấp ${c.level})</small></span><br>
          <span class="theme-progress">Đã xong ${done}/${c.items.length} ${done === c.items.length ? '🏆' : ''}</span>
        </span>`;
      card.addEventListener('click', () => {
        Sound.click();
        cat = c;
        itemIndex = c.items.findIndex(i => !Store.isDone(keyOf(i)));
        if (itemIndex < 0) itemIndex = 0;
        App.show('tracing');
      });
      listEl.appendChild(card);
    });
  };

  App.hooks['tracing'] = () => requestAnimationFrame(setup);

  function setup() {
    if (!cat) return;
    const item = cat.items[itemIndex];
    titleEl.textContent = `${item.name} (${itemIndex + 1}/${cat.items.length})`;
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
    const item = cat.items[itemIndex];
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.scale(scale, scale);
    // dải mờ rộng làm "đường ray" cho bé
    ctx.strokeStyle = '#e3efff'; ctx.lineWidth = 34;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    item.paths.forEach(d => ctx.stroke(new Path2D(d)));
    // nét đứt hướng dẫn
    ctx.strokeStyle = '#9db9e8'; ctx.lineWidth = 5;
    ctx.setLineDash([14, 12]);
    item.paths.forEach(d => ctx.stroke(new Path2D(d)));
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
    inkCtx.arc(last.x, last.y, 7 * scale + 2, 0, Math.PI * 2);
    inkCtx.fill();
    render();
  });
  canvas.addEventListener('pointermove', e => {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    inkCtx.strokeStyle = color;
    inkCtx.lineWidth = 14 * scale + 4;
    inkCtx.beginPath(); inkCtx.moveTo(last.x, last.y); inkCtx.lineTo(p.x, p.y); inkCtx.stroke();
    last = p;
    render();
  });
  window.addEventListener('pointerup', () => drawing = false);

  /* ----- Chấm điểm: lấy mẫu điểm dọc nét chuẩn, xem bé đã vẽ gần đó chưa ----- */
  function score() {
    const item = cat.items[itemIndex];
    const img = inkCtx.getImageData(0, 0, ink.width, ink.height).data;
    const w = ink.width, h = ink.height;
    const drawnNear = (x, y, r) => {
      for (let dy = -r; dy <= r; dy += 5) {
        for (let dx = -r; dx <= r; dx += 5) {
          const px = Math.round(x + dx), py = Math.round(y + dy);
          if (px < 0 || py < 0 || px >= w || py >= h) continue;
          if (img[(py * w + px) * 4 + 3] > 40) return true;
        }
      }
      return false;
    };
    let total = 0, covered = 0;
    item.paths.forEach(d => {
      const el = document.createElementNS(SVG_NS, 'path');
      el.setAttribute('d', d);
      const len = el.getTotalLength();
      for (let t = 0; t <= len; t += 12) {
        const pt = el.getPointAtLength(t);
        total++;
        if (drawnNear(pt.x * scale, pt.y * scale, Math.max(14, 20 * scale))) covered++;
      }
    });
    return total ? covered / total : 0;
  }

  document.getElementById('tr-done').addEventListener('click', () => {
    const item = cat.items[itemIndex];
    const c = score();
    if (c >= 0.35) {
      const stars = c >= 0.8 ? 3 : (c >= 0.55 ? 2 : 1);
      Store.complete(keyOf(item), stars);
      App.reward(() => {
        if (itemIndex < cat.items.length - 1) { itemIndex++; setup(); }
        else App.show('tracing-menu');
      });
    } else {
      Sound.tryAgain();
      titleEl.textContent = 'Đồ theo nét đứt nhé! 💪';
      setTimeout(() => titleEl.textContent = `${item.name} (${itemIndex + 1}/${cat.items.length})`, 1600);
    }
  });

  document.getElementById('tr-retry').addEventListener('click', () => { Sound.click(); setup(); });

  App.buildPalette(document.getElementById('tr-palette'), c => color = c, '#3f8ef7');
})();
