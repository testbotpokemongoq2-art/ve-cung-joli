/* Góc Bố Mẹ: khóa trẻ em (giữ 3 giây), thống kê, hẹn giờ chơi, tặng Vé Chăm Chỉ,
   đặt tên quà, bật/tắt âm thanh, kiểm tra cập nhật */
const APP_VERSION = '3.1';
/* Muốn cập nhật từ xa: đưa file version.json + APK lên mạng (vd GitHub Releases)
   rồi điền link version.json vào đây. Xem HUONG-DAN.md mục "Cập nhật app". */
const UPDATE_URL = '';

(() => {
  const gate = document.getElementById('parent-gate');
  const lock = document.getElementById('time-lock');
  const body = document.getElementById('parent-body');
  let extraMins = 0; // phút cộng thêm trong phiên khi bố mẹ mở khóa

  /* ===== Nút giữ 3 giây (khóa trẻ em) ===== */
  function holdButton(btn, onDone) {
    let timer = null;
    const fill = document.createElement('span');
    fill.className = 'fill';
    btn.prepend(fill);
    const startHold = e => {
      e.preventDefault();
      btn.classList.add('holding');
      timer = setTimeout(() => { btn.classList.remove('holding'); onDone(); }, 3000);
    };
    const cancel = () => {
      btn.classList.remove('holding');
      if (timer) { clearTimeout(timer); timer = null; }
    };
    btn.addEventListener('pointerdown', startHold);
    btn.addEventListener('pointerup', cancel);
    btn.addEventListener('pointerleave', cancel);
  }

  document.getElementById('btn-parent').addEventListener('click', () => {
    Sound.click();
    gate.classList.remove('hidden');
  });
  document.getElementById('gate-cancel').addEventListener('click', () => {
    Sound.click();
    gate.classList.add('hidden');
  });
  holdButton(document.getElementById('gate-hold'), () => {
    gate.classList.add('hidden');
    Sound.ding();
    App.show('parent');
  });
  holdButton(document.getElementById('lock-hold'), () => {
    extraMins += 15;
    lock.classList.add('hidden');
    Sound.ding();
  });

  /* ===== Theo dõi thời gian chơi + khóa khi hết giờ ===== */
  setInterval(() => {
    Store.addPlayMinute();
    const limit = Store.setting('limit');
    if (limit > 0 && Store.todayMins() >= limit + extraMins &&
        !document.getElementById('screen-parent').classList.contains('active')) {
      lock.classList.remove('hidden');
    }
  }, 60000);

  /* ===== Màn hình Góc Bố Mẹ ===== */
  App.hooks['parent'] = render;

  function toggleBtn(key) {
    return `<button class="toggle ${Store.setting(key) ? 'on' : ''}" data-toggle="${key}"></button>`;
  }

  function render() {
    const t = Store.tickets();
    const gifts = Store.gifts();
    const canAward = Store.canAwardTicket();
    const limit = Store.setting('limit');
    body.innerHTML = `
      <div class="parent-card">
        <h3>🎟️ Tặng Vé Chăm Chỉ hôm nay</h3>
        <p class="parent-note" style="margin-top:0">Bé làm xong 1 trang bài tập trên giấy (tập viết chữ, đồ số, làm toán, tập nét...) thì chọn loại bài và bấm tặng. Mỗi ngày 1 vé; chuỗi 7 ngày liền bé được +2 vé thưởng.</p>
        ${canAward ? `
        <div class="chips-row" id="award-types">
          <button class="p-chip active" data-type="✍️ Tập viết chữ">✍️ Tập viết chữ</button>
          <button class="p-chip" data-type="🔢 Đồ số">🔢 Đồ số</button>
          <button class="p-chip" data-type="➕ Làm toán">➕ Làm toán</button>
          <button class="p-chip" data-type="✏️ Tập nét">✏️ Tập nét</button>
        </div>
        <button id="award-btn" class="btn-big" style="margin-top:12px;width:100%">🎟️ Tặng bé 1 vé</button>`
        : `<p style="color:#1d7a1d;font-weight:800">✅ Hôm nay đã tặng vé rồi (chuỗi ${t.streak} ngày)</p>`}
      </div>

      <div class="parent-card">
        <h3>🎁 Tên quà thật cho các mốc vé</h3>
        <p class="parent-note" style="margin-top:0">Bé sẽ nhìn thấy tên quà trong màn hình Vé Chăm Chỉ — để trống thì hiện "Bí mật 🤫".</p>
        <input class="gift-input" data-gift="g20" placeholder="Mốc 20 vé (vd: đi ăn kem)" value="${gifts.g20 || ''}">
        <input class="gift-input" data-gift="g50" placeholder="Mốc 50 vé (vd: bộ bút màu mới)" value="${gifts.g50 || ''}">
        <input class="gift-input" data-gift="g100" placeholder="Mốc 100 vé (vd: đi công viên)" value="${gifts.g100 || ''}">
      </div>

      <div class="parent-card">
        <h3>📊 Tiến độ của bé</h3>
        <div class="stat-row"><span>⭐ Sao kiếm được</span><b>${Store.totalEarned()}</b></div>
        <div class="stat-row"><span>🖍️ Tranh tô màu</span><b>${Store.doneCount('coloring:')}/22</b></div>
        <div class="stat-row"><span>🔢 Tô theo số</span><b>${Store.doneCount('cbn:')}/6</b></div>
        <div class="stat-row"><span>✍️ Đồ nét</span><b>${Store.doneCount('tracing:')}/15</b></div>
        <div class="stat-row"><span>✨ Vẽ từng bước</span><b>${Store.doneCount('steps:')}/6</b></div>
        <div class="stat-row"><span>🔤 Chữ cái</span><b>${Store.doneCount('letters:')}/16</b></div>
        <div class="stat-row"><span>🎟️ Vé chăm chỉ</span><b>${t.count} (chuỗi ${t.streak} ngày)</b></div>
        <div class="stat-row"><span>⏱️ Chơi hôm nay</span><b>${Store.todayMins()} phút</b></div>
      </div>

      <div class="parent-card">
        <h3>⏰ Giới hạn giờ chơi mỗi ngày</h3>
        <div class="chips-row" id="limit-chips">
          ${[0, 15, 30, 45, 60].map(m =>
            `<button class="p-chip ${limit === m ? 'active' : ''}" data-limit="${m}">${m === 0 ? 'Không giới hạn' : m + ' phút'}</button>`
          ).join('')}
        </div>
      </div>

      <div class="parent-card">
        <h3>🔧 Cài đặt</h3>
        <div class="toggle-row"><span>🔊 Âm thanh vui nhộn</span>${toggleBtn('sound')}</div>
        <div class="toggle-row"><span>🗣️ Giọng đọc khen bé</span>${toggleBtn('voice')}</div>
        <div class="toggle-row"><span>🌍 Song ngữ Việt - Anh</span>${toggleBtn('en')}</div>
      </div>

      <div class="parent-card">
        <h3>📲 Phiên bản & Cập nhật</h3>
        <div class="stat-row"><span>Phiên bản hiện tại</span><b>${APP_VERSION}</b></div>
        <button id="check-update" class="btn-big btn-secondary" style="margin-top:12px;width:100%">🔄 Kiểm tra cập nhật</button>
        <p class="parent-note">Cách cập nhật: chép file APK mới vào điện thoại và mở lên — app sẽ <b>cài đè</b> lên bản cũ, giữ nguyên toàn bộ sao, vé và tranh của bé. Không cần gỡ app.</p>
      </div>

      <div class="parent-card">
        <h3>⚠️ Khu vực nguy hiểm</h3>
        <button id="reset-all" class="btn-big btn-danger" style="width:100%">🗑️ Xóa toàn bộ dữ liệu</button>
      </div>`;

    /* gắn sự kiện */
    let awardType = '✍️ Tập viết chữ';
    body.querySelectorAll('#award-types .p-chip').forEach(c => c.addEventListener('click', () => {
      body.querySelectorAll('#award-types .p-chip').forEach(x => x.classList.remove('active'));
      c.classList.add('active');
      awardType = c.dataset.type;
      Sound.click();
    }));
    const awardBtn = document.getElementById('award-btn');
    if (awardBtn) awardBtn.addEventListener('click', () => {
      const r = Store.awardTicket(awardType);
      if (r) {
        Sound.tada();
        speakPraise(r.streakBonus
          ? 'Tuyệt vời! Bé chăm bảy ngày liền, được ba vé luôn!'
          : 'Bé chăm chỉ quá! Được một vé rồi!');
        App.checkTicketUnlocks();
        App.updateTicketCount();
        render();
      }
    });
    body.querySelectorAll('.gift-input').forEach(inp => inp.addEventListener('change', () => {
      Store.setGift(inp.dataset.gift, inp.value.trim());
      Sound.click();
    }));
    body.querySelectorAll('#limit-chips .p-chip').forEach(c => c.addEventListener('click', () => {
      Store.setSetting('limit', +c.dataset.limit);
      Sound.click();
      render();
    }));
    body.querySelectorAll('.toggle').forEach(tg => tg.addEventListener('click', () => {
      const k = tg.dataset.toggle;
      Store.setSetting(k, !Store.setting(k));
      tg.classList.toggle('on');
      Sound.click();
    }));
    document.getElementById('check-update').addEventListener('click', checkUpdate);

    let resetArmed = false;
    const resetBtn = document.getElementById('reset-all');
    resetBtn.addEventListener('click', () => {
      if (!resetArmed) {
        resetArmed = true;
        resetBtn.textContent = 'Bấm lần nữa để XÓA HẾT (không hoàn tác được!)';
        Sound.tryAgain();
        setTimeout(() => { resetArmed = false; resetBtn.textContent = '🗑️ Xóa toàn bộ dữ liệu'; }, 4000);
        return;
      }
      localStorage.clear();
      location.reload();
    });
  }

  async function checkUpdate() {
    Sound.click();
    if (!UPDATE_URL) {
      alert('Chưa cấu hình máy chủ cập nhật.\n\nCách cập nhật thủ công: chép file VeCungJOLI.apk phiên bản mới vào điện thoại rồi mở lên — app sẽ cài đè, giữ nguyên dữ liệu của bé.\n\n(Muốn có nút cập nhật tự động: đưa APK lên mạng rồi điền UPDATE_URL trong js/parent.js — xem HUONG-DAN.md)');
      return;
    }
    try {
      const r = await fetch(UPDATE_URL + '?t=' + Date.now());
      const info = await r.json();
      if (info.version && info.version !== APP_VERSION && info.apkUrl) {
        if (confirm(`Có phiên bản mới ${info.version}!\n${info.notes || ''}\n\nTải về ngay?`)) {
          window.open(info.apkUrl, '_blank');
        }
      } else {
        alert('Bạn đang dùng phiên bản mới nhất (' + APP_VERSION + ') 👍');
      }
    } catch (e) {
      alert('Không kiểm tra được — kiểm tra kết nối mạng nhé.');
    }
  }

  /* ===== Làm mới màn hình chính mỗi lần quay về ===== */
  App.hooks['home'] = () => {
    App.updateStars();
    if (App.updateGalleryCount) App.updateGalleryCount();
    if (App.updateTicketCount) App.updateTicketCount();
    if (App.refreshDailyBanner) App.refreshDailyBanner();
  };
  /* chạy 1 lần khi mở app */
  App.hooks['home']();
})();
