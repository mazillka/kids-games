/* Потяг Чуха: посади всіх у свої вагони й потягни за гудок. */
const REST = ['Потяг стоїть у депо', 'The train is in the depot'];
// by: за чим шукати вагон (box колір, beast звірятко, shape форма); cars: вагони зліва направо; load: у який вагон їде кожна річ
const LEVELS = [
  {
    by: 'box',
    cars: ['red'],
    load: [0, 0],
    name: ['Перший рейс', 'The first trip'],
    ask: [
      'Ведмедик Чух везе подарунки. Перетягни червоні коробки в червоний вагон, а тоді натисни на гудок!',
      'Chuff the bear is taking presents. Drag the red boxes into the red wagon, then press the whistle!',
    ],
    end: ['Чух-чух! Подарунки приїхали вчасно.', 'Choo-choo! The presents came on time.'],
  },
  {
    by: 'box',
    cars: ['blue', 'yellow'],
    load: [0, 1],
    name: ['Два вагони', 'Two wagons'],
    ask: ['Синє їде в синьому вагоні, жовте в жовтому.', 'Blue goes in the blue wagon and yellow in the yellow one.'],
    end: ['Нічого не переплутали! Чух пишається.', 'Nothing got mixed up! Chuff is proud.'],
  },
  {
    by: 'beast',
    cars: ['hare', 'elephant'],
    load: [1, 0],
    name: ['Квитки, будь ласка', 'Tickets, please'],
    ask: [
      'На вагонах намальовано, хто де сидить. Посади друзів!',
      'The pictures on the wagons show who sits where. Help the friends aboard!',
    ],
    end: ['Слоник зайняв два місця, та ніхто не сварився.', 'The elephant took two seats, but nobody minded.'],
  },
  {
    by: 'box',
    cars: ['red', 'green', 'blue'],
    load: [1, 0, 2, 1],
    name: ['Веселковий потяг', 'The rainbow train'],
    ask: ['Три кольори, чотири коробки. Знайди кожній свій вагон!', 'Three colours and four boxes. Find a wagon for each one!'],
    end: ['Потяг яскравий, як веселка після дощу.', 'The train is as bright as a rainbow after the rain.'],
  },
  {
    by: 'shape',
    cars: ['circle', 'square'],
    load: [0, 1, 0],
    name: ['Кругле й квадратне', 'Round and square'],
    ask: [
      'Кругле їде туди, де коло, а квадратне туди, де квадрат.',
      'Round things go to the circle and square things go to the square.',
    ],
    end: ['Нічого не котиться й не гримить. Їдемо!', 'Nothing rolls and nothing rattles. Off we go!'],
  },
  {
    by: 'beast',
    cars: ['fox', 'pig', 'mouse'],
    load: [2, 0, 1],
    name: ['Потяг до моря', 'The train to the sea'],
    ask: ['Друзі їдуть купатися. Знайди кожному його вагон!', 'The friends are going for a swim. Find each one’s wagon!'],
    end: ['Море вже видно! Мишка першою закричала «ура».', 'We can see the sea! The mouse shouted hooray first.'],
  },
  {
    by: 'shape',
    cars: ['star', 'circle', 'triangle'],
    load: [2, 0, 1, 0],
    name: ['Нічний потяг', 'The night train'],
    ask: [
      'Потяг везе прикраси на свято: зірки, кола й трикутники.',
      'The train is taking decorations to a party: stars, circles and triangles.',
    ],
    end: ['Свято сяє! Чух привіз усе до останньої зірки.', 'The party is shining! Chuff brought every single star.'],
  },
  {
    by: 'beast',
    cars: ['lion', 'sheep', 'raccoon', 'hare'],
    load: [3, 1, 0, 2],
    name: ['Найдовший потяг', 'The longest train'],
    ask: ['Аж чотири вагони! Чух відвезе всіх друзів додому.', 'Four wagons this time! Chuff will take all the friends home.'],
    end: [
      'Усі вдома. Чух погладив потяг і сказав: «На добраніч!»',
      'Everyone is home. Chuff patted the train and said good night.',
    ],
  },
];
const HUE = { red: '#ef5350', blue: '#4d9fe0', yellow: '#ffcb3d', green: '#58b56c', purple: '#a57be0' },
  KINDS = {
    box: Object.keys(HUE),
    beast: ['hare', 'elephant', 'fox', 'pig', 'mouse', 'lion', 'sheep', 'raccoon'],
    shape: ['circle', 'square', 'triangle', 'star'],
  },
  turn = shuffleBag(['box', 'beast', 'shape']);
LEVELS.endless = (n) => {
  const by = turn(),
    cars = shuffled(KINDS[by]).slice(0, Math.min(3, amount(2 + (n > 3 ? 1 : 0)))),
    load = shuffled([...cars.keys(), ...cars.keys()]).slice(0, cars.length + 1);
  return ongoing(
    ['Потяг без кінця', 'The Endless Train'],
    ['Чух їде від станції до станції.', 'Chuff goes from station to station.'],
    ['Знайди кожному свій вагон!', 'Find the right wagon for everyone!'],
    { by, cars, load },
  );
};
let items = [], // {k: вагон, x, y, home, in}
  go = 0, // потяг рушив: від 0 до 1
  enter = 0, // потяг під'їжджає: від 0 до 1
  misses = 0,
  wrong = 0, // вагон, що щойно відмовив, хитається
  S = 1,
  RY = 0, // рейки
  R = 40, // розмір речей на пероні
  horn = { x: 0, y: 0, r: 40 };
const CAR = 118, // крок вагонів
  LOCO = 150;
const lvl = () => LEVELS[lv],
  long = () => LOCO + lvl().cars.length * CAR,
  carAt = (i) => ({ x: W / 2 - (long() * S) / 2 + (i + 0.5) * CAR * S, y: RY - 52 * S }),
  ready = () => items.length > 0 && items.every((t) => t.in),
  look = () => ({ items, cars: lvl().cars.map((_, i) => carAt(i)), ready: ready(), horn, go, R });
function start(i) {
  items = LEVELS[i].load.map((k) => ({ k, x: 0, y: 0, home: { x: 0, y: 0 }, in: false }));
  go = misses = wrong = 0;
  enter = calm ? 1 : 0;
  held = null;
}
function place() {
  const wide = W > H;
  if (mode == 'title') return;
  S = Math.min((W - 12) / long(), (H * (wide ? 0.42 : 0.26)) / 150, 1.5 * U);
  RY = H * (wide ? 0.54 : 0.46);
  const n = items.length,
    cols = wide ? n : Math.min(n, n == 4 ? 2 : 3),
    rows = Math.ceil(n / cols),
    room = H - RY - 26 * S;
  R = Math.min((W - 24) / cols / 2.3, room / rows / 2.3, 58 * U);
  items.forEach((t, i) => {
    const r = (i / cols) | 0,
      inRow = r == rows - 1 ? n - r * cols : cols;
    t.home = { x: W / 2 + ((i % cols) - (inRow - 1) / 2) * R * 2.3, y: RY + 26 * S + room / 2 + (r - (rows - 1) / 2) * R * 2.2 };
    if (!t.in) Object.assign(t, t.home);
  });
  horn = { x: W / 2, y: RY + 26 * S + room / 2, r: Math.min(room * 0.34, 74 * U) };
}
function load(t, i) {
  idle = 0;
  if (i != t.k) {
    misses++;
    slips++;
    wrong = i + 1;
    tm = 0;
    Object.assign(t, t.home);
    nope();
    return tell(tr('Це інший вагон.', 'That is another wagon.'));
  }
  misses = 0;
  t.in = true;
  const p = carAt(i),
    n = items.filter((t) => t.in).length;
  tone(392 * 2 ** (n / 7), 0.3, 'triangle', 0.14);
  burst(p.x, p.y - 30 * S, 9, ['#ffd23f', '#fff8ea', '#58b56c']);
  tell(tr(`${n} з ${items.length}`, `${n} of ${items.length}`));
  if (!ready()) return;
  const s = tr('Усі на місцях! Тисни на гудок!', 'All aboard! Press the whistle!');
  tell(s);
  say(s);
}
function whistle() {
  if (go || !ready()) return;
  idle = 0;
  go = 0.001;
  tune([523, 659], 0.22);
  for (let i = 0; i < 9; i++) tone(120, 0.09, 'square', 0.03, 80, 0.7 + i * (0.3 - i * 0.018));
}
function play(dt) {
  enter = Math.min(1, enter + dt * 0.9);
  if (wrong && tm > 0.5) wrong = 0;
  if (go && (go += dt * 0.42) >= 1) win();
}
const FORM = {
  circle: (c) => E(0, 0, 32, 32, c),
  square: (c) => P('M-28 -28 H28 V28 H-28Z', c),
  triangle: (c) => P('M0 -32 L34 28 H-34Z', c),
  star: (c) => P('M0 -36 L10 -12 L36 -10 L16 7 L23 32 L0 18 L-23 32 L-16 7 L-36 -10 L-10 -12Z', c),
};
const parcel = (c) => (
    P('M-30 -26 H30 V30 H-30Z', c),
    P('M0 -26 V30 M-30 2 H30', null, '#fff8ea', 8),
    P('M0 -28 Q-22 -48 -24 -30 Q-16 -24 0 -28 Q22 -48 24 -30 Q16 -24 0 -28Z', '#fff8ea')
  ),
  boxed = sticker(parcel, 3.4),
  formed = sticker((k) => FORM[k]('#ff9a3c'), 3.4);
// річ або пасажир у полі ±50
function cargo(by, k, glad) {
  if (by == 'box') boxed(HUE[k]);
  else if (by == 'shape') formed(k);
  else at(0, 46, 0.32, () => beast(k, glad ? 1 : 0));
}
const wheels = (...xs) =>
  xs.forEach((x) =>
    at(
      x,
      -14,
      1,
      () => (E(0, 0, 14, 14, '#454a63'), P('M-7 0 H7 M0 -7 V7', null, '#c9d3e6', 4)),
      calm ? 0 : enter * 6 + go * go * 30,
    ),
  );
const tub = sticker((c) => (P('M-52 -18 V-80 H52 V-18Z', c), P('M-60 -20 H60', null, '#5b6180', 9), wheels(-32, 32)), 3.4);
function wagon(by, k) {
  tub(by == 'box' ? HUE[k] : by == 'shape' ? '#6fb6c9' : '#b98ad9');
  if (by == 'box') return;
  E(0, -50, 28, 26, '#fff8ea');
  if (by == 'shape') at(0, -50, 0.52, () => FORM[k](INK));
  else {
    g.save();
    g.beginPath();
    g.ellipse(0, -50, 27, 25, 0, 0, TAU);
    g.clip();
    at(0, -3, 0.22, () => beast(k));
    g.restore();
  }
}
const engine = sticker(() => {
  P('M-62 -22 V-118 H-2 V-22Z', '#e8473f');
  P('M-70 -118 H6', null, '#7d3630', 12);
  P('M-2 -22 V-74 H52 Q66 -72 66 -48 Q66 -24 52 -22Z', '#4d9fe0');
  P('M26 -74 L22 -104 H48 L44 -74Z', '#454a63');
  P('M-50 -66 V-106 H-14 V-66Z', '#bfe3f8');
  E(66, -48, 7, 11, '#ffd23f');
  P('M-66 -22 H72 L84 -6 H60', '#ffcb3d');
  wheels(-40, 0, 40);
}, 3.4);
function driver() {
  g.save();
  g.beginPath();
  g.rect(-50, -106, 36, 40);
  g.clip();
  at(-32, -30, 0.21, () => beast('bear', mode == 'joy' ? 1 : 0));
  g.restore();
}
function train(L, glad, puff) {
  const n = L.cars.length;
  L.cars.forEach((k, i) =>
    at((i + 0.5) * CAR, 0, 1, () => {
      const inside = mode == 'title' ? [0] : items.filter((t) => t.in && t.k == i);
      inside.forEach((_, j) =>
        at((j - (inside.length - 1) / 2) * 40, -98, L.by == 'beast' ? 0.8 : 0.66, () => cargo(L.by, k, glad)),
      );
      P(`M54 -20 H${CAR - 54}`, null, '#5b6180', 7);
      at(0, 0, 1, () => wagon(L.by, k), wrong == i + 1 && !calm ? Math.sin(tm * 40) * 0.05 : 0);
    }),
  );
  at(n * CAR + 66, 0, 1, () => {
    if (puff && !calm)
      for (let i = 0; i < 4; i++) {
        const t = (T * 0.8 + i / 4) % 1;
        g.globalAlpha = 0.8 * (1 - t);
        E(35 - t * 70, -112 - t * 46, 9 + t * 16, 8 + t * 14, '#fff');
      }
    g.globalAlpha = 1;
    engine();
    driver();
  });
}
const whistlePic = () => (
  P('M0 -34 V-14', null, '#8a5f3c', 7),
  E(0, 6, 25, 23, '#ffd23f'),
  P('M-34 26 H34', null, '#ffcb3d', 13),
  E(0, 36, 8, 8, '#8a5f3c')
);
const bell = sticker(whistlePic, 3.6);
function world(y, night) {
  g.fillStyle = night ? '#3a4683' : '#c4e8fb';
  g.fillRect(0, 0, W, H);
  if (night) for (let i = 0; i < 24; i++) E((i * 151.7) % W, (i * 47.3) % (y * 0.7), 1.8, 1.8, '#fff8ea');
  E(W * 0.15, y + 10, W * 0.5, y * 0.32, night ? '#4a6a86' : '#b9e2a0');
  E(W * 0.85, y + 20, W * 0.6, y * 0.24, night ? '#42607c' : '#a8d88c');
  g.fillStyle = night ? '#3f5f72' : '#93cb78';
  g.fillRect(0, y - 6 * S, W, H);
  for (let x = 0; x < W + 20; x += 26 * S) P(`M${x | 0} ${(y - 1 * S) | 0} v${8 * S}`, null, '#8a5f3c', 9 * S);
  P(`M-9 ${y | 0} H${W + 9}`, null, '#7b86a5', 6 * S);
}
function scene() {
  if (mode == 'title') {
    S = Math.min(W / 400, TH / 520);
    const y = TH * 0.72;
    world(y, false);
    return at(W / 2 - 193 * S * 0.92 + (calm ? 0 : Math.sin(T * 1.3) * 5 * S), y, S * 0.92, () =>
      train({ by: 'beast', cars: ['hare', 'pig'] }, true, true),
    );
  }
  const L = lvl(),
    joy = mode == 'joy',
    back = joy ? Math.max(0, 1 - tm * 1.1) : 1 - enter;
  world(RY, L.name[1] == 'The night train');
  const x = W / 2 - (long() * S) / 2 - (calm ? 0 : back ** 2 * W * 1.4) + (joy ? 0 : go * go * W * 1.5);
  at(x, RY - (joy && !calm ? Math.abs(Math.sin(T * 7)) * 3 : 0), S, () => train(L, joy, go || joy || enter < 1));
  if (joy) return;
  // перон
  P(`M-20 ${RY + 22 * S} H${W + 20} V${H + 20} H-20Z`, '#f1dfc0');
  P(`M-20 ${RY + 22 * S} H${W + 20}`, null, '#fff8ea', 8 * S);
  for (const t of items) {
    if (t.in) continue;
    E(t.home.x, t.home.y + R * 0.86, R * 0.7, R * 0.14, '#0001');
    if (t != held) at(t.x, t.y, R / 54, () => cargo(L.by, L.cars[t.k]));
  }
  if (held) at(held.x, held.y, (R / 54) * 1.12, () => cargo(L.by, L.cars[held.k], true));
  if (ready() && !go) {
    const k = calm ? 1 : 1 + Math.sin(T * 6) * 0.05;
    E(horn.x, horn.y + 5, horn.r, horn.r, '#0002');
    E(horn.x, horn.y, horn.r * k, horn.r * k, '#fff8ea');
    at(horn.x, horn.y, (horn.r / 56) * k, bell);
    if (idle > 3) at(horn.x + horn.r * 0.3, horn.y + horn.r * 0.5, S, hand);
  } else if (mode == 'play' && !held && (idle > 5 || misses > 1)) {
    const t = items.find((t) => !t.in);
    if (!t) return;
    const c = carAt(t.k),
      k = calm ? 0 : Math.min(1, (T % 2.2) / 1.5);
    at(t.x + (c.x - t.x) * k + 6, t.y + (c.y - t.y) * k + 16, S, hand);
  }
}
const portrait = (i, done) => {
  const L = LEVELS[i],
    n = L.cars.length,
    s = Math.min(0.9, 290 / (LOCO + n * CAR)),
    was = items;
  items = done ? L.load.map((k) => ({ k, in: true })) : [];
  P('M20 0 H280 Q300 0 300 20 V180 Q300 200 280 200 H20 Q0 200 0 180 V20 Q0 0 20 0Z', '#c4e8fb');
  P('M0 150 H300 V180 Q300 200 280 200 H20 Q0 200 0 180Z', '#93cb78');
  P('M8 152 H292', null, '#7b86a5', 6);
  at(150 - ((LOCO + n * CAR) * s) / 2, 150, s, () => train(L, done, false));
  items = was;
};
dragging(
  (x, y) =>
    go
      ? null
      : items
          .filter((t) => !t.in && Math.hypot(t.x - x, t.y - y) < R * 1.25)
          .sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0],
  (t) => {
    // піднесли до потяга: рахуємо найближчий вагон
    const i = lvl()
      .cars.map((_, i) => [Math.abs(carAt(i).x - t.x), i])
      .sort((a, b) => a[0] - b[0])[0][1];
    if (t.y < RY + 24 * S && Math.abs(carAt(i).x - t.x) < CAR * S * 0.9) load(t, i);
    else Object.assign(t, t.home);
  },
);
cv.addEventListener(
  'pointerdown',
  (e) => mode == 'play' && ready() && Math.hypot(e.clientX - horn.x, e.clientY - horn.y) < horn.r * 1.2 && whistle(),
);
addEventListener('pointercancel', () => items.forEach((t) => !t.in && t != held && Object.assign(t, t.home)));
keys(() => {
  const t = items.find((t) => !t.in);
  t ? load(t, t.k) : whistle();
});
titled('Потяг Чух-Чух', 'The Choo-Choo Train');
cv.setAttribute(
  'aria-label',
  tr(
    'Потяг і перон. Пробіл садить наступного пасажира, а тоді дає гудок.',
    'A train and a platform. Space seats the next passenger, then blows the whistle.',
  ),
);
levels('train');
