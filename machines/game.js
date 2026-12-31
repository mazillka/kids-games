/* Мийка машин: змий болото пальцем і дізнайся, яка машина під ним сховалася. */
const REST = ['Мийка зачинена, Хлюпчик спить', 'The wash is closed, Splashy is asleep'];
const LEVELS = [
  {
    who: 'dump',
    name: ['Перша машина', 'The first truck'],
    ask: [
      'Поросятко Хлюпчик відкрило мийку. Ой, скільки болота! Потри машину пальцем. Яка вона?',
      'Splashy the piglet has opened a truck wash. Oh, so much mud! Rub the truck with your finger. What is it?',
    ],
    end: [
      'Це самоскид! Він возить пісок і сам його висипає.',
      'It is a dump truck! It carries sand and tips it out all by itself.',
    ],
  },
  {
    who: 'digger',
    name: ['Довга рука', 'The long arm'],
    ask: [
      'У цієї машини є довга рука. Змий болото, і побачиш!',
      'This machine has a long arm. Wash the mud off and you will see!',
    ],
    end: ['Це екскаватор! Він копає ями й махає ковшем.', 'It is a digger! It digs holes and waves its bucket.'],
  },
  {
    who: 'police',
    name: ['Хто блимає?', 'Who is blinking?'],
    ask: ['Під болотом щось блимає синім. Три далі!', 'Something blue is blinking under the mud. Keep rubbing!'],
    end: ['Це поліцейська машина! Тепер її видно здалеку.', 'It is a police car! Now you can see it from far away.'],
  },
  {
    who: 'tractor',
    name: ['Велике колесо', 'The big wheel'],
    ask: [
      'Одне колесо велике, а друге маленьке. Хто ж це приїхав із поля?',
      'One wheel is big and the other is small. Who came from the field?',
    ],
    end: ['Це трактор! Він привіз Хлюпчикові мішок моркви.', 'It is a tractor! It brought Splashy a bag of carrots.'],
  },
  {
    who: 'mixer',
    name: ['Щось крутиться', 'Something is turning'],
    ask: [
      'На цій машині щось крутиться. Може, пральна машина? Перевір!',
      'Something is turning on this truck. Is it a washing machine? Let’s see!',
    ],
    end: [
      'Це бетономішалка! Вона крутить бетон, щоб він не застиг.',
      'It is a concrete mixer! It turns the concrete so that it stays soft.',
    ],
  },
  {
    who: 'doctor',
    name: ['Машина із серцем', 'The car with a heart'],
    ask: [
      'На боці цієї машини намальоване серце. Мий швидше, її чекають!',
      'There is a heart on the side of this car. Wash quickly, someone is waiting!',
    ],
    end: ['Це швидка допомога! Чиста й готова їхати до хворих.', 'It is an ambulance! Clean and ready to help.'],
  },
  {
    who: 'dozer',
    name: ['Залізна лопата', 'The iron shovel'],
    ask: [
      'Попереду лопата, а замість коліс гусениці. Хто це?',
      'It has a shovel in front and tracks instead of wheels. What is it?',
    ],
    end: ['Це бульдозер! Він розчистив калюжу перед мийкою.', 'It is a bulldozer! It cleared the puddle in front of the wash.'],
  },
  {
    who: 'crane',
    name: ['Гачок угорі', 'A hook up high'],
    ask: ['Остання машина найвища. Не забудь помити гачок!', 'The last machine is the tallest. Do not forget to wash the hook!'],
    end: [
      'Це кран! Він підняв Хлюпчика високо, і той побачив усі чисті машини.',
      'It is a crane! It lifted Splashy up high to see all the clean trucks.',
    ],
  },
];
// [колір, темніший]
const PAINT = [
  ['#ffc23d', '#e09a1c'],
  ['#f2694f', '#c94a35'],
  ['#5aa9e6', '#3a82c4'],
  ['#6cc070', '#469a53'],
  ['#b98ad9', '#9565bb'],
  ['#ff9a3c', '#dd7420'],
];
const OWN = { dump: 5, digger: 0, police: 2, tractor: 3, mixer: 4, doctor: 1, dozer: 0, crane: 1 };
const hidden = shuffleBag([...LEVELS]),
  coat = shuffleBag([...PAINT.keys()]);
// історії нових рівнів: назва, name, про що, about
LEVELS.plots = [
  [
    'Після будівництва',
    'After the Building Site',
    'На будівництві було багато болота.',
    'There was a lot of mud at the building site.',
  ],
  ['Черга на мийку', 'A Line at the Wash', 'До мийки під’їхав новий гість.', 'A new visitor has come to the wash.'],
  ['Сільська дорога', 'The Country Road', 'На сільській дорозі самі калюжі.', 'The country road is full of puddles.'],
  ['Перед парадом', 'Before the Parade', 'На параді машини мають блищати.', 'Cars must shine at the parade.'],
  ['Болотяна загадка', 'The Muddy Riddle', 'Під болотом нічого не видно.', 'You cannot see a thing under the mud.'],
  ['Робочий день', 'A Working Day', 'Машина важко працювала цілий день.', 'The machine has worked hard all day.'],
  ['Весняна відлига', 'The Spring Thaw', 'Сніг розтанув, і всюди болото.', 'The snow has melted, and there is mud everywhere.'],
  ['Чисто до блиску', 'Shiny Clean', 'Сьогодні миємо до блиску.', 'Today we wash until it shines.'],
];
LEVELS.endless = () =>
  ongoing(
    ['Мийка без кінця', 'Endless Wash'],
    ['До мийки стоїть довга-довга черга.', 'There is a long, long line at the wash.'],
    ['Яка машина сховалася під болотом?', 'What is hiding under the mud?'],
    { who: hidden().who, paint: coat() },
  );
const GLASS = '#cdeafb',
  wheel = (x, r = 25, y = 88 - r) => (E(x, y, r, r, '#454a63'), E(x, y, r * 0.45, r * 0.45, '#e6e9f2')),
  tracks = (a, b) => (
    P(
      `M${a} 40 H${b} Q${b + 24} 40 ${b + 24} 64 Q${b + 24} 88 ${b} 88 H${a} Q${a - 24} 88 ${a - 24} 64 Q${a - 24} 40 ${a} 40Z`,
      '#454a63',
    ),
    [0, 1, 2, 3].forEach((i) => E(a + ((b - a) * i) / 3, 64, 12, 12, '#a9b0c6'))
  ),
  // очі й усмішка у вікні кабіни
  face = (x, y, w = 11) => (eye(x - w, y, 5), eye(x + w, y, 5), P(`M${x - 7} ${y + 10} q7 8 14 0`, null, INK, 4)),
  lamp = (x, y) => E(x, y, 14, 10, calm || T % 0.8 < 0.4 ? '#3f8fe0' : '#9fe0ff'),
  boxy = (a, y, b, h, c) => P(`M${a} ${y} H${b} V${y + h} H${a}Z`, c);
// обличчям праворуч, центр у 0,0, поле 300×220, земля на 88
const MACHINE = {
  dump: (c, d) => {
    boxy(-128, 36, 124, 22, '#5b6180');
    P('M-136 -44 H22 L8 34 H-108Z', c);
    P('M-104 -40 L-88 30 M-62 -40 L-54 30 M-20 -40 L-20 30', null, d, 8);
    P('M34 50 V-46 H84 Q104 -44 110 -6 L128 6 V50Z', '#ffd98a');
    P('M50 -4 V-32 H82 Q92 -30 98 -4Z', GLASS);
    face(74, -20, 9);
    E(124, 28, 6, 8, '#fff8ea');
    for (const x of [-92, -36, 88]) wheel(x);
  },
  digger: (c, d) => {
    tracks(-90, 24);
    P('M-112 40 V-14 H-34 V-70 H24 Q38 -68 42 -20 V40Z', c);
    P('M-20 -16 V-56 H20 Q28 -52 30 -16Z', GLASS);
    face(4, -36, 9);
    P('M-104 12 H-46 M-104 26 H-46', null, d, 7);
    P('M34 14 L78 -78', null, d, 22);
    P('M78 -78 L120 -14', null, c, 18);
    E(78, -78, 9, 9, '#fff8ea');
    P('M98 -20 H142 Q146 26 108 32 L112 14 L92 10Z', '#7b86a5');
  },
  police: (c) => {
    P('M-136 60 V14 Q-134 2 -112 0 L-78 -6 L-50 -52 H42 L78 -6 Q134 0 138 26 V60Z', '#fff8ea');
    P('M-136 60 V26 H138 V60Z', c);
    P('M-58 -6 L-36 -40 H-6 V-6Z', GLASS);
    P('M6 -6 V-40 H34 L60 -6Z', GLASS);
    face(28, -22, 9);
    lamp(-4, -62);
    P('M-10 30 L-4 42 L10 43 L0 52 L3 64 L-10 57 L-22 64 L-19 52 L-30 43 L-16 42Z', '#ffd23f');
    E(130, 24, 7, 9, '#ffd23f');
    for (const x of [-82, 84]) wheel(x, 27);
  },
  tractor: (c, d) => {
    P('M-10 44 V-14 H104 Q122 -12 122 12 V44Z', c);
    P('M-96 44 V-86 H8 V44Z', d);
    P('M-106 -86 H18', null, '#5b6180', 13);
    P('M-78 -14 V-68 H-6 V-14Z', GLASS);
    face(-36, -44);
    P('M72 -16 V-62', null, '#5b6180', 12);
    if (!calm) for (const i of [0, 1]) E(72 - i * 12, -80 - i * 12, 8 + i * 3, 7 + i * 3, '#ffffffcc');
    P('M30 6 H104 M30 22 H104', null, d, 6);
    E(120, 0, 6, 8, '#fff8ea');
    wheel(-62, 48);
    wheel(90, 29);
  },
  mixer: (c, d) => {
    boxy(-128, 34, 122, 22, '#5b6180');
    P('M-124 34 L-108 -4 H-90 L-94 34Z', '#7b86a5');
    P('M-134 -34 L-74 -70 Q-20 -88 24 -28 Q32 10 -14 28 Q-74 30 -122 -2Z', '#fff8ea');
    const k = calm ? 0 : Math.sin(T * 2) * 10;
    P(`M${-96 + k} -56 Q${-70 + k} -16 ${-90 + k} 14 M${-46 + k} -76 Q${-16 + k} -22 ${-42 + k} 26`, null, c, 17);
    P('M38 48 V-48 H86 Q106 -46 112 -6 L126 6 V48Z', d);
    P('M54 -6 V-34 H84 Q94 -32 100 -6Z', GLASS);
    face(77, -21, 9);
    E(122, 28, 6, 8, '#fff8ea');
    for (const x of [-92, -36, 88]) wheel(x);
  },
  doctor: (c, d) => {
    P('M-134 60 V-66 Q-132 -74 -122 -74 H52 Q72 -72 92 -16 L124 -4 Q134 2 134 18 V60Z', '#fff8ea');
    P('M-134 44 H134', null, c, 14);
    P('M34 -18 V-54 H50 Q62 -52 76 -18Z', GLASS);
    face(53, -33, 8);
    P('M-52 22 Q-98 -10 -78 -36 Q-62 -50 -52 -30 Q-42 -50 -26 -36 Q-6 -10 -52 22Z', c);
    lamp(16, -84);
    E(128, 20, 6, 9, '#ffd23f');
    P('M-130 -52 H20', null, d, 5);
    for (const x of [-84, 84]) wheel(x, 27);
  },
  dozer: (c, d) => {
    tracks(-92, 40);
    P('M-112 42 V-8 H-88 V-80 H-14 V-8 H60 Q72 -4 72 18 V42Z', c);
    P('M-98 -80 H-4', null, d, 12);
    P('M-74 -14 V-60 H-28 V-14Z', GLASS);
    face(-51, -40, 10);
    P('M34 -10 V-46', null, '#5b6180', 11);
    P('M2 10 H56 M2 24 H56', null, d, 7);
    P('M56 58 H100', null, '#7b86a5', 14);
    P('M98 -4 Q122 38 98 82 L132 88 Q120 40 134 -12Z', '#a9b0c6');
  },
  crane: (c, d) => {
    boxy(-132, 34, 132, 24, '#5b6180');
    P('M52 40 V-24 H96 Q116 -22 122 6 L134 14 V40Z', c);
    P('M66 8 V-12 H94 Q104 -10 108 8Z', GLASS);
    face(88, -2, 8);
    P('M-116 34 V-8 H-46 V34Z', d);
    P('M-86 -10 L62 -92', null, c, 21);
    for (const i of [1, 2, 3, 4]) E(-86 + i * 30, -10 - i * 16.5, 5, 5, '#fff8ea');
    P('M62 -92 V-58', null, '#5b6180', 5);
    P('M62 -58 Q80 -46 66 -36 Q54 -32 50 -44', null, '#7b86a5', 9);
    E(-86, -10, 15, 15, '#fff8ea');
    for (const x of [-96, -40, 92]) wheel(x);
  },
};
const drawn = sticker((k, paint) => MACHINE[k](...PAINT[paint]), 4);

const COLS = 30,
  ROWS = 22; // поле 300×220 ділимо на клітинки по 10
let dirty = new Set(), // клітинки з болотом, під якими є машина
  body = 1, // скільки таких клітинок було
  rubs = [], // де вже терли: [x, y] у полі
  mud = null, // малюнок болота
  sponge = null, // палець: {x, y, id}
  squeak = 0,
  S = 1,
  X = 0,
  Y = 0;
const lvl = () => LEVELS[lv],
  paintOf = (L) => L.paint ?? OWN[L.who],
  reach = () => 30 - able() * 4; // радіус губки: кому важко, тому більша
const onto = (canvas, w, h, f) => {
  const screen = g;
  canvas.width = w;
  canvas.height = h;
  g = canvas.getContext('2d', { willReadFrequently: w == COLS });
  f();
  g = screen;
  return canvas;
};
// які клітинки займає машина: малюємо її крихітною і дивимося, де не прозоро
function buried(k) {
  const small = onto(document.createElement('canvas'), COLS, ROWS, () =>
      at(COLS / 2, ROWS / 2, 0.1, () => MACHINE[k](...PAINT[0])),
    ),
    a = small.getContext('2d').getImageData(0, 0, COLS, ROWS).data,
    out = new Set();
  for (let i = 0; i < COLS * ROWS; i++) if (a[i * 4 + 3] > 120) out.add(i);
  return out;
}
function start(i) {
  dirty = buried(LEVELS[i].who);
  body = dirty.size;
  rubs = [];
  sponge = mud = null;
}
function place() {
  const wide = W > H;
  S = Math.min((W - 16) / 300, (H * (wide ? 0.78 : 0.62)) / 220);
  X = W / 2;
  Y = H * (wide ? 0.56 : 0.46);
  mud = null; // новий розмір: малюємо болото заново
}
const cell = (i) => ({ x: X + ((i % COLS) * 10 - 145) * S, y: Y + (((i / COLS) | 0) * 10 - 105) * S }),
  look = () => ({ left: dirty.size, body, dirty: [...dirty].map(cell), r: reach() * S });
function wipe([x, y]) {
  const c = mud.getContext('2d'),
    r = reach() * S * DPR;
  c.globalCompositeOperation = 'destination-out';
  c.beginPath();
  c.ellipse((x + 160) * S * DPR, (y + 120) * S * DPR, r, r, 0, 0, TAU);
  c.fill();
}
function muddy() {
  if (mud) return;
  mud = onto(document.createElement('canvas'), Math.ceil(320 * S * DPR), Math.ceil(240 * S * DPR), () => {
    g.scale(S * DPR, S * DPR);
    // хвилястий край, наче велика ляпка
    let d = '';
    for (let i = 0; i < 26; i++) {
      const a = (i * TAU) / 26,
        k = i % 2 ? 1 : 0.93,
        x = 160 + Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** 0.5 * 156 * k,
        y = 120 + Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** 0.5 * 116 * k;
      d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    P(d + 'Z', '#8a6240', '#8a6240', 8);
    for (let i = 0; i < 46; i++)
      E(24 + ((i * 97.3) % 272), 22 + ((i * 61.7) % 196), 6 + (i % 5) * 3, 4 + (i % 4) * 2.4, i % 2 ? '#7a5536' : '#9a714c');
  });
  rubs.forEach(wipe);
}
function rub(x, y) {
  const p = [(x - X) / S, (y - Y) / S],
    r = reach(),
    was = dirty.size;
  muddy();
  rubs.push(p);
  wipe(p);
  for (const i of dirty)
    if (Math.hypot((i % COLS) * 10 - 145 - p[0], ((i / COLS) | 0) * 10 - 105 - p[1]) < r + 3) dirty.delete(i);
  if (dirty.size == was) return;
  idle = 0;
  if (T > squeak) {
    squeak = T + 0.09;
    tone(900 + Math.random() * 500, 0.06, 'sine', 0.03, 1300);
    burst(x, y, 2, ['#fff', '#bfe9fb', '#8fd3f7']);
  }
  if (dirty.size > body * 0.06) return;
  // лишилися краплі: решту змиває водою
  dirty.clear();
  sponge = null;
  tell(tr('Чисто!', 'All clean!'));
  win();
  tone(330, 0.16, 'square', 0.04, 330, 0.9);
  tone(330, 0.3, 'square', 0.04, 330, 1.15);
}
// палець рухається швидко, тож протираємо весь відрізок
function sweep(a, b) {
  const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (reach() * S * 0.7)) || 1;
  for (let i = 1; i <= n && mode == 'play'; i++) rub(a.x + ((b.x - a.x) * i) / n, a.y + ((b.y - a.y) * i) / n);
}
const play = () => {};
// мийка: кахлі, смугастий дашок, мокра підлога
function garageWall(floor) {
  g.fillStyle = '#d5eef7';
  g.fillRect(0, 0, W, H);
  const q = 46 * U;
  for (let y = q; y < floor; y += q) P(`M0 ${y | 0} H${W}`, null, '#bfe0ee', 3);
  for (let x = q / 2; x < W; x += q) P(`M${x | 0} 0 V${floor | 0}`, null, '#bfe0ee', 3);
  g.fillStyle = '#a9b7cb';
  g.fillRect(0, floor, W, H);
  P(`M-9 ${floor | 0} H${W + 9}`, null, '#f7faff', 9 * U);
  for (const [x, y, r] of [
    [0.2, 0.35, 0.16],
    [0.78, 0.6, 0.2],
    [0.3, 0.86, 0.14],
  ])
    E(W * x, floor + (H - floor) * y, W * r, W * r * 0.16, '#bccadd');
}
const bubbles = () => {
  for (let i = 0; i < 9; i++) {
    const t = calm ? 0.5 : (T * 0.12 + i / 9) % 1,
      x = (i * 0.37 + 0.08) % 1;
    P(`M${(W * x + 9 * U) | 0} ${(H * (1 - t)) | 0} a${9 * U} ${9 * U} 0 1 0 0.1 0Z`, '#ffffff55', '#fff', 2.5);
  }
};
const foam = () => (
  P('M-24 -13 H24 Q30 -13 30 -6 V9 Q30 15 24 15 H-24 Q-30 15 -30 9 V-6 Q-30 -13 -24 -13Z', '#ffd23f', INK, 4),
  E(-12, -2, 4, 3, '#e0a91c'),
  E(6, 5, 5, 3.4, '#e0a91c'),
  E(16, -4, 3.4, 3, '#e0a91c'),
  E(-18, -17, 9, 8, '#fff'),
  E(-4, -20, 11, 10, '#fff'),
  E(11, -17, 8, 8, '#fff')
);
const splashy = (glad) => (at(0, 0, 0.42, () => beast('pig', glad)), at(48, -44, 0.8, foam, -0.3));
const alive = (k, paint, s, x, y) =>
  at(
    x,
    y - (calm ? 0 : Math.abs(Math.sin(T * 6)) * 9 * s),
    s,
    () => living(1, () => drawn(k, paint)),
    calm ? 0 : Math.sin(T * 6) * 0.025,
  );
function scene() {
  if (mode == 'title') {
    const s = Math.min(W / 330, TH / 540);
    garageWall(TH * 0.6);
    bubbles();
    alive('digger', 0, s, W / 2 - 4 * s, TH * 0.5);
    return at(W / 2 - 92 * s, TH * 0.84, s * 0.8, () => living(3, () => splashy(0)));
  }
  const L = lvl(),
    joy = mode == 'joy';
  garageWall(Y + 60 * S);
  if (joy) {
    bubbles();
    return alive(L.who, paintOf(L), S * 0.98, X, Y);
  }
  still('machine' + L.who + paintOf(L), X - 160 * S, Y - 120 * S, 320 * S, 240 * S, () =>
    at(X, Y, S * 0.98, () => drawn(L.who, paintOf(L))),
  );
  muddy();
  g.drawImage(mud, X - 160 * S, Y - 120 * S, 320 * S, 240 * S);
  const low = Y + 120 * S;
  if (H - low > 90 * U)
    at(W * 0.5, Math.min(H - 14, low + 150 * S), Math.min(S, (H - low) / 150), () => living(3, () => splashy(0)));
  if (sponge) at(sponge.x, sponge.y, S * 1.15, foam);
  else if (mode == 'play' && dirty.size && (idle > 4 || (idle > 0.8 && !rubs.length))) {
    const p = cell([...dirty][dirty.size >> 1]);
    at(p.x + (calm ? 0 : Math.sin(T * 5) * 26 * S), p.y + 10 * S, S * 1.1, hand);
  }
}
const portrait = (i, done) => {
  P('M20 0 H280 Q300 0 300 20 V180 Q300 200 280 200 H20 Q0 200 0 180 V20 Q0 0 20 0Z', '#d5eef7');
  P('M0 150 H300 V180 Q300 200 280 200 H20 Q0 200 0 180Z', '#a9b7cb');
  const L = LEVELS[i];
  at(150, 98, 0.82, () => drawn(L.who, paintOf(L)));
  if (done) return;
  // лише краєчок видно, решта в болоті
  P('M0 74 Q50 48 104 80 T206 88 T300 66 V180 Q300 200 280 200 H20 Q0 200 0 180Z', '#8a6240');
  for (const [x, y] of [
    [50, 110],
    [110, 150],
    [170, 120],
  ])
    E(x, y, 16, 9, '#7a5536');
  at(236, 194, 0.86, () => splashy(0));
};
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play' || sponge) return;
  sponge = { x: e.clientX, y: e.clientY, id: e.pointerId };
  sweep(sponge, sponge);
});
addEventListener('pointermove', (e) => {
  if (sponge?.id !== e.pointerId) return;
  const was = sponge;
  sponge = { x: e.clientX, y: e.clientY, id: e.pointerId };
  sweep(was, sponge);
});
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => sponge?.id === e.pointerId && (sponge = null));
keys(() => {
  const p = cell([...dirty][dirty.size >> 1]);
  rub(p.x, p.y);
});
titled('Мийка машин', 'The Truck Wash');
cv.setAttribute(
  'aria-label',
  tr('Машина в болоті. Пробіл змиває трохи болота.', 'A machine covered in mud. Space washes some of it off.'),
);
levels('machines');
