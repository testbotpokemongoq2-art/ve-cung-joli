/* Nét Vẽ Thần Kỳ — thư viện hình mẫu.
   Bé vẽ nguệch ngoạc → nhận dạng dáng nét → gợi ý hình → bé tô màu → hình chuyển động.
   anim: hiệu ứng cho cả hình; các nhóm con (rays, wheel, tail, wingL...) có hiệu ứng riêng trong CSS. */

function magicWrap(inner) {
  return '<svg class="magic-svg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">' +
    '<g fill="#ffffff" stroke="#333" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">' +
    inner + '</g></svg>';
}

const MAGIC_TEMPLATES = {
  sun: {
    name: 'Ông Mặt Trời', emoji: '☀️', anim: 'm-pulse 2.5s ease-in-out infinite',
    svg: magicWrap(`
      <g class="rays"><path class="region" d="M283 162 L340 180 L283 198 Z M271 226 L299 279 L246 251 Z M218 263 L200 320 L182 263 Z M154 251 L101 279 L129 226 Z M117 198 L60 180 L117 162 Z M129 134 L101 81 L154 109 Z M182 97 L200 40 L218 97 Z M246 109 L299 81 L271 134 Z"/></g>
      <circle class="region" cx="200" cy="180" r="72"/>
      <g pointer-events="none"><circle cx="175" cy="168" r="8" fill="#333"/><circle cx="225" cy="168" r="8" fill="#333"/><path d="M170 205 Q200 228 230 205" fill="none"/></g>`)
  },
  smiley: {
    name: 'Mặt Cười', emoji: '😊', anim: 'm-bounce 1.6s ease-in-out infinite',
    svg: magicWrap(`
      <circle class="region" cx="200" cy="200" r="130"/>
      <g pointer-events="none"><circle cx="155" cy="170" r="14" fill="#333"/><circle cx="245" cy="170" r="14" fill="#333"/><path d="M140 245 Q200 300 260 245" fill="none"/></g>`)
  },
  balloon: {
    name: 'Bóng Bay', emoji: '🎈', anim: 'm-float 3s ease-in-out infinite',
    svg: magicWrap(`
      <ellipse class="region" cx="200" cy="150" rx="95" ry="115"/>
      <path class="region" d="M200 265 L185 290 L215 290 Z"/>
      <g pointer-events="none"><path d="M200 290 Q185 330 205 360 Q215 375 205 390" fill="none"/></g>`)
  },
  apple: {
    name: 'Quả Táo', emoji: '🍎', anim: 'm-wobble 2.2s ease-in-out infinite',
    svg: magicWrap(`
      <path class="region" d="M195 118 Q193 85 212 68 L226 82 Q207 92 208 115 Z"/>
      <path class="region" d="M215 98 Q262 60 305 88 Q272 125 218 110 Z"/>
      <path class="region" d="M200 125 Q120 92 90 172 Q70 252 130 312 Q172 352 200 330 Q228 352 270 312 Q330 252 310 172 Q280 92 200 125 Z"/>`)
  },
  house: {
    name: 'Ngôi Nhà', emoji: '🏠', anim: 'm-bounce 2.4s ease-in-out infinite',
    svg: magicWrap(`
      <path class="region" d="M100 180 L300 180 L300 350 L100 350 Z"/>
      <path class="region" d="M80 180 L200 70 L320 180 Z"/>
      <path class="region" d="M175 350 L175 265 Q200 245 225 265 L225 350 Z"/>
      <path class="region" d="M120 210 L160 210 L160 250 L120 250 Z"/>
      <path class="region" d="M240 210 L280 210 L280 250 L240 250 Z"/>
      <g pointer-events="none"><path d="M140 210 L140 250 M120 230 L160 230 M260 210 L260 250 M240 230 L280 230" fill="none" stroke-width="3"/></g>`)
  },
  gift: {
    name: 'Hộp Quà', emoji: '🎁', anim: 'm-wobble 1.8s ease-in-out infinite',
    svg: magicWrap(`
      <path class="region" d="M100 190 L300 190 L300 350 L100 350 Z"/>
      <path class="region" d="M85 135 L315 135 L315 190 L85 190 Z"/>
      <path class="region" d="M185 190 L215 190 L215 350 L185 350 Z"/>
      <path class="region" d="M195 130 Q140 88 130 118 Q140 145 195 133 Z"/>
      <path class="region" d="M205 130 Q260 88 270 118 Q260 145 205 133 Z"/>`)
  },
  car: {
    name: 'Ô Tô', emoji: '🚗', anim: 'm-drive 2.6s ease-in-out infinite',
    svg: magicWrap(`
      <path class="region" d="M40 280 L40 242 Q40 222 70 220 L100 220 Q122 170 172 168 L240 168 Q292 172 312 220 L330 220 Q360 222 360 242 L360 280 Q360 294 340 294 L60 294 Q40 294 40 280 Z"/>
      <path class="region" d="M180 182 L237 182 Q272 185 286 218 L180 218 Z"/>
      <path class="region" d="M166 182 L132 182 Q116 196 107 218 L166 218 Z"/>
      <g class="wheel"><circle class="region" cx="110" cy="292" r="36"/><path pointer-events="none" d="M110 262 L110 322 M80 292 L140 292" fill="none" stroke-width="4"/></g>
      <g class="wheel"><circle class="region" cx="290" cy="292" r="36"/><path pointer-events="none" d="M290 262 L290 322 M260 292 L320 292" fill="none" stroke-width="4"/></g>`)
  },
  tree: {
    name: 'Cây Thông', emoji: '🎄', anim: 'm-sway 2.8s ease-in-out infinite', origin: '50% 100%',
    svg: magicWrap(`
      <path class="region" d="M180 300 L220 300 L220 365 L180 365 Z"/>
      <path class="region" d="M200 180 L320 300 L80 300 Z"/>
      <path class="region" d="M200 100 L300 220 L100 220 Z"/>
      <path class="region" d="M200 35 L280 140 L120 140 Z"/>
      <g pointer-events="none"><circle cx="180" cy="200" r="9" fill="none" stroke-width="4"/><circle cx="230" cy="270" r="9" fill="none" stroke-width="4"/><circle cx="160" cy="280" r="9" fill="none" stroke-width="4"/></g>`)
  },
  icecream: {
    name: 'Cây Kem', emoji: '🍦', anim: 'm-wobble 2s ease-in-out infinite',
    svg: magicWrap(`
      <path class="region" d="M140 222 L260 222 L200 380 Z"/>
      <circle class="region" cx="200" cy="185" r="72"/>
      <circle class="region" cx="200" cy="108" r="55"/>
      <circle class="region" cx="200" cy="42" r="18"/>
      <g pointer-events="none"><path d="M158 250 L228 250 M170 285 L215 285 M183 320 L205 320" fill="none" stroke-width="3"/></g>`)
  },
  boat: {
    name: 'Thuyền Buồm', emoji: '⛵', anim: 'm-rock 2.6s ease-in-out infinite', origin: '50% 85%',
    svg: magicWrap(`
      <path class="region" d="M210 100 Q292 160 300 262 L210 262 Z"/>
      <path class="region" d="M190 120 L190 262 L100 262 Q120 170 190 120 Z"/>
      <path class="region" d="M200 88 L200 56 L252 72 Z"/>
      <path class="region" d="M60 280 L340 280 L298 342 L102 342 Z"/>
      <g pointer-events="none"><path d="M200 92 L200 278" fill="none" stroke-width="6"/></g>`)
  },
  fish: {
    name: 'Chú Cá', emoji: '🐟', anim: 'm-drift 3.2s ease-in-out infinite',
    svg: magicWrap(`
      <g class="tail"><path class="region" d="M285 210 L360 150 L360 270 Z"/></g>
      <path class="region" d="M150 142 Q180 95 230 110 L205 148 Z"/>
      <ellipse class="region" cx="180" cy="210" rx="110" ry="75"/>
      <g pointer-events="none"><circle cx="120" cy="190" r="9" fill="#333"/><path d="M85 235 Q95 245 105 235 M225 165 Q245 210 225 255" fill="none"/></g>`)
  },
  rainbow: {
    name: 'Cầu Vồng', emoji: '🌈', anim: 'm-pulse 3s ease-in-out infinite',
    svg: magicWrap(`
      <path class="region" d="M25 310 A175 175 0 0 1 375 310 L346 310 A146 146 0 0 0 54 310 Z"/>
      <path class="region" d="M54 310 A146 146 0 0 1 346 310 L317 310 A117 117 0 0 0 83 310 Z"/>
      <path class="region" d="M83 310 A117 117 0 0 1 317 310 L288 310 A88 88 0 0 0 112 310 Z"/>
      <path class="region" d="M112 310 A88 88 0 0 1 288 310 L259 310 A59 59 0 0 0 141 310 Z"/>
      <path class="region" d="M141 310 A59 59 0 0 1 259 310 L230 310 A30 30 0 0 0 170 310 Z"/>`)
  },
  cloud: {
    name: 'Đám Mây', emoji: '☁️', anim: 'm-drift 4s ease-in-out infinite',
    svg: magicWrap(`
      <path class="region" d="M70 270 Q50 200 120 190 Q135 120 210 135 Q280 115 300 185 Q360 195 345 255 Q340 295 290 290 L110 290 Q70 295 70 270 Z"/>`)
  },
  star: {
    name: 'Ngôi Sao', emoji: '⭐', anim: 'm-twinkle 1.8s ease-in-out infinite',
    svg: magicWrap(`
      <path class="region" d="M200 65 L235 166 L343 169 L257 234 L288 336 L200 275 L112 336 L143 234 L57 169 L165 166 Z"/>
      <g pointer-events="none"><circle cx="175" cy="195" r="6" fill="#333"/><circle cx="225" cy="195" r="6" fill="#333"/><path d="M180 225 Q200 242 220 225" fill="none" stroke-width="4"/></g>`)
  },
  heart: {
    name: 'Trái Tim', emoji: '❤️', anim: 'm-heartbeat 1.4s ease-in-out infinite',
    svg: magicWrap(`
      <path class="region" d="M200 340 Q60 230 60 140 Q60 60 135 60 Q185 60 200 115 Q215 60 265 60 Q340 60 340 140 Q340 230 200 340 Z"/>`)
  },
  flower: {
    name: 'Bông Hoa', emoji: '🌸', anim: 'm-sway 3s ease-in-out infinite', origin: '50% 100%',
    svg: magicWrap(`
      <path class="region" d="M194 240 L194 372 L206 372 L206 240 Z"/>
      <path class="region" d="M194 302 Q130 282 110 322 Q150 347 194 317 Z"/>
      <path class="region" d="M206 322 Q270 302 290 342 Q250 367 206 337 Z"/>
      <g class="petals">
        <ellipse class="region" cx="270" cy="170" rx="42" ry="27"/>
        <ellipse class="region" cx="235" cy="231" rx="42" ry="27" transform="rotate(60 235 231)"/>
        <ellipse class="region" cx="165" cy="231" rx="42" ry="27" transform="rotate(120 165 231)"/>
        <ellipse class="region" cx="130" cy="170" rx="42" ry="27"/>
        <ellipse class="region" cx="165" cy="109" rx="42" ry="27" transform="rotate(60 165 109)"/>
        <ellipse class="region" cx="235" cy="109" rx="42" ry="27" transform="rotate(120 235 109)"/>
      </g>
      <circle class="region" cx="200" cy="170" r="40"/>
      <g pointer-events="none"><circle cx="188" cy="163" r="5" fill="#333"/><circle cx="212" cy="163" r="5" fill="#333"/><path d="M186 182 Q200 194 214 182" fill="none" stroke-width="4"/></g>`)
  },
  butterfly: {
    name: 'Bươm Bướm', emoji: '🦋', anim: 'm-float 2.6s ease-in-out infinite',
    svg: magicWrap(`
      <g class="wingL">
        <path class="region" d="M185 175 Q55 60 42 155 Q38 215 180 218 Z"/>
        <path class="region" d="M182 228 Q55 265 72 335 Q95 380 185 255 Z"/>
        <circle class="region" cx="110" cy="150" r="20"/>
      </g>
      <g class="wingR">
        <path class="region" d="M215 175 Q345 60 358 155 Q362 215 220 218 Z"/>
        <path class="region" d="M218 228 Q345 265 328 335 Q305 380 215 255 Z"/>
        <circle class="region" cx="290" cy="150" r="20"/>
      </g>
      <ellipse class="region" cx="200" cy="215" rx="20" ry="82"/>
      <circle class="region" cx="200" cy="112" r="22"/>
      <g pointer-events="none"><path d="M192 95 Q170 60 150 55 M208 95 Q230 60 250 55" fill="none"/><circle cx="150" cy="53" r="6" fill="#333"/><circle cx="250" cy="53" r="6" fill="#333"/><circle cx="193" cy="108" r="5" fill="#333"/><circle cx="207" cy="108" r="5" fill="#333"/></g>`)
  }
};

/* Dáng nét vẽ → các hình gợi ý (thứ tự ưu tiên) */
const MAGIC_SUGGESTIONS = {
  circle:   ['sun', 'smiley', 'balloon', 'apple'],
  rect:     ['house', 'gift', 'car', 'boat'],
  triangle: ['tree', 'icecream', 'boat', 'house'],
  zigzag:   ['star', 'tree', 'fish', 'heart'],
  arc:      ['rainbow', 'cloud', 'boat', 'fish'],
  unknown:  ['star', 'heart', 'flower', 'butterfly']
};
