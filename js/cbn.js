/* Tô Theo Số: mỗi vùng có 1 con số, bé chọn màu đúng số rồi tô — học số qua tô màu */
(() => {
  /* Mỗi bài: dùng lại tranh SVG của chế độ Tô Màu (theo id), gán số cho từng vùng theo thứ tự trong SVG */
  const CBN_PICTURES = [
    { pic: 'apple',    assign: [3, 2, 1],                            palette: ['#e74c3c', '#2ecc71', '#8e5a2f'] },
    { pic: 'fish',     assign: [2, 2, 1, 3, 3, 3],                   palette: ['#ff9f3f', '#e74c3c', '#6ecbff'] },
    { pic: 'car',      assign: [1, 2, 2, 3, 3],                      palette: ['#e74c3c', '#6ecbff', '#333333'] },
    { pic: 'icecream', assign: [1, 2, 3, 4],                         palette: ['#f5cba7', '#ff8fb0', '#f9f871', '#e74c3c'] },
    { pic: 'mushroom', assign: [3, 2, 1, 4, 4, 4],                   palette: ['#e74c3c', '#f5cba7', '#7cf78b', '#f9f871'] },
    { pic: 'flower',   assign: [1, 1, 1, 2, 2, 2, 2, 2, 2, 3],       palette: ['#2ecc71', '#ff8fb0', '#ffd166'] }
  ];

  const listEl = document.getElementById('cbn-list');
  const stage = document.getElementById('cbn-stage');
  const paletteEl = document.getElementById('cbn-palette');
  const progressBar = document.getElementById('cbn-progress-bar');
  let current = null;       // bài đang chơi
  let selectedNum = 1;

  const picOf = c => COLORING_PICTURES.find(p => p.id === c.pic);
  const keyOf = c => 'cbn:' + c.pic;

  App.hooks['cbn-menu'] = () => {
    listEl.innerHTML = '';
    CBN_PICTURES.forEach(c => {
      const pic = picOf(c);
      const stars = Store.starsFor(keyOf(c));
      const card = document.createElement('button');
      card.className = 'pic-card';
      card.innerHTML = `${pic.svg}
        <span class="pic-name">${pic.name}</span>
        <span class="pic-level level-1">${c.palette.length} số</span>
        <span class="pic-stars">${stars ? '⭐'.repeat(stars) : ''}</span>`;
      card.addEventListener('click', () => { Sound.click(); open(c); });
      listEl.appendChild(card);
    });
  };

  function labelPosOf(reg) {
    const tag = reg.tagName.toLowerCase();
    if (tag === 'circle' || tag === 'ellipse')
      return { x: +reg.getAttribute('cx'), y: +reg.getAttribute('cy') };
    if (tag === 'rect')
      return { x: +reg.getAttribute('x') + +reg.getAttribute('width') / 2, y: +reg.getAttribute('y') + +reg.getAttribute('height') / 2 };
    const b = reg.getBBox();
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  }

  function open(c) {
    current = c;
    const pic = picOf(c);
    document.getElementById('cbn-title').textContent = pic.emoji + ' ' + pic.name;
    stage.innerHTML = pic.svg;
    progressBar.style.width = '0';
    const svg = stage.querySelector('svg');
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const regions = [...svg.querySelectorAll('.region')];
    regions.forEach((reg, i) => {
      const n = c.assign[i] || 1;
      const p = labelPosOf(reg);
      const label = document.createElementNS(SVG_NS, 'text');
      label.setAttribute('x', p.x); label.setAttribute('y', p.y + 10);
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('class', 'cbn-label');
      label.setAttribute('font-size', '30'); label.setAttribute('font-weight', '900');
      label.setAttribute('fill', '#333'); label.setAttribute('stroke', '#fff');
      label.setAttribute('stroke-width', '5'); label.setAttribute('paint-order', 'stroke');
      label.textContent = n;
      svg.appendChild(label);

      reg.addEventListener('click', () => {
        if (reg.dataset.colored) return;
        if (selectedNum === n) {
          reg.setAttribute('fill', c.palette[n - 1]);
          reg.dataset.colored = '1';
          label.remove();
          Sound.pop();
          check(svg, regions);
        } else {
          Sound.tryAgain();
          svg.classList.remove('cbn-shake');
          void svg.getBoundingClientRect(); // ép reflow để phát lại animation
          requestAnimationFrame(() => svg.classList.add('cbn-shake'));
          speakVi('Vùng này là số ' + n + ' cơ mà!');
        }
      });
    });
    buildNumPalette(c);
    App.show('cbn');
  }

  function buildNumPalette(c) {
    paletteEl.innerHTML = '';
    selectedNum = 1;
    c.palette.forEach((col, i) => {
      const b = document.createElement('button');
      b.className = 'cbn-swatch' + (i === 0 ? ' active' : '');
      b.style.background = col;
      if (col === '#f9f871' || col === '#f5cba7') b.style.color = '#7a6a00'; // màu nhạt cần chữ tối
      b.textContent = i + 1;
      b.addEventListener('click', () => {
        selectedNum = i + 1;
        paletteEl.querySelectorAll('.cbn-swatch').forEach(s => s.classList.remove('active'));
        b.classList.add('active');
        Sound.ding();
        speakVi('Số ' + (i + 1));
      });
      paletteEl.appendChild(b);
    });
  }

  function check(svg, regions) {
    const done = regions.filter(r => r.dataset.colored).length;
    progressBar.style.width = Math.round(done / regions.length * 100) + '%';
    if (done === regions.length) {
      Store.complete(keyOf(current), 3);
      svg.classList.add('alive');
      Sound.tada();
      setTimeout(() => App.reward(), 1500);
    }
  }

  document.getElementById('cbn-reset').addEventListener('click', () => {
    if (current) { Sound.click(); open(current); }
  });
})();
