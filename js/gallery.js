/* Album Của Bé — lưu tranh vào bộ nhớ app, xem lại, chia sẻ, xóa */
const Gallery = (() => {
  const IDX_KEY = 'joli-gallery-v1';
  const MAX_ITEMS = 40;
  const FS = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem;
  const SH = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Share;

  let index = [];
  try { index = JSON.parse(localStorage.getItem(IDX_KEY) || '[]'); } catch (e) {}

  function saveIndex() {
    try { localStorage.setItem(IDX_KEY, JSON.stringify(index)); }
    catch (e) {
      // đầy bộ nhớ → bỏ bớt tranh cũ nhất rồi thử lại
      while (index.length > 3) {
        index.pop();
        try { localStorage.setItem(IDX_KEY, JSON.stringify(index)); return; } catch (e2) {}
      }
    }
  }

  function thumbnail(canvas, maxSide) {
    const scale = Math.min(1, maxSide / Math.max(canvas.width, canvas.height));
    const t = document.createElement('canvas');
    t.width = Math.round(canvas.width * scale);
    t.height = Math.round(canvas.height * scale);
    const tc = t.getContext('2d');
    tc.fillStyle = '#fff'; tc.fillRect(0, 0, t.width, t.height);
    tc.drawImage(canvas, 0, 0, t.width, t.height);
    return t.toDataURL('image/jpeg', 0.82);
  }

  /* Lưu 1 canvas vào album */
  async function add(canvas, label) {
    const id = 'g' + Date.now();
    const item = { id, label: label || 'Tranh của bé', thumb: thumbnail(canvas, 480), file: null };
    if (FS()) {
      try {
        const base64 = canvas.toDataURL('image/png').split(',')[1];
        await FS().writeFile({ path: 'gallery/' + id + '.png', data: base64, directory: 'DATA', recursive: true });
        item.file = 'gallery/' + id + '.png';
      } catch (e) {}
    } else {
      item.full = thumbnail(canvas, 900); // trên trình duyệt lưu ngay trong localStorage
    }
    index.unshift(item);
    while (index.length > MAX_ITEMS) {
      const old = index.pop();
      if (old.file && FS()) { try { await FS().deleteFile({ path: old.file, directory: 'DATA' }); } catch (e) {} }
    }
    saveIndex();
    App.updateGalleryCount && App.updateGalleryCount();
    return item;
  }

  async function getFull(item) {
    if (item.file && FS()) {
      try {
        const r = await FS().readFile({ path: item.file, directory: 'DATA' });
        return 'data:image/png;base64,' + r.data;
      } catch (e) {}
    }
    return item.full || item.thumb;
  }

  async function remove(id) {
    const i = index.findIndex(x => x.id === id);
    if (i < 0) return;
    const item = index[i];
    if (item.file && FS()) { try { await FS().deleteFile({ path: item.file, directory: 'DATA' }); } catch (e) {} }
    index.splice(i, 1);
    saveIndex();
  }

  /* Chia sẻ (Android) hoặc tải về (trình duyệt) */
  async function share(item) {
    const dataUrl = await getFull(item);
    if (FS() && SH()) {
      try {
        const cachePath = 'share-' + item.id + '.png';
        await FS().writeFile({ path: cachePath, data: dataUrl.split(',')[1], directory: 'CACHE' });
        const uri = await FS().getUri({ path: cachePath, directory: 'CACHE' });
        await SH().share({ title: 'Tranh của bé vẽ bằng Vẽ Cùng JOLI', files: [uri.uri] });
        return true;
      } catch (e) { return false; }
    }
    const a = document.createElement('a');
    a.download = item.id + '.png';
    a.href = dataUrl;
    a.click();
    return true;
  }

  const list = () => index.slice();
  return { add, list, getFull, remove, share };
})();

/* ===== Màn hình Album ===== */
(() => {
  const grid = document.getElementById('gallery-grid');
  const empty = document.getElementById('gallery-empty');
  const viewer = document.getElementById('gallery-viewer');
  const viewerImg = document.getElementById('viewer-img');
  const btnShare = document.getElementById('viewer-share');
  const btnDelete = document.getElementById('viewer-delete');
  let current = null;
  let deleteArmed = false;

  App.updateGalleryCount = () => {
    const el = document.getElementById('gallery-count');
    const n = Gallery.list().length;
    if (el) el.textContent = n ? `(${n})` : '';
  };

  App.hooks['gallery'] = () => {
    const items = Gallery.list();
    grid.innerHTML = '';
    empty.classList.toggle('hidden', items.length > 0);
    items.forEach(item => {
      const card = document.createElement('button');
      card.className = 'pic-card';
      card.innerHTML = `<img class="pic-thumb" src="${item.thumb}" alt=""><span class="pic-name">${item.label}</span>`;
      card.addEventListener('click', async () => {
        Sound.click();
        current = item;
        deleteArmed = false;
        btnDelete.textContent = '🗑️ Xóa';
        viewerImg.src = await Gallery.getFull(item);
        viewer.classList.remove('hidden');
      });
      grid.appendChild(card);
    });
  };

  document.getElementById('viewer-close').addEventListener('click', () => {
    Sound.click(); viewer.classList.add('hidden');
  });
  btnShare.addEventListener('click', async () => {
    Sound.click();
    if (current) await Gallery.share(current);
  });
  btnDelete.addEventListener('click', async () => {
    if (!current) return;
    if (!deleteArmed) { // bấm lần 2 mới xóa thật, tránh bé lỡ tay
      deleteArmed = true;
      btnDelete.textContent = 'Chắc chưa? 🗑️';
      Sound.tryAgain();
      return;
    }
    await Gallery.remove(current.id);
    Sound.click();
    viewer.classList.add('hidden');
    App.updateGalleryCount();
    App.hooks['gallery']();
  });

  App.updateGalleryCount();
})();
