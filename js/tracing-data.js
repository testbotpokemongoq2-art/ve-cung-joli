/* Dữ liệu Tập Đồ Nét — nét vẽ trong khung 400x400 */

const TRACING_CATEGORIES = [
  {
    id: 'shapes', name: 'Hình Cơ Bản', icon: '🔷', level: 1,
    color: 'linear-gradient(145deg,#7cf78b,#2ecc71)',
    items: [
      { id: 'circle', name: 'Hình Tròn',
        paths: ['M200 60 A140 140 0 0 1 200 340 A140 140 0 0 1 200 60'] },
      { id: 'square', name: 'Hình Vuông',
        paths: ['M90 90 L310 90 L310 310 L90 310 Z'] },
      { id: 'triangle', name: 'Tam Giác',
        paths: ['M200 70 L340 320 L60 320 Z'] },
      { id: 'star', name: 'Ngôi Sao',
        paths: ['M200 65 L235 166 L343 169 L257 234 L288 336 L200 275 L112 336 L143 234 L57 169 L165 166 Z'] },
      { id: 'heart', name: 'Trái Tim',
        paths: ['M200 340 Q60 230 60 140 Q60 60 135 60 Q185 60 200 115 Q215 60 265 60 Q340 60 340 140 Q340 230 200 340 Z'] }
    ]
  },
  {
    id: 'numbers', name: 'Con Số', icon: '🔢', level: 2,
    color: 'linear-gradient(145deg,#ffd166,#ff9f3f)',
    items: [
      { id: 'n1', name: 'Số 1', paths: ['M160 110 L215 60 L215 340', 'M160 340 L270 340'] },
      { id: 'n2', name: 'Số 2',
        paths: ['M140 110 Q150 55 205 58 Q262 62 258 120 Q255 165 180 240 L140 340 L260 340'] },
      { id: 'n3', name: 'Số 3',
        paths: ['M140 90 Q200 40 250 85 Q280 130 205 185 Q285 230 255 300 Q210 360 140 320'] },
      { id: 'n4', name: 'Số 4', paths: ['M240 60 L120 250 L280 250', 'M240 60 L240 340'] },
      { id: 'n5', name: 'Số 5',
        paths: ['M250 60 L150 60 L140 180 Q200 150 245 190 Q285 240 245 300 Q200 350 140 320'] }
    ]
  },
  {
    id: 'letters', name: 'Chữ Cái', icon: '🔤', level: 3,
    color: 'linear-gradient(145deg,#9d8bff,#7b5cf0)',
    items: [
      { id: 'lA', name: 'Chữ A', paths: ['M120 340 L200 60 L280 340', 'M150 245 L250 245'] },
      { id: 'lB', name: 'Chữ B',
        paths: ['M140 60 L140 340', 'M140 60 Q250 60 250 128 Q250 195 140 195', 'M140 195 Q265 195 265 268 Q265 340 140 340'] },
      { id: 'lC', name: 'Chữ C',
        paths: ['M280 100 Q200 30 130 100 Q80 180 130 280 Q200 360 280 290'] },
      { id: 'lE', name: 'Chữ E', paths: ['M260 60 L140 60 L140 340 L260 340', 'M140 200 L230 200'] },
      { id: 'lO', name: 'Chữ O',
        paths: ['M200 60 Q95 60 95 200 Q95 340 200 340 Q305 340 305 200 Q305 60 200 60'] }
    ]
  }
];
