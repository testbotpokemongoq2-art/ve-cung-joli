/* Chế độ Tô Màu: chọn chủ đề → chọn tranh (mở khóa dần) → tô */
(() => {
  const themeList = document.getElementById('theme-list');
  const picGrid = document.getElementById('picture-grid');
  const stage = document.getElementById('coloring-stage');
  const paletteEl = document.getElementById('coloring-palette');
  const progressBar = document.getElementById('coloring-progress-bar');

  let currentTheme = null;
  let currentPic = null;
  let currentColor = App.COLORS[0];

  /* Tên tiếng Anh — hiện song ngữ và đọc khi tô xong */
  const EN_NAMES = {
    fish: 'Fish', chick: 'Chick', cat: 'Cat', butterfly: 'Butterfly', owl: 'Owl', dino: 'Dinosaur',
    sun: 'Sun', apple: 'Apple', flower: 'Flower', mushroom: 'Mushroom', tree: 'Tree', rainbow: 'Rainbow',
    car: 'Car', boat: 'Boat', plane: 'Airplane', rocket: 'Rocket',
    icecream: 'Ice cream', lollipop: 'Lollipop', crown: 'Crown', balloons: 'Balloons',
    cake: 'Birthday cake', castle: 'Castle'
  };

  const picsOf = t => COLORING_PICTURES.filter(p => p.theme === t)
    .sort((a, b) => a.level - b.level);
  const keyOf = p => 'coloring:' + p.id;

  /* Tranh được mở khóa nếu là 1 trong 2 tranh đầu, hoặc tranh trước đó đã tô xong */
  function isUnlocked(theme, index) {
    if (index < 2) return true;
    const pics = picsOf(theme);
    return Store.isDone(keyOf(pics[index - 1]));
  }

  /* ----- Danh sách chủ đề ----- */
  App.hooks['themes'] = () => {
    themeList.innerHTML = '';
    COLORING_THEMES.forEach(t => {
      const pics = picsOf(t.id);
      const done = pics.filter(p => Store.isDone(keyOf(p))).length;
      const card = document.createElement('button');
      card.className = 'theme-card';
      card.style.background = t.color;
      card.innerHTML = `<span class="theme-icon">${t.icon}</span>
        <span class="theme-info">
          <span class="theme-name">${t.name}</span><br>
          <span class="theme-progress">Đã tô ${done}/${pics.length} tranh ${done === pics.length ? '🏆' : ''}</span>
        </span>`;
      card.addEventListener('click', () => { Sound.click(); currentTheme = t; App.show('pictures'); });
      themeList.appendChild(card);
    });
  };

  /* ----- Lưới tranh trong chủ đề ----- */
  App.hooks['pictures'] = () => {
    if (!currentTheme) { App.show('themes'); return; }
    document.getElementById('pictures-title').textContent = currentTheme.icon + ' ' + currentTheme.name;
    picGrid.innerHTML = '';
    picsOf(currentTheme.id).forEach((p, i) => {
      const unlocked = isUnlocked(currentTheme.id, i);
      const stars = Store.starsFor(keyOf(p));
      const card = document.createElement('button');
      card.className = 'pic-card' + (unlocked ? '' : ' locked');
      card.innerHTML = `${p.svg}
        <span class="pic-name">${p.name}</span>
        <span class="pic-level level-${p.level}">${['Dễ', 'Vừa', 'Khó'][p.level - 1]}</span>
        <span class="pic-stars">${stars ? '⭐'.repeat(stars) : ''}</span>
        ${unlocked ? '' : '<span class="pic-lock">🔒</span>'}`;
      card.addEventListener('click', () => {
        if (!unlocked) { Sound.tryAgain(); return; }
        Sound.click(); openPicture(p);
      });
      picGrid.appendChild(card);
    });
  };

  /* ----- Màn tô màu ----- */
  function openPicture(pic) {
    currentPic = pic;
    const en = Store.setting('en') && EN_NAMES[pic.id] ? ' · ' + EN_NAMES[pic.id] : '';
    document.getElementById('coloring-title').textContent = pic.emoji + ' ' + pic.name + en;
    stage.innerHTML = pic.svg;
    progressBar.style.width = '0';
    const svg = stage.querySelector('svg');
    svg.querySelectorAll('.region').forEach(r => {
      r.addEventListener('click', () => {
        r.setAttribute('fill', currentColor);
        r.dataset.colored = '1';
        Sound.pop();
        checkProgress(svg);
      });
    });
    App.show('coloring');
  }

  function checkProgress(svg) {
    const regions = svg.querySelectorAll('.region');
    const colored = svg.querySelectorAll('.region[data-colored]');
    const pct = Math.round(colored.length / regions.length * 100);
    progressBar.style.width = pct + '%';
    if (colored.length === regions.length) {
      Store.complete(keyOf(currentPic), 3);
      svg.classList.add('alive');       // tranh sống dậy!
      Sound.tada();
      // thưởng thêm nếu là thử thách hôm nay
      const dailyKey = 'daily:' + Store.todayStr();
      if (currentPic.id === dailyPic().id && !Store.isDone(dailyKey)) {
        Store.complete(dailyKey, 2);
        if (window.joliToast) setTimeout(() => window.joliToast('🎉 +2 ⭐ hoàn thành Thử Thách Hôm Nay!'), 400);
      }
      // đọc song ngữ: tên tiếng Việt rồi tiếng Anh giọng bản xứ
      setTimeout(() => {
        speakVi(currentPic.name + '!');
        if (Store.setting('en') && EN_NAMES[currentPic.id])
          setTimeout(() => speakEn(EN_NAMES[currentPic.id]), 1400);
      }, 600);
      setTimeout(() => App.reward(), 1500); // ngắm tranh nhảy múa rồi mới khen; đóng lại vẫn ở màn tô màu
    }
  }

  document.getElementById('coloring-reset').addEventListener('click', () => {
    if (currentPic) { Sound.click(); openPicture(currentPic); }
  });

  /* Lưu tranh tô màu vào Album */
  document.getElementById('coloring-save').addEventListener('click', () => {
    const svg = stage.querySelector('svg');
    if (!svg || !currentPic) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 800; c.height = 800;
      const cc = c.getContext('2d');
      cc.fillStyle = '#fff'; cc.fillRect(0, 0, 800, 800);
      cc.drawImage(img, 0, 0, 800, 800);
      Gallery.add(c, currentPic.name);
      Sound.tada();
      if (window.joliToast) window.joliToast('Đã lưu vào Album Của Bé 🖼️');
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  });

  /* ===== In tranh ra giấy: xuất bản nét đen trắng để bố mẹ in cho bé tô bằng bút màu thật ===== */
  document.getElementById('coloring-print').addEventListener('click', () => {
    if (!currentPic) return;
    Sound.click();
    const tmp = document.createElement('div');
    tmp.innerHTML = currentPic.svg;
    tmp.querySelectorAll('.region').forEach(r => r.setAttribute('fill', '#ffffff')); // bỏ hết màu
    const xml = new XMLSerializer().serializeToString(tmp.querySelector('svg'));
    const img = new Image();
    img.onload = async () => {
      const c = document.createElement('canvas');
      c.width = 1600; c.height = 1600;
      const cc = c.getContext('2d');
      cc.fillStyle = '#fff'; cc.fillRect(0, 0, 1600, 1600);
      cc.drawImage(img, 0, 0, 1600, 1600);
      const FS = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem;
      const SH = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Share;
      if (FS && SH) {
        try {
          const path = 'print-' + currentPic.id + '.png';
          await FS.writeFile({ path, data: c.toDataURL('image/png').split(',')[1], directory: 'CACHE' });
          const uri = await FS.getUri({ path, directory: 'CACHE' });
          await SH.share({ title: 'In tranh ' + currentPic.name, files: [uri.uri] });
        } catch (e) {}
      } else {
        const a = document.createElement('a');
        a.download = 'in-tranh-' + currentPic.id + '.png';
        a.href = c.toDataURL('image/png');
        a.click();
      }
      if (window.joliToast) window.joliToast('Chọn máy in hoặc lưu ảnh để in cho bé tô 🖨️');
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  });

  /* ===== Thử thách hôm nay: mỗi ngày một tranh, tô xong +2 sao ===== */
  function dailyPic() {
    const now = new Date();
    const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    return COLORING_PICTURES[doy % COLORING_PICTURES.length];
  }

  App.refreshDailyBanner = () => {
    const banner = document.getElementById('daily-banner');
    if (!banner) return;
    const pic = dailyPic();
    const done = Store.isDone('daily:' + Store.todayStr());
    banner.classList.toggle('done', done);
    banner.innerHTML = done
      ? `✅ Thử thách hôm nay xong rồi: <b>${pic.emoji} ${pic.name}</b> — mai lại có tranh mới nhé!`
      : `📅 Thử thách hôm nay: tô tranh <b>${pic.emoji} ${pic.name}</b> → nhận <b>+2 ⭐</b>`;
  };

  document.getElementById('daily-banner').addEventListener('click', () => {
    Sound.click();
    const pic = dailyPic();
    currentTheme = COLORING_THEMES.find(t => t.id === pic.theme);
    openPicture(pic); // thử thách được mở thẳng, kể cả tranh chưa mở khóa
  });

  /* Cho phép nơi khác mở thẳng một tranh */
  App.openColoringPicture = picId => {
    const pic = COLORING_PICTURES.find(p => p.id === picId);
    if (!pic) return;
    currentTheme = COLORING_THEMES.find(t => t.id === pic.theme);
    openPicture(pic);
  };

  App.buildPalette(paletteEl, c => currentColor = c);
})();
