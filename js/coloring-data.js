/* Dữ liệu tranh tô màu — 4 chủ đề, cấp độ 1 (dễ) → 3 (khó)
   Mỗi vùng tô có class="region". Chi tiết trang trí đặt trong nhóm pointer-events="none". */

const COLORING_THEMES = [
  { id: 'animals', name: 'Động Vật', icon: '🐾', color: 'linear-gradient(145deg,#ff8fb0,#ff5d8f)' },
  { id: 'nature',  name: 'Thiên Nhiên', icon: '🌈', color: 'linear-gradient(145deg,#7cf78b,#2ecc71)' },
  { id: 'vehicles', name: 'Xe Cộ', icon: '🚗', color: 'linear-gradient(145deg,#6ecbff,#3f8ef7)' },
  { id: 'sweet',   name: 'Ngọt Ngào', icon: '🍭', color: 'linear-gradient(145deg,#9d8bff,#7b5cf0)' }
];

function svgWrap(inner) {
  return '<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">' +
    '<g fill="#ffffff" stroke="#333" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' +
    inner + '</g></svg>';
}

const COLORING_PICTURES = [

/* ================= ĐỘNG VẬT ================= */
{
  id: 'fish', theme: 'animals', level: 1, name: 'Chú Cá', emoji: '🐟',
  svg: svgWrap(`
    <path class="region" d="M285 210 L360 150 L360 270 Z"/>
    <path class="region" d="M150 142 Q180 95 230 110 L205 148 Z"/>
    <ellipse class="region" cx="180" cy="210" rx="110" ry="75"/>
    <circle class="region" cx="320" cy="90" r="16"/>
    <circle class="region" cx="350" cy="55" r="12"/>
    <circle class="region" cx="298" cy="45" r="10"/>
    <g pointer-events="none">
      <circle cx="120" cy="190" r="9" fill="#333"/>
      <path d="M85 235 Q95 245 105 235" fill="none"/>
      <path d="M225 165 Q245 210 225 255" fill="none"/>
    </g>`)
},
{
  id: 'chick', theme: 'animals', level: 1, name: 'Gà Con', emoji: '🐤',
  svg: svgWrap(`
    <path class="region" d="M30 355 L370 355 Q380 370 370 385 L30 385 Q20 370 30 355 Z"/>
    <circle class="region" cx="200" cy="215" r="100"/>
    <ellipse class="region" cx="145" cy="235" rx="42" ry="26" transform="rotate(-25 145 235)"/>
    <path class="region" d="M292 195 L330 210 L292 228 Z"/>
    <g pointer-events="none">
      <circle cx="255" cy="180" r="9" fill="#333"/>
      <path d="M175 315 L170 350 M185 350 L170 350 M225 315 L230 350 M215 350 L230 350" fill="none"/>
      <path d="M160 130 Q165 115 175 125 M185 122 Q192 106 200 120" fill="none"/>
    </g>`)
},
{
  id: 'cat', theme: 'animals', level: 2, name: 'Mèo Con', emoji: '🐱',
  svg: svgWrap(`
    <path class="region" d="M285 320 Q360 320 355 250 Q350 210 320 215 Q340 250 330 280 Q320 305 280 300 Z"/>
    <ellipse class="region" cx="200" cy="300" rx="88" ry="72"/>
    <ellipse class="region" cx="200" cy="305" rx="38" ry="48"/>
    <path class="region" d="M140 100 L118 28 L188 78 Z"/>
    <path class="region" d="M260 100 L282 28 L212 78 Z"/>
    <circle class="region" cx="200" cy="150" r="78"/>
    <path class="region" d="M188 162 L212 162 L200 180 Z"/>
    <g pointer-events="none">
      <circle cx="168" cy="138" r="9" fill="#333"/>
      <circle cx="232" cy="138" r="9" fill="#333"/>
      <path d="M200 180 Q200 195 185 197 M200 180 Q200 195 215 197" fill="none"/>
      <path d="M120 165 L75 158 M120 180 L78 185 M280 165 L325 158 M280 180 L322 185" fill="none" stroke-width="4"/>
    </g>`)
},
{
  id: 'butterfly', theme: 'animals', level: 2, name: 'Bươm Bướm', emoji: '🦋',
  svg: svgWrap(`
    <path class="region" d="M185 175 Q55 60 42 155 Q38 215 180 218 Z"/>
    <path class="region" d="M215 175 Q345 60 358 155 Q362 215 220 218 Z"/>
    <path class="region" d="M182 228 Q55 265 72 335 Q95 380 185 255 Z"/>
    <path class="region" d="M218 228 Q345 265 328 335 Q305 380 215 255 Z"/>
    <circle class="region" cx="110" cy="150" r="20"/>
    <circle class="region" cx="290" cy="150" r="20"/>
    <circle class="region" cx="122" cy="295" r="13"/>
    <circle class="region" cx="278" cy="295" r="13"/>
    <ellipse class="region" cx="200" cy="215" rx="20" ry="82"/>
    <circle class="region" cx="200" cy="112" r="22"/>
    <g pointer-events="none">
      <path d="M192 95 Q170 60 150 55 M208 95 Q230 60 250 55" fill="none"/>
      <circle cx="150" cy="53" r="6" fill="#333"/>
      <circle cx="250" cy="53" r="6" fill="#333"/>
      <circle cx="193" cy="108" r="5" fill="#333"/>
      <circle cx="207" cy="108" r="5" fill="#333"/>
    </g>`)
},
{
  id: 'owl', theme: 'animals', level: 3, name: 'Cú Mèo', emoji: '🦉',
  svg: svgWrap(`
    <path class="region" d="M75 60 A48 48 0 1 0 110 25 A40 40 0 0 1 75 60 Z"/>
    <path class="region" d="M30 355 L370 355 L370 382 L30 382 Z"/>
    <path class="region" d="M140 110 L120 55 L180 90 Z"/>
    <path class="region" d="M260 110 L280 55 L220 90 Z"/>
    <ellipse class="region" cx="200" cy="230" rx="105" ry="128"/>
    <ellipse class="region" cx="112" cy="235" rx="26" ry="70" transform="rotate(12 112 235)"/>
    <ellipse class="region" cx="288" cy="235" rx="26" ry="70" transform="rotate(-12 288 235)"/>
    <circle class="region" cx="160" cy="170" r="38"/>
    <circle class="region" cx="240" cy="170" r="38"/>
    <path class="region" d="M186 208 L214 208 L200 236 Z"/>
    <ellipse class="region" cx="200" cy="295" rx="58" ry="52"/>
    <g pointer-events="none">
      <circle cx="160" cy="170" r="13" fill="#333"/>
      <circle cx="240" cy="170" r="13" fill="#333"/>
      <path d="M165 268 Q180 282 200 268 Q220 282 235 268 M172 295 Q188 309 200 295 Q216 309 228 295" fill="none" stroke-width="4"/>
      <path d="M175 356 L165 340 M185 356 L182 338 M225 356 L235 340 M215 356 L218 338" fill="none" stroke-width="4"/>
    </g>`)
},
{
  id: 'dino', theme: 'animals', level: 3, name: 'Khủng Long', emoji: '🦕',
  svg: svgWrap(`
    <path class="region" d="M330 260 Q390 240 375 175 L355 185 Q360 230 318 248 Z"/>
    <path class="region" d="M70 115 Q95 190 132 238 L188 238 Q150 160 108 105 Z"/>
    <circle class="region" cx="90" cy="90" r="40"/>
    <rect class="region" x="168" y="335" width="42" height="52" rx="12"/>
    <rect class="region" x="268" y="335" width="42" height="52" rx="12"/>
    <path class="region" d="M170 218 L190 172 L210 214 Z"/>
    <path class="region" d="M222 208 L242 165 L262 206 Z"/>
    <path class="region" d="M272 212 L292 172 L310 216 Z"/>
    <ellipse class="region" cx="230" cy="280" rx="115" ry="75"/>
    <ellipse class="region" cx="230" cy="302" rx="70" ry="40"/>
    <g pointer-events="none">
      <circle cx="100" cy="80" r="8" fill="#333"/>
      <path d="M60 105 Q72 115 85 108" fill="none" stroke-width="4"/>
    </g>`)
},

/* ================= THIÊN NHIÊN ================= */
{
  id: 'sun', theme: 'nature', level: 1, name: 'Ông Mặt Trời', emoji: '☀️',
  svg: svgWrap(`
    <path class="region" d="M283 162 L340 180 L283 198 Z M271 226 L299 279 L246 251 Z M218 263 L200 320 L182 263 Z M154 251 L101 279 L129 226 Z M117 198 L60 180 L117 162 Z M129 134 L101 81 L154 109 Z M182 97 L200 40 L218 97 Z M246 109 L299 81 L271 134 Z"/>
    <circle class="region" cx="200" cy="180" r="72"/>
    <path class="region" d="M50 355 Q45 328 75 325 Q85 302 115 308 Q145 303 150 328 Q172 333 163 355 Q158 368 140 366 L70 366 Q52 368 50 355 Z"/>
    <path class="region" d="M245 355 Q240 328 270 325 Q280 302 310 308 Q340 303 345 328 Q367 333 358 355 Q353 368 335 366 L265 366 Q247 368 245 355 Z"/>
    <g pointer-events="none">
      <circle cx="175" cy="168" r="8" fill="#333"/>
      <circle cx="225" cy="168" r="8" fill="#333"/>
      <path d="M170 205 Q200 228 230 205" fill="none"/>
    </g>`)
},
{
  id: 'apple', theme: 'nature', level: 1, name: 'Quả Táo', emoji: '🍎',
  svg: svgWrap(`
    <path class="region" d="M195 118 Q193 85 212 68 L226 82 Q207 92 208 115 Z"/>
    <path class="region" d="M215 98 Q262 60 305 88 Q272 125 218 110 Z"/>
    <path class="region" d="M200 125 Q120 92 90 172 Q70 252 130 312 Q172 352 200 330 Q228 352 270 312 Q330 252 310 172 Q280 92 200 125 Z"/>
    <g pointer-events="none">
      <path d="M135 180 Q120 210 128 245" fill="none" stroke-width="4"/>
    </g>`)
},
{
  id: 'flower', theme: 'nature', level: 2, name: 'Bông Hoa', emoji: '🌸',
  svg: svgWrap(`
    <path class="region" d="M194 240 L194 372 L206 372 L206 240 Z"/>
    <path class="region" d="M194 302 Q130 282 110 322 Q150 347 194 317 Z"/>
    <path class="region" d="M206 322 Q270 302 290 342 Q250 367 206 337 Z"/>
    <ellipse class="region" cx="270" cy="170" rx="42" ry="27"/>
    <ellipse class="region" cx="235" cy="231" rx="42" ry="27" transform="rotate(60 235 231)"/>
    <ellipse class="region" cx="165" cy="231" rx="42" ry="27" transform="rotate(120 165 231)"/>
    <ellipse class="region" cx="130" cy="170" rx="42" ry="27"/>
    <ellipse class="region" cx="165" cy="109" rx="42" ry="27" transform="rotate(60 165 109)"/>
    <ellipse class="region" cx="235" cy="109" rx="42" ry="27" transform="rotate(120 235 109)"/>
    <circle class="region" cx="200" cy="170" r="40"/>
    <g pointer-events="none">
      <circle cx="188" cy="163" r="5" fill="#333"/>
      <circle cx="212" cy="163" r="5" fill="#333"/>
      <path d="M186 182 Q200 194 214 182" fill="none" stroke-width="4"/>
    </g>`)
},
{
  id: 'mushroom', theme: 'nature', level: 2, name: 'Cây Nấm', emoji: '🍄',
  svg: svgWrap(`
    <path class="region" d="M40 352 Q70 322 92 352 Q120 317 150 352 Q180 322 210 352 Q240 317 270 352 Q300 322 330 352 Q345 337 362 352 L362 380 L40 380 Z"/>
    <path class="region" d="M162 208 Q157 300 142 332 Q200 352 258 332 Q243 300 238 208 Z"/>
    <path class="region" d="M60 210 Q60 88 200 88 Q340 88 340 210 Z"/>
    <circle class="region" cx="140" cy="162" r="19"/>
    <circle class="region" cx="212" cy="130" r="15"/>
    <circle class="region" cx="268" cy="172" r="17"/>
    <g pointer-events="none">
      <circle cx="180" cy="255" r="6" fill="#333"/>
      <circle cx="220" cy="255" r="6" fill="#333"/>
      <path d="M182 280 Q200 295 218 280" fill="none" stroke-width="4"/>
    </g>`)
},
{
  id: 'tree', theme: 'nature', level: 3, name: 'Cây Táo', emoji: '🌳',
  svg: svgWrap(`
    <path class="region" d="M30 368 Q200 338 370 368 L370 386 L30 386 Z"/>
    <path class="region" d="M175 368 L180 252 Q150 232 160 212 L240 212 Q250 232 220 252 L225 368 Z"/>
    <path class="region" d="M100 232 Q40 222 55 162 Q60 112 115 117 Q130 62 200 67 Q270 62 285 117 Q340 112 345 162 Q360 222 300 232 Q290 250 200 246 Q110 250 100 232 Z"/>
    <circle class="region" cx="130" cy="160" r="17"/>
    <circle class="region" cx="200" cy="118" r="17"/>
    <circle class="region" cx="270" cy="160" r="17"/>
    <circle class="region" cx="200" cy="192" r="17"/>
    <g pointer-events="none">
      <path d="M188 300 Q200 310 212 300" fill="none" stroke-width="4"/>
    </g>`)
},
{
  id: 'rainbow', theme: 'nature', level: 3, name: 'Cầu Vồng', emoji: '🌈',
  svg: svgWrap(`
    <path class="region" d="M25 310 A175 175 0 0 1 375 310 L346 310 A146 146 0 0 0 54 310 Z"/>
    <path class="region" d="M54 310 A146 146 0 0 1 346 310 L317 310 A117 117 0 0 0 83 310 Z"/>
    <path class="region" d="M83 310 A117 117 0 0 1 317 310 L288 310 A88 88 0 0 0 112 310 Z"/>
    <path class="region" d="M112 310 A88 88 0 0 1 288 310 L259 310 A59 59 0 0 0 141 310 Z"/>
    <path class="region" d="M141 310 A59 59 0 0 1 259 310 L230 310 A30 30 0 0 0 170 310 Z"/>
    <path class="region" d="M15 338 Q10 308 42 305 Q52 283 82 290 Q110 285 113 313 Q130 320 120 338 Q115 352 95 350 L38 350 Q18 352 15 338 Z"/>
    <path class="region" d="M287 338 Q282 308 314 305 Q324 283 354 290 Q382 285 385 313 Q395 320 388 338 Q383 352 363 350 L310 350 Q290 352 287 338 Z"/>
  `)
},

/* ================= XE CỘ ================= */
{
  id: 'car', theme: 'vehicles', level: 1, name: 'Ô Tô', emoji: '🚗',
  svg: svgWrap(`
    <path class="region" d="M40 280 L40 242 Q40 222 70 220 L100 220 Q122 170 172 168 L240 168 Q292 172 312 220 L330 220 Q360 222 360 242 L360 280 Q360 294 340 294 L60 294 Q40 294 40 280 Z"/>
    <path class="region" d="M180 182 L237 182 Q272 185 286 218 L180 218 Z"/>
    <path class="region" d="M166 182 L132 182 Q116 196 107 218 L166 218 Z"/>
    <circle class="region" cx="110" cy="292" r="36"/>
    <circle class="region" cx="290" cy="292" r="36"/>
    <g pointer-events="none">
      <circle cx="110" cy="292" r="13" fill="#333"/>
      <circle cx="290" cy="292" r="13" fill="#333"/>
      <circle cx="348" cy="240" r="8" fill="none"/>
      <path d="M30 360 L110 360 M150 360 L250 360 M290 360 L370 360" fill="none" stroke-width="6"/>
    </g>`)
},
{
  id: 'boat', theme: 'vehicles', level: 2, name: 'Thuyền Buồm', emoji: '⛵',
  svg: svgWrap(`
    <circle class="region" cx="70" cy="70" r="36"/>
    <path class="region" d="M210 100 Q292 160 300 262 L210 262 Z"/>
    <path class="region" d="M190 120 L190 262 L100 262 Q120 170 190 120 Z"/>
    <path class="region" d="M200 88 L200 56 L252 72 Z"/>
    <path class="region" d="M60 280 L340 280 L298 342 L102 342 Z"/>
    <path class="region" d="M30 356 Q55 340 80 356 Q105 372 130 356 Q155 340 180 356 Q205 372 230 356 Q255 340 280 356 Q305 372 330 356 Q350 342 370 356 L370 386 L30 386 Z"/>
    <g pointer-events="none">
      <path d="M200 92 L200 278" fill="none" stroke-width="6"/>
    </g>`)
},
{
  id: 'plane', theme: 'vehicles', level: 2, name: 'Máy Bay', emoji: '✈️',
  svg: svgWrap(`
    <path class="region" d="M45 78 Q40 55 65 52 Q73 35 97 40 Q120 36 123 58 Q138 64 130 78 Q126 90 110 88 L62 88 Q47 90 45 78 Z"/>
    <path class="region" d="M300 178 Q328 108 356 114 L332 186 Z"/>
    <path class="region" d="M200 178 Q262 92 312 98 L252 182 Z"/>
    <path class="region" d="M190 224 Q242 312 292 306 L237 222 Z"/>
    <ellipse class="region" cx="200" cy="200" rx="142" ry="46"/>
    <circle class="region" cx="118" cy="197" r="13"/>
    <circle class="region" cx="163" cy="197" r="13"/>
    <circle class="region" cx="208" cy="197" r="13"/>
    <g pointer-events="none">
      <path d="M258 330 Q270 345 290 342 M60 300 Q75 315 95 310" fill="none" stroke-width="4"/>
    </g>`)
},
{
  id: 'rocket', theme: 'vehicles', level: 3, name: 'Tên Lửa', emoji: '🚀',
  svg: svgWrap(`
    <path class="region" d="M60 80 L72 110 L60 140 L48 110 Z"/>
    <path class="region" d="M330 60 L342 90 L330 120 L318 90 Z"/>
    <path class="region" d="M320 230 L331 256 L320 282 L309 256 Z"/>
    <path class="region" d="M150 232 Q98 262 94 322 L150 302 Z"/>
    <path class="region" d="M250 232 Q302 262 306 322 L250 302 Z"/>
    <path class="region" d="M165 287 Q170 340 200 372 Q230 340 235 287 Q218 302 200 297 Q182 302 165 287 Z"/>
    <path class="region" d="M200 30 Q246 70 250 132 L150 132 Q154 70 200 30 Z"/>
    <path class="region" d="M150 132 L250 132 L250 285 L150 285 Z"/>
    <circle class="region" cx="200" cy="195" r="31"/>
    <g pointer-events="none">
      <circle cx="200" cy="195" r="20" fill="none" stroke-width="3"/>
    </g>`)
},

/* ================= NGỌT NGÀO ================= */
{
  id: 'icecream', theme: 'sweet', level: 1, name: 'Cây Kem', emoji: '🍦',
  svg: svgWrap(`
    <path class="region" d="M140 222 L260 222 L200 380 Z"/>
    <circle class="region" cx="200" cy="185" r="72"/>
    <circle class="region" cx="200" cy="108" r="55"/>
    <circle class="region" cx="200" cy="42" r="18"/>
    <g pointer-events="none">
      <path d="M158 250 L228 250 M170 285 L215 285 M183 320 L205 320 M165 235 L195 355 M235 235 L205 355" fill="none" stroke-width="3"/>
    </g>`)
},
{
  id: 'lollipop', theme: 'sweet', level: 1, name: 'Kẹo Mút', emoji: '🍭',
  svg: svgWrap(`
    <path class="region" d="M192 258 L208 258 L208 382 L192 382 Z"/>
    <path class="region" d="M190 288 Q145 268 136 300 Q158 322 190 305 Z"/>
    <path class="region" d="M210 288 Q255 268 264 300 Q242 322 210 305 Z"/>
    <circle class="region" cx="200" cy="160" r="96"/>
    <g pointer-events="none">
      <path d="M200 160 A12 12 0 0 1 224 160 A24 24 0 0 1 176 160 A36 36 0 0 1 248 160 A48 48 0 0 1 152 160 A60 60 0 0 1 272 160 A72 72 0 0 1 128 160" fill="none" stroke-width="4"/>
    </g>`)
},
{
  id: 'crown', theme: 'sweet', level: 2, name: 'Vương Miện', emoji: '👑',
  svg: svgWrap(`
    <path class="region" d="M80 295 L80 180 L140 240 L200 150 L260 240 L320 180 L320 295 Z"/>
    <rect class="region" x="76" y="295" width="248" height="52" rx="14"/>
    <circle class="region" cx="200" cy="266" r="23"/>
    <circle class="region" cx="130" cy="272" r="15"/>
    <circle class="region" cx="270" cy="272" r="15"/>
    <circle class="region" cx="80" cy="168" r="12"/>
    <circle class="region" cx="200" cy="138" r="12"/>
    <circle class="region" cx="320" cy="168" r="12"/>
  `)
},
{
  id: 'balloons', theme: 'sweet', level: 2, name: 'Bóng Bay', emoji: '🎈',
  svg: svgWrap(`
    <path class="region" d="M40 355 Q35 330 62 327 Q70 308 96 313 Q122 309 126 332 Q145 338 136 355 Q131 368 114 366 L58 366 Q42 368 40 355 Z"/>
    <ellipse class="region" cx="110" cy="145" rx="55" ry="70"/>
    <ellipse class="region" cx="290" cy="150" rx="52" ry="66"/>
    <ellipse class="region" cx="200" cy="115" rx="60" ry="76"/>
    <g pointer-events="none">
      <path d="M110 218 L104 232 L118 232 Z M200 194 L194 208 L208 208 Z M290 219 L284 233 L298 233 Z" fill="#333"/>
      <path d="M111 233 Q150 320 195 372 M201 209 Q198 300 197 372 M289 234 Q245 320 199 372" fill="none" stroke-width="4"/>
    </g>`)
},
{
  id: 'cake', theme: 'sweet', level: 3, name: 'Bánh Sinh Nhật', emoji: '🎂',
  svg: svgWrap(`
    <ellipse class="region" cx="200" cy="350" rx="150" ry="24"/>
    <path class="region" d="M80 272 L320 272 L320 345 L80 345 Z"/>
    <path class="region" d="M120 202 L280 202 L280 272 L120 272 Z"/>
    <path class="region" d="M120 196 L280 196 L280 220 Q265 242 252 220 Q240 244 226 220 Q214 242 200 220 Q188 244 174 220 Q162 242 148 220 Q136 244 122 220 Z"/>
    <rect class="region" x="150" y="150" width="15" height="50"/>
    <rect class="region" x="193" y="140" width="15" height="60"/>
    <rect class="region" x="236" y="150" width="15" height="50"/>
    <path class="region" d="M157 145 Q149 128 157 110 Q165 128 157 145 Z M200 135 Q192 118 200 100 Q208 118 200 135 Z M243 145 Q235 128 243 110 Q251 128 243 145 Z"/>
    <g pointer-events="none">
      <circle cx="115" cy="308" r="8" fill="none" stroke-width="4"/>
      <circle cx="170" cy="315" r="8" fill="none" stroke-width="4"/>
      <circle cx="230" cy="315" r="8" fill="none" stroke-width="4"/>
      <circle cx="285" cy="308" r="8" fill="none" stroke-width="4"/>
    </g>`)
},
{
  id: 'castle', theme: 'sweet', level: 3, name: 'Lâu Đài', emoji: '🏰',
  svg: svgWrap(`
    <path class="region" d="M30 368 L370 368 L370 386 L30 386 Z"/>
    <path class="region" d="M60 182 L60 368 L140 368 L140 182 Z"/>
    <path class="region" d="M260 182 L260 368 L340 368 L340 182 Z"/>
    <path class="region" d="M140 222 L260 222 L260 368 L140 368 Z"/>
    <path class="region" d="M50 182 L150 182 L100 100 Z"/>
    <path class="region" d="M250 182 L350 182 L300 100 Z"/>
    <path class="region" d="M130 222 L270 222 L200 132 Z"/>
    <path class="region" d="M175 368 L175 285 Q200 260 225 285 L225 368 Z"/>
    <path class="region" d="M88 265 L88 240 Q100 226 112 240 L112 265 Z"/>
    <path class="region" d="M288 265 L288 240 Q300 226 312 240 L312 265 Z"/>
    <path class="region" d="M200 78 L200 104 L248 91 Z"/>
    <g pointer-events="none">
      <path d="M200 104 L200 132" fill="none" stroke-width="5"/>
      <circle cx="215" cy="320" r="5" fill="#333"/>
    </g>`)
}
];
