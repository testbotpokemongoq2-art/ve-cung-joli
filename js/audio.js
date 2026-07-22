/* Âm thanh vui nhộn — tạo bằng Web Audio API, không cần file âm thanh */
const Sound = (() => {
  let ctx = null;
  function ac() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const soundOn = () => typeof Store === 'undefined' || Store.setting('sound') !== false;

  function tone(freq, time, dur, type = 'sine', vol = 0.25) {
    const c = ac();
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, time);
    g.gain.exponentialRampToValueAtTime(0.001, time + dur);
    o.connect(g).connect(c.destination);
    o.start(time); o.stop(time + dur);
  }

  return {
    pop() {
      if (!soundOn()) return;
      try {
        const c = ac(), t = c.currentTime;
        const o = c.createOscillator(), g = c.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(380, t);
        o.frequency.exponentialRampToValueAtTime(720, t + 0.09);
        g.gain.setValueAtTime(0.3, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        o.connect(g).connect(c.destination);
        o.start(t); o.stop(t + 0.13);
      } catch (e) {}
    },
    click() {
      if (!soundOn()) return;
      try { tone(660, ac().currentTime, 0.08, 'triangle', 0.18); } catch (e) {}
    },
    ding() {
      if (!soundOn()) return;
      try {
        const t = ac().currentTime;
        tone(880, t, 0.15, 'sine', 0.2);
        tone(1320, t + 0.02, 0.18, 'sine', 0.12);
      } catch (e) {}
    },
    tada() {
      if (!soundOn()) return;
      try {
        const t = ac().currentTime;
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((f, i) => tone(f, t + i * 0.13, 0.35, 'triangle', 0.25));
        tone(1318.5, t + 0.55, 0.6, 'sine', 0.2);
      } catch (e) {}
    },
    tryAgain() {
      if (!soundOn()) return;
      try {
        const t = ac().currentTime;
        tone(392, t, 0.2, 'sine', 0.18);
        tone(330, t + 0.18, 0.3, 'sine', 0.18);
      } catch (e) {}
    }
  };
})();

/* ===== Giọng đọc =====
   Ưu tiên tuyệt đối giọng vi-VN "xịn" của máy (Google TTS trên Android đọc tiếng Việt
   chuẩn người Việt). Nếu máy không có giọng tiếng Việt thì im lặng, không đọc giọng lơ lớ. */
function pickVoice(langPrefix) {
  try {
    const voices = speechSynthesis.getVoices();
    // ưu tiên: đúng vùng (vi-VN) > bắt đầu bằng vi > tên chứa Vietnam
    return voices.find(v => v.lang && v.lang.replace('_', '-').toLowerCase() === langPrefix.toLowerCase())
        || voices.find(v => v.lang && v.lang.toLowerCase().startsWith(langPrefix.split('-')[0].toLowerCase()))
        || voices.find(v => /vietnam/i.test(v.name) && langPrefix.startsWith('vi'))
        || null;
  } catch (e) { return null; }
}

function speakText(text, lang, opts) {
  try {
    if (!('speechSynthesis' in window)) return;
    if (typeof Store !== 'undefined' && Store.setting('voice') === false) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = (opts && opts.rate) || 0.88;   // đọc chậm rãi cho bé nghe rõ
    u.pitch = (opts && opts.pitch) || 1.1;
    const voice = pickVoice(lang);
    if (voice) u.voice = voice;
    else if (lang.startsWith('vi')) return;  // không có giọng Việt chuẩn thì thôi, không đọc sai
    speechSynthesis.speak(u);
  } catch (e) {}
}

function speakPraise(text) { speakText(text, 'vi-VN', { pitch: 1.15 }); }
function speakVi(text) { speakText(text, 'vi-VN'); }
function speakEn(text) { speakText(text, 'en-US', { rate: 0.85 }); }

/* Nạp sẵn danh sách giọng (một số máy trả về rỗng lần đầu) */
try {
  speechSynthesis.getVoices();
  speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
} catch (e) {}
