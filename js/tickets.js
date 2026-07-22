/* Vé Chăm Chỉ — màn hình của bé: xem vé, chuỗi ngày chăm, và đường đua tới các mốc quà.
   Bố mẹ tặng vé trong Góc Bố Mẹ (sau khi bé làm xong 1 trang bài tập mỗi ngày). */
const TICKET_MILESTONES = [
  { at: 20,  name: 'Quà Nhỏ',  icon: '🎁', bonus: 'Mở khóa Bộ Dấu Cổ Tích trong app', unlock: 'stamps-magic' },
  { at: 50,  name: 'Quà Vừa',  icon: '🎀', bonus: 'Mở khóa Nền Vũ Trụ + Nền Xứ Kẹo', unlock: ['bg-space', 'bg-candy'] },
  { at: 100, name: 'Quà Lớn',  icon: '🏆', bonus: 'Huy hiệu HỌA SĨ CHĂM CHỈ vàng óng', unlock: null }
];

(() => {
  const body = document.getElementById('tickets-body');

  App.updateTicketCount = () => {
    const el = document.getElementById('ticket-count');
    const n = Store.tickets().count;
    if (el) el.textContent = n ? `(${n})` : '';
  };

  /* Tự mở khóa quà trong app khi đạt mốc */
  App.checkTicketUnlocks = () => {
    const count = Store.tickets().count;
    TICKET_MILESTONES.forEach(m => {
      if (count >= m.at && m.unlock) {
        (Array.isArray(m.unlock) ? m.unlock : [m.unlock]).forEach(id => {
          if (!Store.isOwned(id)) Store.own(id);
        });
      }
    });
  };

  App.hooks['tickets'] = () => {
    const t = Store.tickets();
    const gifts = Store.gifts();
    const giftNames = { g20: gifts.g20, g50: gifts.g50, g100: gifts.g100 };
    const today = Store.canAwardTicket()
      ? `<div class="ticket-today no">✍️ Hôm nay bé làm 1 trang bài tập (viết chữ, đồ số, làm toán...) rồi nhờ bố mẹ tặng vé nhé!</div>`
      : `<div class="ticket-today yes">✅ Hôm nay bé đã nhận vé rồi — giỏi lắm!</div>`;

    let html = `
      <div class="ticket-hero">
        <div class="tk-count">🎟️ ${t.count}</div>
        <div class="tk-label">vé chăm chỉ của bé</div>
        ${t.streak >= 2 ? `<div class="tk-streak">🔥 Chuỗi ${t.streak} ngày chăm liên tục!</div>` : ''}
        ${t.streak >= 2 ? `<div class="tk-label">đủ 7 ngày liền được +2 vé thưởng</div>` : ''}
      </div>
      ${today}`;

    TICKET_MILESTONES.forEach((m, i) => {
      const pct = Math.min(100, Math.round(t.count / m.at * 100));
      const done = t.count >= m.at;
      const giftKey = ['g20', 'g50', 'g100'][i];
      const realGift = giftNames[giftKey] || 'Bí mật của bố mẹ 🤫';
      html += `
        <div class="milestone ${done ? 'done' : ''}">
          <div class="milestone-head">
            <span>${m.icon} ${m.name} — mốc ${m.at} vé</span>
            <span>${done ? 'ĐẠT RỒI! 🎉' : t.count + '/' + m.at}</span>
          </div>
          <div class="milestone-bar"><div class="milestone-fill" style="width:${pct}%"></div></div>
          <div class="milestone-gift">🎮 Trong app: ${m.bonus}<br>🎁 Quà thật: ${realGift}</div>
        </div>`;
    });

    if (t.count >= 100) {
      html += `<div class="ticket-hero" style="background:linear-gradient(135deg,#fff3c9,#ffe08a)">
        <div class="tk-count">🏆</div>
        <div class="tk-label" style="color:#8a5a00;font-size:19px;font-weight:900">HỌA SĨ CHĂM CHỈ</div>
        <div class="tk-label" style="color:#a97b00">Chứng nhận dành cho bé ngoan học giỏi!</div>
      </div>`;
    }
    body.innerHTML = html;
    App.checkTicketUnlocks();
  };

  App.updateTicketCount();
})();
