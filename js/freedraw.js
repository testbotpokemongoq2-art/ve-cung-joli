/* Vẽ Tự Do: 5 loại cọ, nền tranh, Nét Vẽ Thần Kỳ, lưu vào Album */
(() => {
  const canvas = document.getElementById('fd-canvas');   // lớp nét vẽ (trong suốt)
  const ctx = canvas.getContext('2d');
  const bgCanvas = document.getElementById('fd-bg');     // lớp nền tranh
  const bgCtx = bgCanvas.getContext('2d');
  const overlay = document.getElementById('fd-overlay');
  const suggestRow = document.getElementById('fd-suggest');
  const chipsEl = document.getElementById('fd-chips');

  let color = App.COLORS[0];
  let size = 6;
  let brushType = 'pen';       // pen | crayon | rainbow | glitter | marker
  let rainbowHue = 0;
  let erasing = false;
  let stamp = null;
  let magicOn = true;
  let currentBg = 'white';
  let drawing = false;
  let last = null;
  let strokePts = [];
  let strokeSnapshot = null;
  const history = [];

  /* ===== Nền tranh ===== */
  const BACKGROUNDS = {
    white(c, w, h) {
      c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h);
    },
    sky(c, w, h) {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#7ec8ff'); g.addColorStop(1, '#e8f9ff');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,.95)';
      [[0.2, 0.2, 0.09], [0.65, 0.14, 0.11], [0.85, 0.35, 0.07]].forEach(([x, y, r]) => {
        const R = r * w;
        c.beginPath();
        c.arc(x * w, y * h, R * 0.62, 0, 7);
        c.arc(x * w - R * 0.55, y * h + R * 0.15, R * 0.45, 0, 7);
        c.arc(x * w + R * 0.55, y * h + R * 0.15, R * 0.5, 0, 7);
        c.fill();
      });
    },
    sunset(c, w, h) {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#ff9a8b'); g.addColorStop(0.55, '#ffc37b'); g.addColorStop(1, '#ffe8a3');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffde59';
      c.beginPath(); c.arc(w * 0.5, h * 0.82, w * 0.13, 0, 7); c.fill();
      c.strokeStyle = 'rgba(255,120,90,.5)'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(0, h * 0.82); c.lineTo(w, h * 0.82); c.stroke();
    },
    sea(c, w, h) {
      const g = c.createLinearGradient(0, 0, 0, h * 0.55);
      g.addColorStop(0, '#9adcff'); g.addColorStop(1, '#d9f3ff');
      c.fillStyle = g; c.fillRect(0, 0, w, h * 0.55);
      const g2 = c.createLinearGradient(0, h * 0.55, 0, h);
      g2.addColorStop(0, '#3fa9f5'); g2.addColorStop(1, '#1b6fd8');
      c.fillStyle = g2; c.fillRect(0, h * 0.55, w, h * 0.45);
      c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = 3;
      for (let row = 0; row < 3; row++) {
        const y = h * (0.65 + row * 0.11);
        c.beginPath();
        for (let x = 0; x <= w; x += w / 12)
          c.quadraticCurveTo(x + w / 24, y - 8, x + w / 12, y);
        c.stroke();
      }
    },
    meadow(c, w, h) {
      const g = c.createLinearGradient(0, 0, 0, h * 0.6);
      g.addColorStop(0, '#a5dbff'); g.addColorStop(1, '#e6f7ff');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = '#8ee06e';
      c.beginPath(); c.ellipse(w * 0.3, h * 1.05, w * 0.65, h * 0.55, 0, 0, 7); c.fill();
      c.fillStyle = '#6ecb52';
      c.beginPath(); c.ellipse(w * 0.85, h * 1.1, w * 0.6, h * 0.5, 0, 0, 7); c.fill();
      const flowers = [[0.15, 0.8], [0.4, 0.88], [0.68, 0.82], [0.9, 0.9]];
      flowers.forEach(([x, y]) => {
        c.fillStyle = '#ff8fb0';
        for (let i = 0; i < 5; i++) {
          const a = i * Math.PI * 2 / 5;
          c.beginPath(); c.arc(x * w + Math.cos(a) * 9, y * h + Math.sin(a) * 9, 6, 0, 7); c.fill();
        }
        c.fillStyle = '#ffd166';
        c.beginPath(); c.arc(x * w, y * h, 6, 0, 7); c.fill();
      });
    },
    space(c, w, h) { // mở khóa ở Cửa Hàng Sao
      const g = c.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#141a3d'); g.addColorStop(1, '#3b1b5e');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff';
      const stars = [[0.08, 0.15], [0.2, 0.5], [0.3, 0.25], [0.45, 0.7], [0.5, 0.1], [0.62, 0.4], [0.7, 0.8], [0.8, 0.2], [0.9, 0.55], [0.15, 0.85], [0.55, 0.9], [0.95, 0.85], [0.35, 0.45], [0.85, 0.72]];
      stars.forEach(([x, y], i) => { c.beginPath(); c.arc(x * w, y * h, i % 3 ? 2 : 3.5, 0, 7); c.fill(); });
      // hành tinh có vành đai
      c.fillStyle = '#ff9f6e';
      c.beginPath(); c.arc(w * 0.75, h * 0.3, w * 0.08, 0, 7); c.fill();
      c.strokeStyle = '#ffd9a0'; c.lineWidth = 5;
      c.beginPath(); c.ellipse(w * 0.75, h * 0.3, w * 0.14, w * 0.04, -0.3, 0, 7); c.stroke();
      // trái đất nhỏ
      c.fillStyle = '#4fa3e3';
      c.beginPath(); c.arc(w * 0.2, h * 0.72, w * 0.05, 0, 7); c.fill();
      c.fillStyle = '#6fce7c';
      c.beginPath(); c.arc(w * 0.19, h * 0.7, w * 0.02, 0, 7); c.fill();
    },
    candy(c, w, h) { // mở khóa ở Cửa Hàng Sao
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#ffd9ec'); g.addColorStop(1, '#fff0f7');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      const candies = [[0.12, 0.2, '#ff8fb0'], [0.35, 0.12, '#9d8bff'], [0.6, 0.22, '#7cf78b'], [0.85, 0.15, '#ffd166'], [0.2, 0.55, '#6ecbff'], [0.75, 0.5, '#ff8fb0'], [0.45, 0.42, '#ffd166'], [0.9, 0.75, '#9d8bff'], [0.1, 0.85, '#7cf78b'], [0.5, 0.8, '#ff9f3f']];
      candies.forEach(([x, y, col]) => {
        c.fillStyle = col; c.globalAlpha = 0.5;
        c.beginPath(); c.arc(x * w, y * h, w * 0.035, 0, 7); c.fill();
        c.globalAlpha = 1;
      });
      // kẹo que xoắn
      c.strokeStyle = '#ff6b9d'; c.lineWidth = 6;
      c.beginPath(); c.arc(w * 0.85, h * 0.85, w * 0.05, 0, 5); c.stroke();
      c.beginPath(); c.moveTo(w * 0.85 + w * 0.05, h * 0.85); c.lineTo(w * 0.85 + w * 0.05, h * 1.05); c.stroke();
    },
    night(c, w, h) {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#1a2456'); g.addColorStop(1, '#3c4f8f');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff6c9';
      c.beginPath(); c.arc(w * 0.78, h * 0.2, w * 0.1, 0, 7); c.fill();
      c.fillStyle = '#2a3468';
      c.beginPath(); c.arc(w * 0.74, h * 0.17, w * 0.085, 0, 7); c.fill();
      c.fillStyle = '#fffbe6';
      const stars = [[0.1, 0.12], [0.25, 0.3], [0.42, 0.15], [0.6, 0.32], [0.55, 0.08], [0.85, 0.5], [0.15, 0.5], [0.35, 0.55], [0.92, 0.12], [0.72, 0.62], [0.05, 0.75], [0.5, 0.72]];
      stars.forEach(([x, y], i) => {
        c.beginPath(); c.arc(x * w, y * h, i % 3 ? 3 : 5, 0, 7); c.fill();
      });
    }
  };

  function paintBg() {
    BACKGROUNDS[currentBg](bgCtx, bgCanvas.width, bgCanvas.height);
  }

  function resize() {
    const wrap = document.querySelector('#screen-freedraw .canvas-wrap');
    const snapshot = canvas.width ? ctx.getImageData(0, 0, canvas.width, canvas.height) : null;
    const w = wrap.clientWidth - 16, h = wrap.clientHeight - 16;
    if (w <= 0 || h <= 0) return;
    canvas.width = w; canvas.height = h;
    bgCanvas.width = w; bgCanvas.height = h;
    paintBg();
    if (snapshot) ctx.putImageData(snapshot, 0, 0);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  }

  App.hooks['freedraw'] = () => {
    requestAnimationFrame(resize);
    refreshShopExtras();
  };

  /* Thêm con dấu + nền đã mua ở Cửa Hàng Sao (hoặc mở khóa bằng Vé Chăm Chỉ) */
  function refreshShopExtras() {
    if (typeof SHOP_ITEMS === 'undefined') return;
    const stampRowEl = document.getElementById('fd-stamps');
    const bgRowEl = document.getElementById('fd-bgs');
    SHOP_ITEMS.forEach(item => {
      if (!Store.isOwned(item.id)) return;
      if (item.type === 'stamps') {
        item.items.forEach(emoji => {
          if ([...stampRowEl.querySelectorAll('.btn-stamp')].some(b => b.textContent === emoji)) return;
          const b = document.createElement('button');
          b.className = 'btn-stamp';
          b.textContent = emoji;
          b.addEventListener('click', () => {
            stamp = emoji; erasing = false;
            document.querySelectorAll('.btn-stamp').forEach(x => x.classList.remove('active'));
            b.classList.add('active');
            selectBrushBtn(stampBtn); Sound.ding();
          });
          stampRowEl.appendChild(b);
        });
      } else if (item.type === 'bg') {
        if (bgRowEl.querySelector(`.btn-bg[data-bg="${item.bg}"]`)) return;
        const b = document.createElement('button');
        b.className = 'btn-bg';
        b.dataset.bg = item.bg;
        b.textContent = item.label;
        b.addEventListener('click', () => {
          currentBg = item.bg;
          document.querySelectorAll('.btn-bg').forEach(x => x.classList.remove('active'));
          b.classList.add('active');
          paintBg();
          Sound.ding();
        });
        bgRowEl.appendChild(b);
      }
    });
  }

  /* ===== Vẽ cùng bố mẹ: vẽ luân phiên từng lượt ===== */
  const turnBtn = document.getElementById('fd-turn');
  const turnBanner = document.getElementById('fd-turn-banner');
  let turnMode = false;
  let turnIsKid = true;
  function renderTurn() {
    turnBanner.innerHTML = turnIsKid
      ? '👧 Lượt của: <b>Bé</b> · chạm để đổi lượt'
      : '🧑 Lượt của: <b>Bố / Mẹ</b> · chạm để đổi lượt';
  }
  turnBtn.addEventListener('click', () => {
    turnMode = !turnMode;
    turnBtn.classList.toggle('turn-on', turnMode);
    turnBanner.classList.toggle('hidden', !turnMode);
    if (turnMode) { turnIsKid = true; renderTurn(); speakVi('Vẽ chung nào! Bé vẽ trước nhé!'); }
    Sound.ding();
  });
  turnBanner.addEventListener('click', () => {
    turnIsKid = !turnIsKid;
    renderTurn();
    Sound.ding();
    speakVi(turnIsKid ? 'Đến lượt bé vẽ!' : 'Đến lượt bố mẹ vẽ!');
  });
  window.addEventListener('resize', () => {
    if (document.getElementById('screen-freedraw').classList.contains('active')) resize();
  });

  function pos(e) {
    const r = canvas.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    return {
      x: (t.clientX - r.left) * (canvas.width / r.width),
      y: (t.clientY - r.top) * (canvas.height / r.height)
    };
  }

  function pushHistory() {
    if (history.length > 25) history.shift();
    history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
  }

  /* ===== Các loại cọ ===== */
  function drawDot(p) {
    if (erasing) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath(); ctx.arc(p.x, p.y, size * 1.1, 0, 7); ctx.fill();
      ctx.restore();
      return;
    }
    ctx.beginPath();
    ctx.fillStyle = brushColor();
    ctx.globalAlpha = brushType === 'marker' ? 0.35 : 1;
    ctx.arc(p.x, p.y, (brushType === 'marker' ? size * 1.1 : size / 2), 0, 7);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  function brushColor() {
    if (brushType === 'rainbow') return `hsl(${rainbowHue}, 90%, 55%)`;
    return color;
  }

  function drawSeg(a, b) {
    if (erasing) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = size * 2.2;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      ctx.restore();
      return;
    }
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    switch (brushType) {
      case 'rainbow':
        rainbowHue = (rainbowHue + dist * 0.7) % 360;
        ctx.strokeStyle = brushColor();
        ctx.lineWidth = size;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        break;
      case 'crayon': {
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.75;
        ctx.lineWidth = size * 0.9;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.globalAlpha = 0.3;
        ctx.lineWidth = Math.max(1.5, size * 0.35);
        for (let k = 0; k < 2; k++) {
          const ox = (Math.random() - 0.5) * size * 0.9, oy = (Math.random() - 0.5) * size * 0.9;
          ctx.beginPath(); ctx.moveTo(a.x + ox, a.y + oy); ctx.lineTo(b.x + ox, b.y + oy); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'glitter': {
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.8;
        ctx.lineWidth = size;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        ctx.globalAlpha = 1;
        const n = Math.max(1, Math.round(dist / 6));
        for (let k = 0; k < n; k++) {
          const t = Math.random();
          const x = a.x + (b.x - a.x) * t + (Math.random() - 0.5) * size * 2.2;
          const y = a.y + (b.y - a.y) * t + (Math.random() - 0.5) * size * 2.2;
          ctx.fillStyle = Math.random() < 0.5 ? '#fffbe6' : (Math.random() < 0.5 ? '#ffe066' : '#ffffff');
          const r = 1 + Math.random() * 2.2;
          ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
        }
        break;
      }
      case 'marker':
        // vẽ lại cả nét từ đầu để mực đều, không bị chấm đậm chỗ nối
        if (strokeSnapshot) ctx.putImageData(strokeSnapshot, 0, 0);
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.4;
        ctx.lineWidth = size * 2.2;
        ctx.beginPath();
        ctx.moveTo(strokePts[0].x, strokePts[0].y);
        for (const p of strokePts) ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
        break;
      default: // pen
        ctx.strokeStyle = color;
        ctx.lineWidth = size;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
  }

  function start(e) {
    if (e.target !== canvas) return;
    e.preventDefault();
    hideSuggest();
    const p = pos(e);
    pushHistory();
    if (stamp) {
      ctx.font = (size * 5 + 30) + 'px serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(stamp, p.x, p.y);
      Sound.pop();
      return;
    }
    drawing = true; last = p;
    strokePts = [p];
    strokeSnapshot = history[history.length - 1];
    drawDot(p);
  }

  function move(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    strokePts.push(p);
    drawSeg(last, p);
    last = p;
  }

  function end() {
    if (!drawing) return;
    drawing = false;
    if (magicOn && !erasing && !stamp) recognize();
  }

  canvas.addEventListener('pointerdown', start);
  canvas.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);

  /* ===== "AI tí hon": nhận dạng dáng nét vẽ ===== */
  function classifyStroke(pts) {
    if (pts.length < 8) return null;
    let len = 0, minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    for (let i = 0; i < pts.length; i++) {
      if (i) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      minX = Math.min(minX, pts[i].x); maxX = Math.max(maxX, pts[i].x);
      minY = Math.min(minY, pts[i].y); maxY = Math.max(maxY, pts[i].y);
    }
    const w = maxX - minX, h = maxY - minY;
    if (len < 120 || Math.max(w, h) < 60) return null;
    const bbox = { x: minX, y: minY, w, h };

    const N = 32, step = len / N, rs = [pts[0]];
    let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      let d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
      let prev = pts[i - 1];
      while (acc + d >= step) {
        const t = (step - acc) / d;
        const q = { x: prev.x + t * (pts[i].x - prev.x), y: prev.y + t * (pts[i].y - prev.y) };
        rs.push(q);
        d -= (step - acc); acc = 0; prev = q;
      }
      acc += d;
    }
    while (rs.length < N + 1) rs.push(pts[pts.length - 1]);

    let sm = rs;
    for (let pass = 0; pass < 2; pass++)
      sm = sm.map((p, i) => (i === 0 || i === sm.length - 1) ? p :
        { x: (sm[i - 1].x + p.x + sm[i + 1].x) / 3, y: (sm[i - 1].y + p.y + sm[i + 1].y) / 3 });

    const closed = Math.hypot(sm[0].x - sm[N].x, sm[0].y - sm[N].y) / len < 0.22;
    const cx = sm.reduce((s, p) => s + p.x, 0) / sm.length;
    const cy = sm.reduce((s, p) => s + p.y, 0) / sm.length;
    const radii = sm.map(p => Math.hypot(p.x - cx, p.y - cy));
    const rMean = radii.reduce((a, b) => a + b) / radii.length;
    const roundness = Math.sqrt(radii.reduce((s, r) => s + (r - rMean) ** 2, 0) / radii.length) / rMean;
    const cornerIdx = [];
    if (closed) {
      const g = j => sm[((j % N) + N) % N];
      for (let i = 0; i < N; i++) {
        const a = { x: g(i).x - g(i - 2).x, y: g(i).y - g(i - 2).y };
        const b = { x: g(i + 2).x - g(i).x, y: g(i + 2).y - g(i).y };
        const la = Math.hypot(a.x, a.y), lb = Math.hypot(b.x, b.y);
        if (!la || !lb) continue;
        const ang = Math.acos(Math.max(-1, Math.min(1, (a.x * b.x + a.y * b.y) / (la * lb))));
        if (ang > 0.75 && !cornerIdx.some(c => Math.min(Math.abs(c - i), N - Math.abs(c - i)) <= 2))
          cornerIdx.push(i);
      }
    } else {
      let lastC = -3;
      for (let i = 2; i < N - 1; i++) {
        const a = { x: sm[i].x - sm[i - 2].x, y: sm[i].y - sm[i - 2].y };
        const b = { x: (sm[i + 2] || sm[N]).x - sm[i].x, y: (sm[i + 2] || sm[N]).y - sm[i].y };
        const la = Math.hypot(a.x, a.y), lb = Math.hypot(b.x, b.y);
        if (!la || !lb) continue;
        const ang = Math.acos(Math.max(-1, Math.min(1, (a.x * b.x + a.y * b.y) / (la * lb))));
        if (ang > 0.75 && i - lastC > 2) { cornerIdx.push(i); lastC = i; }
      }
    }
    const corners = cornerIdx.length;

    let shape;
    if (closed) {
      if (roundness < 0.09 && corners <= 1) shape = 'circle';
      else if (corners === 3) shape = 'triangle';
      else if (corners >= 4 && corners <= 7) shape = 'rect';
      else if (roundness < 0.2) shape = 'circle';
      else shape = 'unknown';
    } else {
      if (corners >= 4) shape = 'zigzag';
      else {
        const chord = Math.hypot(sm[N].x - sm[0].x, sm[N].y - sm[0].y);
        let maxDev = 0;
        for (const p of sm) {
          const dev = Math.abs((sm[N].x - sm[0].x) * (sm[0].y - p.y) - (sm[0].x - p.x) * (sm[N].y - sm[0].y)) / (chord || 1);
          maxDev = Math.max(maxDev, dev);
        }
        shape = maxDev / (chord || 1) > 0.18 ? 'arc' : 'unknown';
      }
    }
    return { shape, bbox };
  }

  function recognize() {
    const r = classifyStroke(strokePts);
    if (!r) return;
    const ids = (MAGIC_SUGGESTIONS[r.shape] || MAGIC_SUGGESTIONS.unknown)
      .concat(MAGIC_SUGGESTIONS.unknown)
      .filter((v, i, a) => a.indexOf(v) === i && MAGIC_TEMPLATES[v])
      .slice(0, 4);
    chipsEl.innerHTML = '';
    ids.forEach(id => {
      const t = MAGIC_TEMPLATES[id];
      const b = document.createElement('button');
      b.className = 'chip';
      b.textContent = t.emoji + ' ' + t.name;
      b.addEventListener('click', () => acceptSuggestion(t, r.bbox));
      chipsEl.appendChild(b);
    });
    suggestRow.classList.remove('hidden');
    Sound.ding();
  }

  function hideSuggest() { suggestRow.classList.add('hidden'); }
  document.getElementById('fd-suggest-close').addEventListener('click', () => { Sound.click(); hideSuggest(); });

  function acceptSuggestion(template, bbox) {
    hideSuggest();
    if (strokeSnapshot) ctx.putImageData(strokeSnapshot, 0, 0);
    const side = Math.min(Math.max(bbox.w, bbox.h, 90) * 1.15, Math.min(canvas.width, canvas.height));
    let left = bbox.x + bbox.w / 2 - side / 2;
    let top = bbox.y + bbox.h / 2 - side / 2;
    left = Math.max(0, Math.min(left, canvas.width - side));
    top = Math.max(0, Math.min(top, canvas.height - side));

    const shape = document.createElement('div');
    shape.className = 'magic-shape';
    shape.style.cssText = `left:${left}px;top:${top}px;width:${side}px;height:${side}px`;
    shape.innerHTML = template.svg + '<button class="magic-del">✖</button>';
    shape.dataset.anim = template.anim;
    if (template.origin) shape.style.transformOrigin = template.origin;

    const svg = shape.querySelector('svg');
    svg.querySelectorAll('.region').forEach(reg => {
      reg.addEventListener('click', ev => {
        ev.stopPropagation();
        reg.setAttribute('fill', erasing ? '#ffffff' : brushColor());
        reg.dataset.colored = '1';
        Sound.pop();
        const all = svg.querySelectorAll('.region');
        if (svg.querySelectorAll('.region[data-colored]').length === all.length && !shape.classList.contains('anim')) {
          animateShape(shape, true);
          Sound.tada();
          speakPraise('Giỏi quá! ' + template.name + ' sống dậy rồi!');
        }
      });
    });
    shape.querySelector('.magic-del').addEventListener('click', ev => {
      ev.stopPropagation(); Sound.click(); shape.remove();
    });
    overlay.appendChild(shape);
    Sound.tada();
  }

  function animateShape(shape, on) {
    shape.classList.toggle('anim', on);
    shape.querySelector('svg').classList.toggle('anim', on);
    shape.style.animation = on ? shape.dataset.anim : '';
  }

  let allAnim = false;
  document.getElementById('fd-anim').addEventListener('click', () => {
    allAnim = !allAnim;
    overlay.querySelectorAll('.magic-shape').forEach(s => animateShape(s, allAnim));
    if (allAnim) Sound.tada(); else Sound.click();
  });

  /* ===== Công cụ ===== */
  const brushBtns = document.querySelectorAll('#screen-freedraw .btn-brush[data-size]');
  const typeBtns = document.querySelectorAll('#screen-freedraw .btn-type');
  const eraserBtn = document.getElementById('fd-eraser');
  const stampBtn = document.getElementById('fd-stamp-btn');
  const stampRow = document.getElementById('fd-stamps');
  const magicBtn = document.getElementById('fd-magic');
  const bgBtn = document.getElementById('fd-bg-btn');
  const bgRow = document.getElementById('fd-bgs');

  function selectBrushBtn(btn) {
    document.querySelectorAll('#screen-freedraw .fd-brushes:not(.fd-types) .btn-brush:not(#fd-magic)')
      .forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  }
  brushBtns.forEach(b => b.addEventListener('click', () => {
    size = +b.dataset.size; erasing = false; stamp = null;
    stampRow.classList.add('hidden');
    selectBrushBtn(b); Sound.click();
  }));
  typeBtns.forEach(b => b.addEventListener('click', () => {
    brushType = b.dataset.type; erasing = false; stamp = null;
    typeBtns.forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    stampRow.classList.add('hidden');
    const sb = document.querySelector(`#screen-freedraw .btn-brush[data-size="${size}"]`);
    if (sb) selectBrushBtn(sb);
    Sound.ding();
  }));
  eraserBtn.addEventListener('click', () => {
    erasing = true; stamp = null; stampRow.classList.add('hidden');
    selectBrushBtn(eraserBtn); Sound.click();
  });
  stampBtn.addEventListener('click', () => { stampRow.classList.toggle('hidden'); bgRow.classList.add('hidden'); Sound.click(); });
  document.querySelectorAll('.btn-stamp').forEach(b => b.addEventListener('click', () => {
    stamp = b.textContent; erasing = false;
    document.querySelectorAll('.btn-stamp').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    selectBrushBtn(stampBtn); Sound.ding();
  }));
  magicBtn.addEventListener('click', () => {
    magicOn = !magicOn;
    magicBtn.classList.toggle('magic-on', magicOn);
    Sound.ding();
  });
  bgBtn.addEventListener('click', () => { bgRow.classList.toggle('hidden'); stampRow.classList.add('hidden'); Sound.click(); });
  document.querySelectorAll('.btn-bg').forEach(b => b.addEventListener('click', () => {
    currentBg = b.dataset.bg;
    document.querySelectorAll('.btn-bg').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    paintBg();
    Sound.ding();
  }));

  document.getElementById('fd-undo').addEventListener('click', () => {
    Sound.click();
    if (history.length) ctx.putImageData(history.pop(), 0, 0);
  });
  document.getElementById('fd-clear').addEventListener('click', () => {
    Sound.click(); pushHistory();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    overlay.innerHTML = '';
    hideSuggest();
  });

  /* ===== Lưu vào Album: ghép nền + nét vẽ + hình thần kỳ ===== */
  function toast(msg) {
    let el = document.getElementById('joli-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'joli-toast';
      el.style.cssText = 'position:fixed;left:50%;bottom:90px;transform:translateX(-50%);' +
        'background:#5b2d8e;color:#fff;padding:12px 22px;border-radius:999px;font-weight:700;' +
        'font-size:16px;z-index:99;box-shadow:0 4px 14px rgba(0,0,0,.3);transition:opacity .4s';
      document.body.appendChild(el);
    }
    el.textContent = msg; el.style.opacity = '1';
    clearTimeout(el._t);
    el._t = setTimeout(() => el.style.opacity = '0', 2200);
  }
  window.joliToast = toast;

  function composeImage() {
    return new Promise(resolve => {
      const out = document.createElement('canvas');
      out.width = canvas.width; out.height = canvas.height;
      const octx = out.getContext('2d');
      octx.drawImage(bgCanvas, 0, 0);
      octx.drawImage(canvas, 0, 0);
      const shapes = [...overlay.querySelectorAll('.magic-shape')];
      let pending = shapes.length;
      if (!pending) return resolve(out);
      shapes.forEach(shape => {
        const svg = shape.querySelector('svg');
        const xml = new XMLSerializer().serializeToString(svg);
        const img = new Image();
        img.onload = () => {
          octx.drawImage(img, shape.offsetLeft, shape.offsetTop, shape.offsetWidth, shape.offsetHeight);
          if (--pending === 0) resolve(out);
        };
        img.onerror = () => { if (--pending === 0) resolve(out); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
      });
    });
  }

  async function saveDrawing() {
    Sound.tada();
    const merged = await composeImage();
    await Gallery.add(merged, 'Tranh bé vẽ');
    toast('Đã lưu vào Album Của Bé 🖼️');
  }
  document.getElementById('fd-save').addEventListener('click', saveDrawing);

  App.buildPalette(document.getElementById('fd-palette'), c => {
    color = c; erasing = false; stamp = null; stampRow.classList.add('hidden');
    const b = document.querySelector(`#screen-freedraw .btn-brush[data-size="${size}"]`);
    if (b) selectBrushBtn(b);
  });
})();
