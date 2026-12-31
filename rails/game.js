/* Веди потяг: тримай велику кнопку, щоб їхати, відпусти, щоб зупинитися. Дорогою станції, світлофор, вівця на рейках і розвилки. */
const REST = ['Потяг відпочиває', 'The train is resting'];
// дорога: ['stop', хто сідає], ['sheep'], ['light'], ['fork', куди, куди не треба], ['tunnel'], ['bridge']; наприкінці завжди дім
const LEVELS = [
  {
    road: [['stop', 'hare']],
    name: ['Перша поїздка', 'The first ride'],
    ask: [
      'Ведмедик Чух кличе тебе в кабіну. Тримай зелену кнопку, і потяг поїде. Відпусти, і він зупиниться. Забери зайчика!',
      'Chuff the bear invites you to drive. Hold the green button to go. Let go to stop. Pick up the little hare!',
    ],
    end: ['Зайчик удома. Ти справжній машиніст!', 'The hare is home. You are a real train driver!'],
  },
  {
    road: [['stop', 'mouse'], ['tunnel'], ['stop', 'pig']],
    name: ['Крізь гору', 'Through the mountain'],
    ask: [
      'Мишка й поросятко чекають на станціях. А між ними тунель!',
      'The mouse and the piglet are waiting at the stations. And there is a tunnel between them!',
    ],
    end: ['У тунелі було темно, та ніхто не злякався.', 'It was dark in the tunnel, but nobody was scared.'],
  },
  {
    road: [['stop', 'fox'], ['sheep'], ['stop', 'hare']],
    name: ['Овечка на рейках', 'A sheep on the track'],
    ask: [
      'Овечка задрімала просто на рейках. Натисни на гудок, і вона відійде!',
      'A sheep is napping right on the track. Press the whistle and she will step aside!',
    ],
    end: ['Овечка каже: «Бе-е, дякую, що розбудили!»', 'The sheep says, “Baa, thank you for waking me!”'],
  },
  {
    road: [['light'], ['stop', 'raccoon'], ['light']],
    name: ['Червоне й зелене', 'Red and green'],
    ask: ['На червоне світло потяг чекає. На зелене їде!', 'On red the train waits. On green it goes!'],
    end: ['Єнотові сподобалося блимати разом зі світлофором.', 'The raccoon loved blinking along with the signal.'],
  },
  {
    road: [
      ['stop', 'pig'],
      ['fork', 'fox', 'lion'],
      ['stop', 'fox'],
    ],
    name: ['Дві колії', 'Two tracks'],
    ask: [
      'Одна колія веде до лисички, а друга до лева. Їдьмо до лисички!',
      'One track goes to the fox and the other to the lion. Let’s go to the fox!',
    ],
    end: ['Лисичка вже пекла пиріжки. Вистачило всім!', 'The fox was baking pies. There was enough for everyone!'],
  },
  {
    road: [['bridge'], ['stop', 'elephant'], ['sheep'], ['tunnel']],
    name: ['Довгий міст', 'The long bridge'],
    ask: [
      'Попереду річка й міст. Слоник чекає на тому березі!',
      'There is a river and a bridge ahead. The elephant is waiting on the other side!',
    ],
    end: ['Міст витримав навіть слоника!', 'The bridge held even the elephant!'],
  },
  {
    night: true,
    road: [['stop', 'mouse'], ['light'], ['fork', 'lion', 'elephant'], ['stop', 'lion']],
    name: ['Нічний рейс', 'The night ride'],
    ask: [
      'Надворі ніч. Розвези друзів по домівках, а потім знайди колію до лева!',
      'It is night. Take the friends home and find the track to the lion!',
    ],
    end: ['Лев позіхнув і заснув під стукіт коліс.', 'The lion yawned and fell asleep to the sound of the wheels.'],
  },
  {
    road: [['stop', 'hare'], ['bridge'], ['fork', 'pig', 'mouse'], ['stop', 'pig'], ['sheep'], ['light'], ['stop', 'raccoon']],
    name: ['Велика подорож', 'The big journey'],
    ask: [
      'Найдовша дорога! Тут є все: міст, розвилка, овечка і світлофор.',
      'The longest road! It has everything: a bridge, a fork, a sheep and a signal.',
    ],
    end: ['Чух дарує тобі свій кашкет машиніста!', 'Chuff gives you his very own driver’s cap!'],
  },
];
const guest = shuffleBag(['hare', 'elephant', 'fox', 'pig', 'mouse', 'lion', 'raccoon']),
  extra = shuffleBag(['sheep', 'light', 'fork', 'tunnel', 'bridge']);
// історії нових рівнів: назва, name, про що, about
LEVELS.plots = [
  ['Перша зміна', 'The First Shift', 'Сьогодні потяг ведеш ти.', 'Today you are driving the train.'],
  [
    'Ранок на станції',
    'Morning at the Station',
    'На станціях уже виглядають потяг.',
    'People at the stations are looking out for the train.',
  ],
  ['Через ліс', 'Through the Forest', 'Дорога в’ється між деревами.', 'The track winds between the trees.'],
  ['Час обіду', 'Lunch Time', 'Усі поспішають додому на обід.', 'Everybody is hurrying home for lunch.'],
  ['Гірські рейки', 'Mountain Rails', 'Рейки підіймаються до самих гір.', 'The rails climb up to the mountains.'],
  ['Уважний машиніст', 'The Careful Driver', 'Уважний машиніст бачить усе попереду.', 'A careful driver sees everything ahead.'],
  ['Дорога додому', 'The Way Home', 'Друзі втомилися й хочуть додому.', 'The friends are tired and want to go home.'],
  [
    'Крізь усю країну',
    'Across the Whole Country',
    'Цього разу їдемо через усю країну.',
    'This time we are crossing the whole country.',
  ],
];
LEVELS.endless = (n) => {
  const thing = () => {
    const k = extra();
    return k == 'fork' ? [k, guest(), guest()] : [k];
  };
  return ongoing(
    ['Дорога без кінця', 'The Endless Railway'],
    ['Рейки біжать далеко-далеко.', 'The rails run far, far away.'],
    ['Забери друзів і їдь додому!', 'Pick up the friends and take them home!'],
    {
      road: Array.from({ length: Math.min(9, 4 + (n >> 1)) }, (_, i) => (i % 3 ? thing() : ['stop', guest()])),
      night: n % 4 == 3,
    },
  );
};
const STEP = 624, // відстань між пригодами: шість шматків рейок
  TILE = 104,
  FORK = TILE * 4, // довжина розвилки
  BACK = 125, // вагон позаду паровоза
  GAP = { sheep: 150, light: 120, fork: 80 }; // де потяг чекає сам
let road = [], // {k, x, who, no, up, t}: t рахує час відтоді, як пригода скінчилася
  n = 0, // яка пригода зараз
  X = 0,
  v = 0,
  finger = null, // палець на кнопці «їхати»
  push = 0, // пробіл везе потяг до цього часу
  rolling = false, // проїхали станцію і котимося назад
  board = 0, // пасажир сідає: від 0 до 1
  wait = 0,
  aboard = [],
  puffAt = 0,
  S = 1,
  RY = 0,
  map = { y: 0, a: 0, b: 0 },
  goBtn = { x: 0, y: 0, r: 40 },
  horn = { x: 0, y: 0, r: 40 };
const lvl = () => LEVELS[lv],
  now = () => road[n],
  margin = () => 120 - able() * 25, // як далеко від середини станції можна стати
  sx = (x) => W * 0.42 + (x - X) * S,
  blocked = () => GAP[now()?.k] && now().x - GAP[now().k] - X < 3,
  // біля станції велика кнопка просить відпустити
  braking = () => now()?.k == 'stop' && Math.abs(now().x - X) < margin(),
  signs = () =>
    now()?.k == 'fork' ? [-1, 1].map((d) => ({ x: sx(now().x + 112), y: RY + (d < 0 ? -128 : 112) * S, r: 40 * S })) : [],
  // котра табличка правильна: 0 верхня, 1 нижня
  right = () => (now()?.up ? 0 : 1),
  look = () => ({
    k: now()?.k,
    blocked: !!blocked(),
    braking: braking(),
    rolling,
    board,
    X,
    v,
    go: goBtn,
    horn,
    signs: signs(),
    right: right(),
    aboard,
  });
function start(i) {
  road = [...LEVELS[i].road, ['stop']].map(([k, who, no], j) => ({
    k,
    who,
    no,
    x: STEP * (j + 1),
    up: k == 'fork' && Math.random() < 0.5,
    t: 0,
    past: false,
  }));
  n = X = v = push = board = wait = puffAt = 0;
  rolling = false;
  finger = null;
  aboard = [];
}
function place() {
  const wide = W > H,
    r = Math.min(W * 0.17, H * (wide ? 0.15 : 0.11), 78 * U),
    q = $('home').getBoundingClientRect();
  if (mode == 'title') return;
  S = Math.min(W / 430, (H * (wide ? 0.27 : 0.24)) / 150, 1.7 * U);
  RY = H * (wide ? 0.52 : 0.5);
  map = { y: (q.top + q.bottom) / 2, a: q.right + 22 * U, b: W - q.right - 22 * U };
  horn = { x: wide ? r * 1.5 : W * 0.26, y: H - r * 1.35, r };
  goBtn = { x: wide ? W - r * 1.5 : W * 0.72, y: H - r * 1.35, r: r * (wide ? 1 : 1.12) };
}
// розвилка: колія відходить угору або вниз і вертається; x від початку розвилки
const ease = (t) => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t),
  bend = (x) => 60 * ease(x / 130) * (1 - ease((x - FORK + 130) / 130)),
  path = (x) => road.reduce((y, e) => (e.k == 'fork' && e.past ? y + (e.up ? -1 : 1) * bend(x - e.x) : y), 0);
function next() {
  now().past = true;
  n++;
  wait = 0;
  idle = 0;
}
const announce = (uk, en) => (tell(tr(uk, en)), say(tr(uk, en)));
function toot() {
  tone(523, 0.45, 'square', 0.04);
  tone(659, 0.45, 'square', 0.04);
  const e = now();
  if (e?.k != 'sheep' || e.x - X > 380) return;
  tone(330, 0.3, 'sawtooth', 0.04, 250, 0.4);
  next();
}
function pick(i) {
  if (i != right()) {
    slips++;
    nope();
    return announce('Це інший малюнок.', 'That is another picture.');
  }
  tone(700, 0.08, 'square', 0.05, 500);
  next();
}
function play(dt) {
  const e = now(),
    hold = finger != null || T < push;
  for (const o of road) if (o.past) o.t += dt;
  if (!e) return;
  let most = 215;
  if (GAP[e.k]) {
    const left = e.x - GAP[e.k] - X;
    most = Math.min(most, Math.sqrt(420 * Math.max(0, left)));
    if (left < 3) {
      most = v = 0;
      if (!wait) {
        if (e.k == 'sheep') announce('Овечка спить! Тисни на гудок!', 'The sheep is asleep! Press the whistle!');
        if (e.k == 'light') announce('Червоне. Чекаємо!', 'Red. We wait!');
        if (e.k == 'fork') announce('Куди повернути? Торкни такий самий малюнок!', 'Which way? Touch the same picture!');
      }
      wait += dt;
      if (e.k == 'light' && wait > 2.6) {
        next();
        tone(880, 0.2, 'triangle', 0.1);
        announce('Зелене! Їдьмо!', 'Green! Let’s go!');
      }
    }
  } else if (e.k == 'stop') {
    const d = e.x - X;
    if (d < 300) {
      most = 105;
      if (!wait) {
        wait = 1;
        announce('Станція! Відпусти кнопку!', 'A station! Let go of the button!');
      }
    }
    if (board) {
      v = 0;
      if ((board += dt / 1.1) < 1) return;
      board = 0;
      if (e.who) aboard.push(e.who);
      tone(660, 0.2, 'triangle', 0.12);
      next();
      if (!now()) win();
      return;
    }
    if (rolling) {
      X -= 90 * dt;
      if (X > e.x) return;
      rolling = false;
      v = 0;
      board = 0.001;
      return;
    }
    if (d < -margin()) {
      rolling = true;
      v = 0;
      slips++;
      return announce('Ой, проїхали! Вертаємося.', 'Oops, too far! We are going back.');
    }
    if (v < 4 && !hold && Math.abs(d) <= margin()) {
      board = 0.001;
      tune([523, 659], 0.12);
      return;
    }
  } else if (X > e.x + 240) next();
  if (hold && most) idle = 0;
  v = hold ? v + 190 * dt : Math.max(0, v - 260 * dt);
  if (v > most) v = Math.max(most, GAP[e.k] ? 0 : v - 520 * dt);
  X += v * dt;
  if (v && X > puffAt) {
    puffAt = X + 62;
    tone(120, 0.08, 'square', 0.022, 80);
  }
}
const tie = Array.from({ length: 4 }, (_, i) => `M${13 + i * 26} -1 v9`).join(' '),
  // гілка розвилки в одиницях світу: рядок сталий, тож контур малюється з пам'яті
  branch = [-1, 1].map((d) => {
    const pts = Array.from({ length: 33 }, (_, i) => [i * 13, d * bend(i * 13)]);
    return [
      pts
        .filter((_, i) => i % 2)
        .map(([x, y]) => `M${x} ${(y - 1).toFixed(1)} v9`)
        .join(' '),
      'M' + pts.map(([x, y]) => `${x} ${y.toFixed(1)}`).join(' L'),
    ];
  });
const plank = ([ties, rail]) => (P(ties, null, '#8a5f3c', 9), P(rail, null, '#7b86a5', 6)),
  straight = [tie, `M0 0 H${TILE}`];
const seen = (x, w) => sx(x + w) > 0 && sx(x - w) < W,
  put = (x, y, f, s = 1) => at(sx(x), RY + y * S, S * s, f);
const tree = sticker(
    (i) => (
      P('M0 0 V-40', null, '#8a5f3c', 11),
      i % 3 ? E(0, -66, 32, 38, i % 2 ? '#6cb866' : '#58a55c') : P('M0 -128 L36 -28 H-36Z', '#4f9a63')
    ),
    3,
  ),
  lampPost = sticker(
    (green) => (
      P('M0 0 V-90', null, '#5b6180', 9),
      P('M-22 -164 H22 V-86 H-22Z', '#454a63'),
      E(0, -144, 13, 13, green ? '#7a3c40' : '#ff5a4f'),
      E(0, -107, 13, 13, green ? '#6fe07c' : '#35603f')
    ),
    3.4,
  ),
  shelter = sticker(
    () => (
      P('M-52 0 V-96 M52 0 V-96', null, '#8a5f3c', 9),
      P('M-78 -92 L0 -134 L78 -92Z', '#e8473f'),
      E(0, -70, 18, 18, '#fff8ea'),
      P('M0 -80 V-70 L8 -64', null, INK, 4)
    ),
    3.4,
  ),
  cottage = sticker(
    () => (
      P('M-60 0 V-84 H60 V0Z', '#ffe0a3'),
      P('M-76 -80 L0 -146 L76 -80Z', '#e8473f'),
      P('M-16 0 V-46 H16 V0Z', '#8a5f3c'),
      P('M-48 -36 V-62 H-26 V-36Z M26 -36 V-62 H48 V-36Z', '#bfe3f8')
    ),
    3.4,
  ),
  hill = sticker(
    () => (
      P('M-190 30 Q-176 -150 -40 -190 Q40 -214 110 -150 Q180 -90 190 30Z', '#8fa6b5'),
      P('M-120 -128 Q-60 -176 -10 -168 M60 -156 Q110 -120 130 -80', null, '#a9bcc8', 12),
      P('M-60 -20 q30 -30 60 0 M40 -60 q26 -24 50 4', null, '#7b93a3', 9)
    ),
    4,
  ),
  sheepPic = (awake) => at(0, 16, 0.34, () => beast('sheep', awake ? 1 : 0)),
  plate = sticker((k) => (E(0, 0, 40, 40, '#fff8ea'), at(0, 62, 1.25, () => pass(k))), 3.6),
  arrow = sticker(() => P('M-15 -24 L26 0 L-15 24Z', '#fff'), 2.6),
  palm = sticker(() => P('M-22 -22 H22 V22 H-22Z', '#fff'), 2.6);
function world(night) {
  g.fillStyle = night ? '#3a4683' : '#c4e8fb';
  g.fillRect(0, 0, W, H);
  if (night) for (let i = 0; i < 24; i++) E((i * 151.7) % W, (i * 47.3) % (RY * 0.7), 1.8, 1.8, '#fff8ea');
  // далекі пагорби рухаються повільніше
  const far = W * 0.9,
    off = (X * S * 0.18) % far;
  for (let i = 0; i < 3; i++) E(i * far - off, RY + 14 * S, far * 0.62, (i % 2 ? 0.3 : 0.24) * RY, night ? '#4a6a86' : '#b9e2a0');
  g.fillStyle = night ? '#3f5f72' : '#93cb78';
  g.fillRect(0, RY - 8 * S, W, H);
}
function landscape() {
  const from = Math.floor((X - (W * 0.42) / S) / TILE) - 1,
    to = Math.ceil((X + (W * 0.58) / S) / TILE);
  for (let i = from; i <= to; i++)
    if ((((i * 7) % 5) + 5) % 5 < 2 && !road.some((e) => Math.abs(e.x - i * TILE) < 330 && e.k != 'light'))
      put(i * TILE + 40, -14, () => tree(((i % 6) + 6) % 6), 0.9);
  for (const e of road) {
    if (e.k != 'bridge' || !seen(e.x, 240)) continue;
    put(e.x, 0, () => {
      P('M-170 -8 H170 Q150 60 176 130 Q150 240 190 700 H-190 Q-150 240 -176 130 Q-150 60 -170 -8Z', '#6cc4f2');
      P('M-90 90 q20 -14 40 0 M30 150 q20 -14 40 0 M-40 220 q20 -14 40 0', null, '#fff8ea', 6);
      P('M-176 14 H176 M-110 14 V84 M0 14 V84 M110 14 V84', null, '#a86f45', 13);
    });
  }
  for (let i = from; i <= to; i++)
    if (!road.some((e) => e.k == 'fork' && i * TILE >= e.x && i * TILE < e.x + FORK)) put(i * TILE, 0, () => plank(straight));
  for (const e of road) {
    if (e.k == 'fork' && seen(e.x + FORK / 2, FORK)) put(e.x, 0, () => branch.forEach(plank));
    if (e.k == 'light' && seen(e.x, 60)) put(e.x, -6, () => lampPost(e.past));
    if (e.k == 'stop' && seen(e.x, 420)) {
      if (!e.who) put(e.x + 175, -6, cottage);
      else put(e.x - 40, -6, shelter, 1.15);
      const lit = e == now() && braking();
      put(e.x, 0, () => (P('M-210 24 H130 V56 H-210Z', '#e6cda2'), P('M-210 24 H130', null, lit ? '#ffd23f' : '#fff8ea', 9)));
    }
  }
}
const puffs = () => {
  for (let i = 0; i < 4; i++) {
    const t = (T * 0.8 + i / 4) % 1;
    g.globalAlpha = 0.8 * (1 - t);
    E(35 - t * 90, -112 - t * 46, 9 + t * 16, 8 + t * 14, '#fff');
  }
  g.globalAlpha = 1;
};
const riders = (list, glad) =>
  list.forEach((k, i) => at((i - (list.length - 1) / 2) * 36, -59, 0.23, () => beast(k, glad ? 1 : 0)));
// потяг у точці x колії: паровоз і вагон нахиляються разом із нею
function convoy(glad) {
  const onRail = (x, f) => at(sx(x), RY + path(x) * S, S, f, Math.atan2(path(x + 9) - path(x - 9), 18));
  roll = X / 14;
  onRail(X - BACK, () => (P('M50 -20 H80', null, '#5b6180', 7), riders(aboard, glad), tub('#a57be0')));
  onRail(X, () => ((v > 9 || glad) && !calm && puffs(), engine(), driver()));
}
function dashboard() {
  const e = now(),
    stop = braking(),
    down = finger != null;
  button({ ...horn }, e?.k == 'sheep' && blocked(), bell);
  const p = goBtn,
    dy = down ? p.r * 0.05 : 0;
  E(p.x, p.y + p.r * 0.09, p.r, p.r, '#0003');
  E(p.x, p.y + dy, p.r, p.r, '#fff8ea');
  E(p.x, p.y + dy, p.r * 0.86, p.r * 0.86, stop ? '#ef5350' : blocked() ? '#b9c2cf' : '#58b56c');
  at(p.x, p.y + dy, p.r / 56, stop ? palm : arrow);
}
// дорога зверху: що попереду і де зараз потяг
function route() {
  const X1 = road.at(-1).x,
    m = (x) => map.a + (map.b - map.a) * Math.min(1, x / X1),
    k = Math.min(U, (map.b - map.a) / 200);
  P(`M${map.a | 0} ${map.y | 0} H${map.b | 0}`, null, '#fff8ea', 9 * k);
  for (const e of road) {
    if (e.k == 'tunnel' || e.k == 'bridge') continue;
    const c = { stop: e.who ? '#a57be0' : '#e8473f', sheep: '#fff', light: '#ffcb3d', fork: '#4d9fe0' }[e.k];
    E(m(e.x), map.y, 9 * k, 9 * k, INK);
    E(m(e.x), map.y, 6.5 * k, 6.5 * k, e.past ? '#58b56c' : c);
  }
  at(m(X), map.y + 9 * k, 0.24 * k, engine);
}
function scene() {
  if (mode == 'title') {
    S = Math.min(W / 400, TH / 520);
    RY = TH * 0.7;
    X = calm ? 0 : T * 60;
    v = 20;
    road = [];
    aboard = ['hare', 'fox'];
    world(false);
    landscape();
    return at(W * 0.1, 0, 1, () => convoy(true));
  }
  const joy = mode == 'joy',
    e = now();
  world(lvl().night);
  landscape();
  for (const o of road) {
    if (!seen(o.x, 200)) continue;
    // пасажир стрибає з перону у вагон
    if (o.who && o.k == 'stop' && !o.past) {
      const t = o == e ? board : 0,
        x0 = o.x - 20,
        x1 = X - BACK;
      if (t < 0.6)
        put(
          x0 + (x1 - x0) * (t / 0.6),
          66 - 130 * (t / 0.6) - Math.sin((t / 0.6) * Math.PI) * 70,
          () => living(o.x, () => beast(o.who, t || calm ? 1 : 0)),
          0.3,
        );
    }
  }
  if (!joy) convoy(board > 0);
  else {
    const gone = aboard;
    aboard = [];
    convoy(true);
    aboard = gone;
    // приїхали: усі радіють на пероні
    gone.forEach((k, i) => put(X - 95 + i * 82, 66 - (calm ? 0 : Math.abs(Math.sin(T * 6 + i)) * 16), () => beast(k, 1), 0.34));
  }
  for (const o of road) {
    if (!seen(o.x, 260)) continue;
    if (o.k == 'sheep' && o.t < 2.2) {
      const t = Math.min(1, o.t / 0.8);
      put(
        o.x + t * 60,
        2 + t * 78 - Math.sin(t * Math.PI) * 50,
        () => (sheepPic(o.past), o.past || calm || P(`M44 -${96 + (((T * 20) % 14) | 0)} h16 l-16 18 h16`, null, INK, 5)),
      );
    }
    if (o.k == 'tunnel') put(o.x, 0, hill);
  }
  if (joy) return;
  if (e?.k == 'fork') {
    if (e.x - X < 420)
      [e.up ? e.who : e.no, e.up ? e.no : e.who].forEach((k, i) => put(e.x + 112, i ? 112 : -128, () => plate(k)));
    // Чух показує, куди треба
    if (blocked()) put(X - 20, -180, () => (E(-14, 58, 6, 6, '#fff8ea'), E(-6, 46, 9, 9, '#fff8ea'), plate(e.who)), 0.95);
  }
  route();
  dashboard();
  if (mode != 'play' || board || rolling) return;
  const p = blocked()
    ? e.k == 'sheep'
      ? horn
      : e.k == 'fork' && idle > 5
        ? signs()[right()]
        : null
    : idle > (n || v ? 4 : 0.7) && !braking()
      ? goBtn
      : null;
  if (p && (e.k != 'sheep' || idle > 1.5 || !blocked()))
    at(p.x + p.r * 0.25, p.y + p.r * 0.45 + (calm ? 0 : Math.sin(T * 5) * 6), S, hand);
}
const portrait = (i, done) => {
  const L = LEVELS[i],
    first = L.road.find((r) => r[0] == 'stop')[1],
    odd = L.road.find((r) => r[0] != 'stop');
  P('M20 0 H280 Q300 0 300 20 V180 Q300 200 280 200 H20 Q0 200 0 180 V20 Q0 0 20 0Z', L.night ? '#3a4683' : '#c4e8fb');
  P('M0 132 H300 V180 Q300 200 280 200 H20 Q0 200 0 180Z', L.night ? '#3f5f72' : '#93cb78');
  P('M4 146 H296', null, '#7b86a5', 6);
  const k = odd?.[0];
  if (k == 'light') at(262, 142, 0.72, () => lampPost(done));
  if (k == 'tunnel') at(262, 146, 0.5, hill);
  if (k == 'bridge') P('M196 150 H292 V196 H196Z', '#6cc4f2');
  roll = 0;
  at(150, 146, 0.82, () => (engine(), driver()));
  at(150 - BACK * 0.82, 146, 0.82, () => (done && riders([first], true), tub('#a57be0')));
  if (k == 'sheep') at(258, 146, 0.72, () => sheepPic(done));
  if (k == 'fork') at(258, 70, 0.8, () => plate(odd[1]));
  if (!done) at(186, 196, 0.22, () => beast(first));
};
cv.addEventListener('pointerdown', (e) => {
  if (mode != 'play') return;
  if (near([horn], e, 1.2) == 0) return toot();
  const i = blocked() ? near(signs(), e, 1.35) : -1;
  if (i >= 0) return pick(i);
  // їхати можна, тримаючи палець будь-де: маленька рука не завжди влучає в кнопку
  finger = e.pointerId;
});
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => finger === e.pointerId && (finger = null));
addEventListener('blur', () => (finger = null));
keys(() => {
  if (now()?.k == 'sheep' && blocked()) return toot();
  if (now()?.k == 'fork' && blocked()) return pick(right());
  push = T + 0.7;
});
titled('Веди потяг', 'Drive the Train');
cv.setAttribute(
  'aria-label',
  tr(
    'Потяг на рейках. Пробіл везе його вперед, гуде й обирає колію.',
    'A train on its track. Space drives it on, blows the whistle and chooses the way.',
  ),
);
levels('rails');
