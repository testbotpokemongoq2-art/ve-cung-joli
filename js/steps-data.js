/* Dữ liệu Vẽ Từng Bước — mỗi bài gồm nhiều bước, mỗi bước thêm vài nét mới */

const STEP_TUTORIALS = [
  {
    id: 'smiley', name: 'Mặt Cười', emoji: '😊', level: 1,
    steps: [
      { hint: 'Vẽ một hình tròn to làm khuôn mặt',
        paths: ['M200 80 A120 120 0 0 1 200 320 A120 120 0 0 1 200 80'] },
      { hint: 'Thêm hai mắt tròn xoe',
        paths: ['M141 170 A14 14 0 0 1 169 170 A14 14 0 0 1 141 170', 'M231 170 A14 14 0 0 1 259 170 A14 14 0 0 1 231 170'] },
      { hint: 'Vẽ miệng cười thật tươi',
        paths: ['M140 240 Q200 300 260 240'] }
    ]
  },
  {
    id: 'fish', name: 'Chú Cá', emoji: '🐟', level: 1,
    steps: [
      { hint: 'Vẽ thân cá hình hạt xoài',
        paths: ['M80 200 Q140 120 220 130 Q290 140 300 200 Q290 260 220 270 Q140 280 80 200 Z'] },
      { hint: 'Thêm đuôi cá hình tam giác',
        paths: ['M300 200 L360 150 L360 250 Z'] },
      { hint: 'Vẽ vây trên lưng cá',
        paths: ['M180 130 Q200 90 240 100 L215 135'] },
      { hint: 'Thêm mắt và miệng cá',
        paths: ['M130 185 A10 10 0 0 1 150 185 A10 10 0 0 1 130 185', 'M95 215 Q105 225 115 218'] },
      { hint: 'Vẽ bong bóng nước',
        paths: ['M316 100 A14 14 0 0 1 344 100 A14 14 0 0 1 316 100', 'M340 60 A10 10 0 0 1 360 60 A10 10 0 0 1 340 60'] }
    ]
  },
  {
    id: 'flower', name: 'Bông Hoa', emoji: '🌸', level: 2,
    steps: [
      { hint: 'Vẽ nhụy hoa hình tròn nhỏ',
        paths: ['M170 170 A30 30 0 0 1 230 170 A30 30 0 0 1 170 170'] },
      { hint: 'Vẽ 4 cánh hoa xung quanh',
        paths: ['M200 142 Q160 90 200 55 Q240 90 200 142', 'M228 170 Q280 130 315 170 Q280 210 228 170', 'M200 198 Q160 250 200 285 Q240 250 200 198', 'M172 170 Q120 130 85 170 Q120 210 172 170'] },
      { hint: 'Vẽ thân cây thẳng xuống',
        paths: ['M200 285 L200 380'] },
      { hint: 'Thêm hai chiếc lá xinh',
        paths: ['M200 320 Q150 300 130 330 Q160 350 200 335', 'M200 340 Q250 320 270 350 Q240 370 200 355'] }
    ]
  },
  {
    id: 'chick', name: 'Gà Con', emoji: '🐤', level: 2,
    steps: [
      { hint: 'Vẽ thân gà hình tròn to',
        paths: ['M200 120 A100 100 0 0 1 200 320 A100 100 0 0 1 200 120'] },
      { hint: 'Thêm mỏ nhọn xinh xắn',
        paths: ['M295 205 L330 220 L295 235'] },
      { hint: 'Vẽ mắt tròn và cánh nhỏ',
        paths: ['M245 180 A9 9 0 0 1 263 180 A9 9 0 0 1 245 180', 'M150 230 Q110 240 120 270 Q150 280 170 260'] },
      { hint: 'Vẽ hai chân bé xíu',
        paths: ['M175 318 L170 355', 'M160 355 L182 355', 'M225 318 L230 355', 'M218 355 L240 355'] },
      { hint: 'Thêm bãi cỏ bên dưới',
        paths: ['M60 368 Q80 348 100 368 Q120 348 140 368 Q160 348 180 368 Q200 348 220 368 Q240 348 260 368 Q280 348 300 368 Q320 348 340 368'] }
    ]
  },
  {
    id: 'cat', name: 'Mèo Con', emoji: '🐱', level: 3,
    steps: [
      { hint: 'Vẽ đầu mèo hình tròn',
        paths: ['M200 100 A90 90 0 0 1 200 280 A90 90 0 0 1 200 100'] },
      { hint: 'Thêm hai tai nhọn',
        paths: ['M140 130 L120 60 L185 90', 'M260 130 L280 60 L215 90'] },
      { hint: 'Vẽ mắt, mũi và miệng',
        paths: ['M162 175 A8 8 0 0 1 178 175 A8 8 0 0 1 162 175', 'M222 175 A8 8 0 0 1 238 175 A8 8 0 0 1 222 175', 'M190 205 L210 205 L200 220 Z', 'M200 220 Q200 232 187 234', 'M200 220 Q200 232 213 234'] },
      { hint: 'Thêm râu mèo hai bên',
        paths: ['M115 190 L60 182', 'M115 205 L62 212', 'M285 190 L340 182', 'M285 205 L338 212'] },
      { hint: 'Vẽ thân mèo bên dưới',
        paths: ['M140 265 Q110 360 200 365 Q290 360 260 265'] }
    ]
  },
  {
    id: 'house', name: 'Ngôi Nhà', emoji: '🏠', level: 3,
    steps: [
      { hint: 'Vẽ hình vuông làm tường nhà',
        paths: ['M100 180 L300 180 L300 350 L100 350 Z'] },
      { hint: 'Vẽ mái nhà hình tam giác',
        paths: ['M85 180 L200 80 L315 180'] },
      { hint: 'Thêm cửa ra vào',
        paths: ['M175 350 L175 270 L225 270 L225 350'] },
      { hint: 'Vẽ cửa sổ vuông nhỏ',
        paths: ['M120 210 L160 210 L160 250 L120 250 Z', 'M140 210 L140 250', 'M120 230 L160 230'] },
      { hint: 'Thêm ông mặt trời',
        paths: ['M320 60 A28 28 0 0 1 320 116 A28 28 0 0 1 320 60', 'M320 40 L320 52', 'M368 88 L354 88', 'M354 54 L344 64', 'M354 122 L344 112'] }
    ]
  }
];
