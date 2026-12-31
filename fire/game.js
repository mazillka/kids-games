/* Пожежна команда: тримай палець там, де має литися вода. Вогники-пустуни не страшні: намокнуть, хихотять і тануть. */
const REST = ['Пожежники сплять', 'The fire crew is asleep'];
// fires: [x, y, розмір] від низу сцени; pal: [x, y], де чекає друг
const LEVELS = [
  {
    scene: 'camp',
    who: 'hare',
    pal: [92, 0],
    fires: [
      [-30, -22, 1.2],
      [22, -20, 1],
    ],
    name: ['Багаття в лісі', 'The campfire'],
    ask: [
      'Зайчиха пішла спати, а багаття загасити забула. Торкнися вогника й тримай палець!',
      'The hare went to bed and forgot the campfire. Touch a flame and hold your finger there!',
    ],
    end: ['Пшшш! Тепер можна спати спокійно.', 'Pshhh! Now everyone can sleep well.'],
  },
  {
    scene: 'tree',
    who: 'mouse',
    pal: [96, 0],
    fires: [
      [-56, -170, 0.9],
      [44, -200, 1],
      [0, -262, 0.9],
    ],
    name: ['Гаряча яблуня', 'The hot apple tree'],
    ask: [
      'Вогники залізли на мишчину яблуню. Полий їх водою!',
      'Little flames climbed the mouse’s apple tree. Pour water on them!',
    ],
    end: ['Яблука цілі! Одне печене, для слоника.', 'The apples are safe! One is baked, for the elephant.'],
  },
  {
    scene: 'cake',
    who: 'pig',
    pal: [104, 0],
    fires: [
      [-52, -166, 0.7],
      [-17, -172, 0.7],
      [18, -172, 0.7],
      [53, -166, 0.7],
    ],
    name: ['Це не пожежа!', 'That is not a fire!'],
    ask: [
      'Поросятко просить допомоги. Ой, та це ж свічки на торті! Загаси всі чотири.',
      'The piglet needs help. Oh, it is only the candles on a cake! Put out all four.',
    ],
    end: ['З днем народження! Торт трохи мокрий, зате величезний.', 'Happy birthday! The cake is a little wet, but it is huge.'],
  },
  {
    scene: 'house',
    who: 'fox',
    pal: [0, -30],
    fires: [
      [-62, -84, 1],
      [62, -84, 1],
      [-40, -196, 0.9],
      [44, -190, 0.9],
    ],
    name: ['Лисенятків дім', 'The fox’s house'],
    ask: [
      'Лисеня пекло млинці, і вогники вистрибнули з печі. Рятуй дім!',
      'The fox was baking pancakes and the flames jumped out of the stove. Save the house!',
    ],
    end: ['Дім урятовано! Лисеня пригощає всіх млинцями.', 'The house is safe! The fox has pancakes for everyone.'],
  },
  {
    scene: 'barn',
    who: 'sheep',
    pal: [0, 0],
    fires: [
      [-96, -26, 1],
      [-70, -120, 0.9],
      [0, -205, 1],
      [72, -120, 0.9],
      [98, -26, 1],
    ],
    name: ['Сіно овечки', 'The sheep’s hay'],
    ask: [
      'Вогники граються біля сіна овечки. Їм там не місце!',
      'The flames are playing near the sheep’s hay. That is no place for them!',
    ],
    end: ['Сіно сухе, овечка сита. Дякуємо, команда!', 'The hay is safe and the sheep is happy. Thank you, crew!'],
  },
  {
    scene: 'tower',
    who: 'raccoon',
    pal: [0, -262],
    fires: [
      [-40, -40, 1],
      [40, -86, 1],
      [-40, -132, 1],
      [40, -178, 1],
      [-40, -224, 1],
    ],
    name: ['Висока вежа', 'The tall tower'],
    ask: [
      'Єнот на самому вершечку вежі! Гаси вогники, щоб він міг спуститися.',
      'The raccoon is at the very top of the tower! Put out the flames so he can come down.',
    ],
    end: ['Єнот з’їхав по поручнях. Ще раз!', 'The raccoon slid down the rail. Again!'],
  },
  {
    scene: 'ship',
    who: 'bear',
    pal: [2, -62],
    fires: [
      [-104, -70, 0.9],
      [-48, -150, 0.9],
      [52, -196, 0.9],
      [56, -112, 0.9],
      [108, -76, 0.9],
    ],
    name: ['Корабель у порту', 'The ship in the port'],
    ask: [
      'Навколо море води, а корабель гарячий! Допоможи капітанові-ведмедику.',
      'There is a whole sea around, but the ship is hot! Help the bear captain.',
    ],
    end: ['Корабель гуде: ту-у-у! Це він каже «дякую».', 'The ship goes toot! That is its way of saying thank you.'],
  },
  {
    scene: 'castle',
    who: 'lion',
    pal: [0, 0],
    fires: [
      [-104, -196, 0.9],
      [-104, -90, 0.9],
      [-46, -150, 0.9],
      [0, -236, 1],
      [46, -150, 0.9],
      [104, -90, 0.9],
      [104, -196, 0.9],
    ],
    name: ['Дракончик чхнув', 'The little dragon sneezed'],
    ask: [
      'У замку дракончик чхнув вогнем. Аж сім вогників! Гаси всі.',
      'The little dragon in the castle sneezed fire. Seven flames! Put them all out.',
    ],
    end: [
      'Дракончик каже: «Вибачте!» А лев подарував йому хустинку.',
      'The little dragon says sorry. The lion gave him a handkerchief.',
    ],
  },
];
const visit = shuffleBag([...LEVELS]),
  guest = shuffleBag(['hare', 'mouse', 'pig', 'fox', 'sheep', 'raccoon', 'bear', 'lion']);
// історії нових рівнів: назва, name, про що, about
LEVELS.plots = [
  ['Ранкова тривога', 'The Morning Alarm', 'Дзвінок розбудив пожежну команду.', 'A call has woken up the fire crew.'],
  ['Дим за пагорбом', 'Smoke behind the Hill', 'За пагорбом видно дим.', 'There is smoke behind the hill.'],
  ['Пустотливі вогники', 'The Playful Flames', 'Вогники знову втекли гратися.', 'The flames have run off to play again.'],
  ['Допомога сусідам', 'Helping the Neighbours', 'Сусіди махають: сюди, сюди!', 'The neighbours are waving: over here!'],
  ['Гаряче літо', 'A Hot Summer', 'Літо гаряче, тож роботи багато.', 'The summer is hot, so there is a lot of work.'],
  ['Нова сирена', 'The New Siren', 'Сьогодні випробуємо нову сирену.', 'Today we are trying out the new siren.'],
  ['Дуже смілива команда', 'A Very Brave Crew', 'Смілива команда вже одягає шоломи.', 'The brave crew is putting on helmets.'],
  ['Останній вогник', 'The Last Little Flame', 'Не пропусти жодного вогника.', 'Do not miss a single flame.'],
];
LEVELS.endless = (n) => {
  const L = visit();
  return ongoing(
    ['Пожежники без кінця', 'Endless Fire Crew'],
    ['Телефон дзвонить і дзвонить.', 'The phone keeps ringing and ringing.'],
    ['Хтось кличе на допомогу. Поїхали!', 'Someone needs help. Let’s go!'],
    { scene: L.scene, pal: L.pal, who: guest(), fires: shuffled(L.fires).slice(0, amount(3 + (n >> 1))) },
  );
};
let fires = [], // {x, y, r, hp: 1 горить, 0 згас}
  aim = null, // куди ллється вода: {x, y, id, t: скільки ще литися без пальця}
  splash = 0,
  arrive = 0, // машина в'їжджає: 0 за краєм, 1 на місці
  S = 1,
  BX = 0,
  BY = 0,
  TX = 0,
  TY = 0,
  Z0 = 1;
function start(i) {
  fires = LEVELS[i].fires.map(([x, y, r]) => ({ x, y, r, hp: 1 }));
  aim = null;
  arrive = calm ? 1 : 0;
}
function place() {
  const wide = W > H;
  S = wide ? Math.min(W / 720, H / 350) : Math.min(W / 330, H / 560);
  BX = wide ? W * 0.66 : W / 2;
  BY = wide ? H * 0.94 : H * 0.7;
  Z0 = wide ? S : Math.min(W / 330, (H - BY) / 150);
  TX = wide ? W * 0.21 : W * 0.44;
  TY = H - 12 * Z0;
}
const spot = (f) => ({ x: BX + f.x * S, y: BY + (f.y - 14 * f.r) * S, r: 42 * f.r * S }),
  nozzle = () => ({ x: TX + 34 * Z0, y: TY - 134 * Z0 }),
  burning = () => fires.filter((f) => f.hp > 0),
  look = () => ({ fires: fires.map((f) => ({ ...spot(f), hp: f.hp })), left: burning().length, aim });
function play(dt) {
  arrive = Math.min(1, arrive + dt * 1.4);
  if (!aim) return;
  idle = 0;
  if ((splash -= dt) < 0) {
    splash = 0.16;
    tone(700 + Math.random() * 500, 0.12, 'sine', 0.025, 300);
  }
  for (const f of burning()) {
    const p = spot(f);
    if (Math.hypot(p.x - aim.x, p.y - aim.y) > p.r + 26 * U) continue;
    f.hp -= dt * 1.5;
    if (f.hp > 0) continue;
    f.hp = 0;
    const n = burning().length;
    tone(440 * 2 ** ((fires.length - n) / 7), 0.3, 'triangle', 0.14);
    burst(p.x, p.y, 12, ['#8fd3f7', '#fff', '#bfe9fb']);
    tell(tr(`Лишилося: ${n}`, `Left: ${n}`));
    if (!n) return ((aim = null), win());
  }
  if (aim.t && (aim.t -= dt) <= 0) aim = null;
}
const wall = (w, h, c) => P(`M${-w} 0 V${-h} H${w} V0Z`, c),
  pane = (x, y, w = 17, h = 20) =>
    P(
      `M${x - w} ${y + h} V${y - h} H${x + w} V${y + h}Z M${x} ${y - h} V${y + h} M${x - w} ${y} H${x + w}`,
      '#bfe3f8',
      '#fff8ea',
      5,
    ),
  door = (x, w, h, c) => P(`M${x - w} 0 V${-h + w} Q${x - w} ${-h} ${x} ${-h} Q${x + w} ${-h} ${x + w} ${-h + w} V0Z`, c),
  flag = (x, y, c) => (
    P(`M${x} ${y} V${y - 40}`, null, '#7a4a2b', 5),
    P(`M${x} ${y - 40} L${x + 30} ${y - 30} L${x} ${y - 20}Z`, c)
  );
// стоять на точці 0,0, ширина до 280, висота до 300
const SCENE = {
  camp: () => (
    P('M-150 0 L-100 -110 L-50 0Z', '#5fae8b'),
    P('M-116 0 L-100 -60 L-84 0Z', '#3d7d63'),
    P('M-40 -4 L34 -18 M-34 -18 L40 -4', null, '#8a5f3c', 15)
  ),
  tree: () => {
    P('M-18 0 Q-8 -70 -22 -140 H22 Q8 -70 18 0Z', '#8a5f3c');
    for (const [x, y, r] of [
      [-58, -172, 56],
      [58, -178, 56],
      [0, -230, 66],
      [0, -160, 56],
    ])
      E(x, y, r, r * 0.9, '#6fba5c');
    for (const [x, y] of [
      [-90, -160],
      [-20, -140],
      [84, -150],
      [24, -250],
      [-36, -224],
    ])
      E(x, y, 10, 10, '#ef4b45');
  },
  cake: () => {
    P('M-120 -4 H120', null, '#c9d3e6', 14);
    P('M-104 -10 V-74 H104 V-10Z', '#ffc7d6');
    P('M-76 -74 V-126 H76 V-74Z', '#fff0d6');
    P('M-104 -74 Q-88 -46 -70 -70 Q-52 -40 -34 -70 Q-16 -44 0 -70 Q18 -42 36 -70 Q54 -44 72 -70 Q90 -48 104 -74Z', '#ff8fae');
    for (const x of [-52, -17, 18, 53]) P(`M${x} -126 V-150`, null, '#6fb6ff', 12);
    for (const x of [-80, -40, 0, 40, 80]) E(x, -30, 8, 8, '#ef4b45');
  },
  house: () => (
    wall(92, 130, '#ffe0a8'),
    P('M-114 -124 L0 -226 L114 -124Z', '#d9634a'),
    P('M54 -190 V-222 H80 V-162Z', '#b5523d'),
    door(0, 28, 84, '#8a5f3c'),
    pane(-62, -74),
    pane(62, -74),
    E(0, -160, 18, 18, '#bfe3f8')
  ),
  barn: () => (
    P('M-86 0 V-110 L-58 -168 L0 -196 L58 -168 L86 -110 V0Z', '#d4574a'),
    P('M-94 -108 L-62 -174 L0 -204 L62 -174 L94 -108', null, '#fff8ea', 9),
    door(0, 46, 100, '#7d3630'),
    [-112, 112].forEach(
      (x) => (
        P(`M${x - 34} 0 Q${x - 38} -52 ${x} -54 Q${x + 38} -52 ${x + 34} 0Z`, '#f2cf6a'),
        P(`M${x - 28} -18 H${x + 28} M${x - 26} -34 H${x + 26}`, null, '#d9ae45', 4)
      ),
    )
  ),
  tower: () => {
    P('M-58 0 L-44 -250 H44 L58 0Z', '#e6e9f2');
    for (const y of [-34, -96, -158, -220]) P(`M${-54 - y * -0.05} ${y} H${54 + y * 0.05}`, null, '#e0705c', 14);
    P('M-62 -250 H62', null, '#7b86a5', 14);
    door(0, 20, 50, '#7b86a5');
  },
  ship: () => (
    P('M-150 6 Q-75 -14 0 6 T150 6 V26 H-150Z', '#5fb4ea'),
    P('M-132 -60 H132 Q122 0 92 6 H-92 Q-122 0 -132 -60Z', '#4a6fa8'),
    P('M-126 -40 H126', null, '#fff8ea', 8),
    P('M-70 -60 V-112 H78 V-60Z', '#fff8ea'),
    P('M34 -112 V-168 H72 V-112Z', '#e0705c'),
    P('M34 -146 H72', null, '#fff8ea', 9),
    [-46, 50].forEach((x) => E(x, -86, 12, 12, '#bfe3f8')),
    P('M-48 -112 V-142', null, '#7b86a5', 7)
  ),
  castle: () => {
    P('M-86 0 V-128 H-70 V-112 H-40 V-128 H-16 V-112 H16 V-128 H40 V-112 H70 V-128 H86 V0Z', '#c9cfdf');
    for (const s of [-1, 1]) {
      P(`M${s * 104 - 32} 0 V-160 H${s * 104 + 32} V0Z`, '#b3bbd1');
      P(`M${s * 104 - 40} -158 L${s * 104} -224 L${s * 104 + 40} -158Z`, '#8f7bd0');
      pane(s * 104, -112, 11, 15);
    }
    P('M-30 -126 V-196 H30 V-126Z', '#b3bbd1');
    P('M-38 -194 L0 -262 L38 -194Z', '#8f7bd0');
    door(0, 34, 84, '#7a5a3f');
    flag(0, -258, '#ffd23f');
  },
};
const flame = sticker(() => {
  P('M2 -54 Q8 -34 24 -22 Q42 0 28 22 Q14 36 0 36 Q-18 36 -30 20 Q-40 -2 -24 -20 Q-8 -30 2 -54Z', '#ff7a2f');
  P('M2 -20 Q18 -4 16 14 Q10 28 0 28 Q-14 28 -17 12 Q-16 -2 2 -20Z', '#ffd23f');
  eye(-9, 4, 4);
  eye(9, 4, 4);
  P('M-7 14 Q0 21 7 14', null, INK, 3.5);
}, 3.4);
const steam = () => (E(-12, 4, 14, 11, '#ffffffbb'), E(10, 6, 16, 12, '#ffffffbb'), E(0, -8, 14, 12, '#ffffffbb'));
// слоник Плюсь за кермом; колеса на 0,0
const truck = sticker(() => {
  P('M-138 -22 V-86 H34 V-122 H88 Q106 -120 116 -84 L134 -66 V-22Z', '#e8473f');
  P('M-130 -46 H126', null, '#fff8ea', 9);
  P('M44 -78 V-112 H84 Q96 -110 104 -78Z', '#bfe3f8');
  for (const x of [-104, -64, -24]) P(`M${x - 14} -80 H${x + 14} V-58 H${x - 14}Z`, '#ffd23f');
  P('M-132 -100 H14 M-132 -114 H14', null, '#c9d3e6', 6);
  for (const x of [-116, -88, -60, -32, -4]) P(`M${x} -114 V-100`, null, '#c9d3e6', 5);
  P('M22 -88 L34 -134', null, '#7b86a5', 13);
  E(66, -130, 13, 9, !calm && T % 0.8 < 0.4 ? '#9fe0ff' : '#3f8fe0');
  for (const x of [-88, 84]) (E(x, -20, 27, 27, '#454a63'), E(x, -20, 12, 12, '#e6e9f2'));
}, 4);
function rider() {
  g.save();
  g.beginPath();
  g.rect(42, -114, 62, 36);
  g.clip();
  at(72, -46, 0.2, () => beast('elephant', mode == 'joy' ? 1 : 0));
  g.restore();
}
function jet(a) {
  const n = nozzle(),
    mx = (n.x + a.x) / 2,
    my = Math.min(n.y, a.y) - 40 * S,
    d = `M${n.x | 0} ${n.y | 0} Q${mx | 0} ${my | 0} ${a.x | 0} ${a.y | 0}`;
  P(d, null, '#6cc4f2', 15 * S);
  P(d, null, '#d9f3ff', 6 * S);
  for (let i = 0; i < 7; i++) {
    const t = calm ? i / 7 : (T * 2 + i / 7) % 1;
    E(
      a.x + Math.cos(i * 2.4) * 34 * S * t,
      a.y + Math.sin(i * 2.4) * 26 * S * t,
      6 * S * (1 - t) + 2,
      6 * S * (1 - t) + 2,
      '#bfe9fb',
    );
  }
}
function scene() {
  const title = mode == 'title',
    L = title ? LEVELS[3] : LEVELS[lv];
  g.fillStyle = '#c4e8fb';
  g.fillRect(0, 0, W, H);
  const land = title ? TH * 0.6 : BY;
  E(W * 0.2, land + 40 * S, W * 0.8, 84 * S, '#b2dc95');
  E(W * 0.9, land + 40 * S, W * 0.7, 66 * S, '#a3d284');
  g.fillStyle = '#a3d284';
  g.fillRect(0, land + 30 * S, W, H);
  if (title) {
    const s = Math.min(W / 330, TH / 560);
    at(W / 2, TH * 0.6, s * 0.86, SCENE.house);
    at(W / 2 - 60 * s, TH * 0.6 - 100 * s, s * 0.8, flame);
    return at(W / 2, TH * 0.8, s, () => (truck(), rider()));
  }
  const road = W > H ? H : TY + 4;
  P(`M-20 ${road} H${W + 20}`, null, '#8b91a8', 44 * Z0);
  const joy = mode == 'joy',
    [x, y] = L.pal;
  at(BX, BY, S, () => {
    SCENE[L.scene]();
    at(x, y - (joy && !calm ? Math.abs(Math.sin(T * 6)) * 14 : 0), 0.27, () => living(2, () => beast(L.who, joy ? 1 : 0)));
  });
  for (const f of fires) {
    const p = spot(f);
    if (f.hp > 0) at(p.x, p.y, f.r * S * (0.45 + 0.4 * f.hp), flame, calm ? 0 : Math.sin(T * 7 + f.x) * 0.08);
    else at(p.x, p.y - (calm ? 0 : Math.sin(T * 2 + f.x) * 4 * S), S * 0.7, steam);
  }
  const shift = joy ? 0 : (1 - arrive) ** 2 * -W;
  at(TX + shift, TY, Z0, () => (truck(), rider()));
  if (aim && mode == 'play') jet(aim);
  const next = burning()[0];
  if (mode == 'play' && !aim && next && (idle > 5 || (idle > 1.2 && fires.every((f) => f.hp == 1)))) {
    const p = spot(next);
    at(p.x + 8 * S, p.y + 26 * S + (calm ? 0 : Math.sin(T * 5) * 5), S, hand);
  }
}
const portrait = (i, done) => {
  P('M20 0 H280 Q300 0 300 20 V180 Q300 200 280 200 H20 Q0 200 0 180 V20 Q0 0 20 0Z', '#c4e8fb');
  P('M0 168 H300 V180 Q300 200 280 200 H20 Q0 200 0 180Z', '#a3d284');
  at(196, 176, 0.56, SCENE[LEVELS[i].scene]);
  if (!done) at(196, 60, 0.62, flame);
  at(74, 184, 0.5, () => (truck(), rider()));
  if (done) at(244, 188, 0.24, () => beast(LEVELS[i].who, 0.01));
};
const put = (e) => (aim = { x: e.clientX, y: e.clientY, id: e.pointerId, t: 0 });
cv.addEventListener('pointerdown', (e) => mode == 'play' && !(aim?.id >= 0) && put(e));
addEventListener('pointermove', (e) => aim?.id === e.pointerId && put(e));
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, (e) => aim?.id === e.pointerId && (aim = null));
keys(() => {
  const f = burning()[0];
  if (f) aim = { ...spot(f), id: -1, t: 0.8 };
});
titled('Пожежна команда', 'The Fire Crew');
cv.setAttribute(
  'aria-label',
  tr('Пожежна машина й вогники. Пробіл поливає наступний вогник.', 'A fire engine and flames. Space sprays the next flame.'),
);
levels('fire');
