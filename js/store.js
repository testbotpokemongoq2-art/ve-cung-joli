/* Lưu tiến độ, ví sao, vật phẩm, cài đặt và thời gian chơi */
const Store = (() => {
  const KEY = 'joli-progress-v1';
  let data = {
    stars: 0,            // tổng sao kiếm được
    spent: 0,            // sao đã tiêu ở cửa hàng
    done: {},            // { 'coloring:cat': 3, ... }
    owned: {},           // vật phẩm đã mua { 'stamps-animals': 1 }
    settings: { sound: true, voice: true, en: true, limit: 0 }, // limit phút/ngày, 0 = không giới hạn
    play: { date: '', mins: 0 },
    tickets: { count: 0, lastDate: '', streak: 0, log: [] }, // vé chăm chỉ
    gifts: { g20: '', g50: '', g100: '' }                    // tên quà thật bố mẹ tự đặt
  };

  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      data = Object.assign(data, saved);
      data.settings = Object.assign({ sound: true, voice: true, en: true, limit: 0 }, saved.settings || {});
      data.play = Object.assign({ date: '', mins: 0 }, saved.play || {});
      data.owned = saved.owned || {};
      data.spent = saved.spent || 0;
      data.tickets = Object.assign({ count: 0, lastDate: '', streak: 0, log: [] }, saved.tickets || {});
      data.gifts = Object.assign({ g20: '', g50: '', g100: '' }, saved.gifts || {});
    }
  } catch (e) {}

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {}
  }
  const todayStr = () => new Date().toISOString().slice(0, 10);

  return {
    // số sao có thể tiêu (hiển thị ở mọi nơi)
    getStars() { return Math.max(0, data.stars - data.spent); },
    totalEarned() { return data.stars; },
    starsFor(id) { return data.done[id] || 0; },
    isDone(id) { return !!data.done[id]; },
    complete(id, stars = 3) {
      const old = data.done[id] || 0;
      if (stars > old) {
        data.stars += (stars - old);
        data.done[id] = stars;
        save();
        return stars - old;
      }
      return 0;
    },
    doneCount(prefix) {
      return Object.keys(data.done).filter(k => k.startsWith(prefix)).length;
    },
    // cửa hàng sao
    spend(n) {
      if (this.getStars() >= n) { data.spent += n; save(); return true; }
      return false;
    },
    own(id) { data.owned[id] = 1; save(); },
    isOwned(id) { return !!data.owned[id]; },
    // cài đặt
    setting(k) { return data.settings[k]; },
    setSetting(k, v) { data.settings[k] = v; save(); },
    // thời gian chơi
    addPlayMinute() {
      const t = todayStr();
      if (data.play.date !== t) data.play = { date: t, mins: 0 };
      data.play.mins++;
      save();
    },
    todayMins() { return data.play.date === todayStr() ? data.play.mins : 0; },
    todayStr,
    /* ===== Vé Chăm Chỉ =====
       Mỗi ngày làm 1 trang bài tập (viết chữ / đồ số / toán / tập nét) được bố mẹ tặng 1 vé.
       Chuỗi 7 ngày liên tục → +2 vé thưởng. Mốc 20/50/100 vé nhận quà. */
    tickets() { return data.tickets; },
    canAwardTicket() { return data.tickets.lastDate !== todayStr(); },
    awardTicket(type) {
      if (!this.canAwardTicket()) return null;
      const t = todayStr();
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      data.tickets.streak = (data.tickets.lastDate === yesterday) ? data.tickets.streak + 1 : 1;
      let gained = 1;
      let streakBonus = false;
      if (data.tickets.streak > 0 && data.tickets.streak % 7 === 0) { gained += 2; streakBonus = true; }
      data.tickets.count += gained;
      data.tickets.lastDate = t;
      data.tickets.log.unshift({ date: t, type, gained });
      if (data.tickets.log.length > 120) data.tickets.log.pop();
      save();
      return { gained, streak: data.tickets.streak, streakBonus, total: data.tickets.count };
    },
    gifts() { return data.gifts; },
    setGift(k, v) { data.gifts[k] = v; save(); }
  };
})();
