/* Điều hướng màn hình + khen thưởng chung */
const App = (() => {
  const screens = document.querySelectorAll('.screen');
  const hooks = {}; // gọi khi mở màn hình: hooks['freedraw'] = fn

  function show(name) {
    screens.forEach(s => s.classList.toggle('active', s.id === 'screen-' + name));
    updateStars();
    if (hooks[name]) hooks[name]();
  }

  function updateStars() {
    const n = Store.getStars();
    const total = document.getElementById('total-stars');
    if (total) total.textContent = n;
    document.querySelectorAll('.star-count').forEach(el => el.textContent = n);
  }

  document.querySelectorAll('[data-go]').forEach(btn => {
    btn.addEventListener('click', () => { Sound.click(); show(btn.dataset.go); });
  });

  /* ===== Khen thưởng ===== */
  const overlay = document.getElementById('reward-overlay');
  const rewardText = document.getElementById('reward-text');
  const confettiCanvas = document.getElementById('confetti-canvas');
  let confettiTimer = null;
  const PRAISES = ['Giỏi quá!', 'Tuyệt vời!', 'Bé làm hay lắm!', 'Xuất sắc!', 'Đẹp ơi là đẹp!', 'Siêu đỉnh!'];

  function confetti() {
    const c = confettiCanvas, ctx = c.getContext('2d');
    c.width = innerWidth; c.height = innerHeight;
    const colors = ['#ff5d8f', '#ffd166', '#6ecbff', '#7cf78b', '#9d8bff', '#ff9f3f'];
    const bits = Array.from({ length: 90 }, () => ({
      x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.5,
      r: 4 + Math.random() * 6, vy: 2 + Math.random() * 3.5, vx: -1.5 + Math.random() * 3,
      color: colors[(Math.random() * colors.length) | 0], rot: Math.random() * Math.PI
    }));
    clearInterval(confettiTimer);
    confettiTimer = setInterval(() => {
      ctx.clearRect(0, 0, c.width, c.height);
      bits.forEach(b => {
        b.y += b.vy; b.x += b.vx; b.rot += 0.08;
        if (b.y > c.height + 20) { b.y = -20; b.x = Math.random() * c.width; }
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.rot);
        ctx.fillStyle = b.color; ctx.fillRect(-b.r, -b.r / 2, b.r * 2, b.r);
        ctx.restore();
      });
    }, 26);
  }

  let onRewardClose = null;
  function reward(cb) {
    const praise = PRAISES[(Math.random() * PRAISES.length) | 0];
    rewardText.textContent = praise;
    overlay.classList.remove('hidden');
    Sound.tada();
    speakPraise(praise);
    confetti();
    onRewardClose = cb || null;
  }

  document.getElementById('reward-close').addEventListener('click', () => {
    overlay.classList.add('hidden');
    clearInterval(confettiTimer);
    Sound.click();
    updateStars();
    if (onRewardClose) { const f = onRewardClose; onRewardClose = null; f(); }
  });

  /* Bảng màu dùng chung */
  const COLORS = [
    '#e74c3c', '#ff8fb0', '#ff9f3f', '#ffd166', '#f9f871',
    '#7cf78b', '#2ecc71', '#1abc9c', '#6ecbff', '#3f8ef7',
    '#9d8bff', '#7d3c98', '#f5cba7', '#8e5a2f', '#ffffff', '#333333'
  ];

  function buildPalette(container, onPick, defaultColor) {
    container.innerHTML = '';
    COLORS.forEach(color => {
      const b = document.createElement('button');
      b.className = 'swatch';
      b.style.background = color;
      if (color === '#ffffff') b.style.borderColor = '#ccc'; // màu trắng cần viền để nhìn thấy
      if (color === (defaultColor || COLORS[0])) b.classList.add('active');
      b.addEventListener('click', () => {
        container.querySelectorAll('.swatch').forEach(s => s.classList.remove('active'));
        b.classList.add('active');
        Sound.ding();
        onPick(color);
      });
      container.appendChild(b);
    });
  }

  updateStars();
  return { show, reward, buildPalette, updateStars, COLORS, hooks };
})();
