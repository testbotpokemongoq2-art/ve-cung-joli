/* Học Chữ: chữ cái tiếng Việt + từ vựng + giọng đọc — bé chạm để tô màu chữ */
(() => {
  const LETTERS = [
    { ch: 'A', word: 'Áo',     emoji: '👕' },
    { ch: 'B', word: 'Bóng',   emoji: '🎈' },
    { ch: 'C', word: 'Cá',     emoji: '🐟' },
    { ch: 'D', word: 'Dâu',    emoji: '🍓' },
    { ch: 'Đ', word: 'Đèn',    emoji: '💡' },
    { ch: 'E', word: 'Em bé',  emoji: '👶' },
    { ch: 'G', word: 'Gà',     emoji: '🐤' },
    { ch: 'H', word: 'Hoa',    emoji: '🌸' },
    { ch: 'K', word: 'Kem',    emoji: '🍦' },
    { ch: 'M', word: 'Mèo',    emoji: '🐱' },
    { ch: 'N', word: 'Nấm',    emoji: '🍄' },
    { ch: 'O', word: 'Ong',    emoji: '🐝' },
    { ch: 'S', word: 'Sao',    emoji: '⭐' },
    { ch: 'T', word: 'Táo',    emoji: '🍎' },
    { ch: 'V', word: 'Voi',    emoji: '🐘' },
    { ch: 'X', word: 'Xe',     emoji: '🚗' }
  ];

  const listEl = document.getElementById('letters-list');
  const stageEl = document.getElementById('letter-stage');
  const wordEl = document.getElementById('letter-word');
  let current = null;
  let color = App.COLORS[0];

  const keyOf = l => 'letters:' + l.ch;
  const sayIt = l => speakVi('Chữ ' + l.ch + '! ' + l.word + '!');

  App.hooks['letters-menu'] = () => {
    listEl.innerHTML = '';
    LETTERS.forEach(l => {
      const stars = Store.starsFor(keyOf(l));
      const card = document.createElement('button');
      card.className = 'letter-card';
      card.innerHTML = `<span class="lc-char">${l.ch}</span>
        <span class="lc-emoji">${l.emoji}</span>
        <span class="lc-word">${l.word}</span>
        <span class="lc-stars">${stars ? '⭐⭐' : ''}</span>`;
      card.addEventListener('click', () => { Sound.click(); open(l); });
      listEl.appendChild(card);
    });
  };

  function open(l) {
    current = l;
    document.getElementById('letters-title').textContent = 'Chữ ' + l.ch;
    wordEl.textContent = `${l.emoji} ${l.word}`;
    stageEl.innerHTML = `
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <text id="letter-glyph" x="200" y="200" text-anchor="middle" dominant-baseline="central"
          font-family="'Segoe UI','Comic Sans MS',sans-serif" font-size="300" font-weight="900"
          fill="#ffffff" stroke="#333" stroke-width="7" paint-order="stroke"
          style="cursor:pointer">${l.ch}</text>
      </svg>`;
    const glyph = document.getElementById('letter-glyph');
    glyph.addEventListener('click', () => {
      glyph.setAttribute('fill', color);
      Sound.pop();
      sayIt(l);
      if (!glyph.dataset.done) {
        glyph.dataset.done = '1';
        Store.complete(keyOf(l), 2);
        stageEl.querySelector('svg').classList.add('alive');
        setTimeout(() => App.reward(), 1200);
      }
    });
    App.show('letters');
    setTimeout(() => sayIt(l), 350);
  }

  document.getElementById('letters-speak').addEventListener('click', () => {
    Sound.click();
    if (current) sayIt(current);
  });

  App.buildPalette(document.getElementById('letters-palette'), c => color = c);

  /* .alive cần class coloring-stage để có hiệu ứng — thêm cho stage chữ */
  stageEl.classList.add('coloring-stage');
})();
