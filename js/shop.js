/* Cửa Hàng Sao: đổi sao lấy bộ con dấu mới và nền tranh mới */
const SHOP_ITEMS = [
  { id: 'stamps-animals', icon: '🐶', name: 'Bộ Dấu Thú Cưng', desc: '🐶 🐼 🦄 🐸 🐰', cost: 15, type: 'stamps', items: ['🐶', '🐼', '🦄', '🐸', '🐰'] },
  { id: 'stamps-food',    icon: '🍩', name: 'Bộ Dấu Đồ Ngọt',  desc: '🍕 🍩 🍓 🧁 🍭', cost: 15, type: 'stamps', items: ['🍕', '🍩', '🍓', '🧁', '🍭'] },
  { id: 'stamps-magic',   icon: '🧚', name: 'Bộ Dấu Cổ Tích',  desc: '🧚 🦖 🧜‍♀️ 👑 🪐', cost: 25, type: 'stamps', items: ['🧚', '🦖', '🧜‍♀️', '👑', '🪐'] },
  { id: 'bg-space',       icon: '🌌', name: 'Nền Vũ Trụ',      desc: 'Vẽ giữa các vì sao', cost: 20, type: 'bg', bg: 'space', label: '🌌 Vũ Trụ' },
  { id: 'bg-candy',       icon: '🍬', name: 'Nền Xứ Kẹo',      desc: 'Ngọt ngào màu hồng', cost: 20, type: 'bg', bg: 'candy', label: '🍬 Xứ Kẹo' }
];

(() => {
  const listEl = document.getElementById('shop-list');

  App.hooks['shop'] = render;

  function render() {
    listEl.innerHTML = '';
    SHOP_ITEMS.forEach(item => {
      const owned = Store.isOwned(item.id);
      const row = document.createElement('div');
      row.className = 'shop-item';
      row.innerHTML = `<span class="shop-icon">${item.icon}</span>
        <span class="shop-info">
          <span class="shop-name">${item.name}</span><br>
          <span class="shop-desc">${item.desc}</span>
        </span>`;
      const btn = document.createElement('button');
      btn.className = 'shop-buy' + (owned ? ' owned' : '');
      btn.textContent = owned ? 'Đã có ✓' : `⭐ ${item.cost}`;
      if (!owned) btn.addEventListener('click', () => buy(item));
      row.appendChild(btn);
      listEl.appendChild(row);
    });
  }

  function buy(item) {
    if (Store.spend(item.cost)) {
      Store.own(item.id);
      Sound.tada();
      speakPraise('Bé đổi được ' + item.name + ' rồi!');
      App.updateStars();
      render();
    } else {
      Sound.tryAgain();
      if (window.joliToast) window.joliToast(`Chưa đủ ${item.cost} sao — bé tô thêm tranh để kiếm sao nhé! 💪`);
    }
  }
})();
