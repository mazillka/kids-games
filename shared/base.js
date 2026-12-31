/* Спільне для всіх ігор, крім «Киці Веселки». Кожна гра сама має функції home(), step(dt), draw() і resize(). */
const cv = $('c'),
  TAU = Math.PI * 2,
  calm = quiet || matchMedia('(prefers-reduced-motion:reduce)').matches;
let g = cv.getContext('2d', { alpha: false }),
  bits = []; // папірці, що розлітаються
/* ---------- малювання: паперова аплікація ---------- */
let W, H, C, DPR; // C: одиниця розміру, від неї рахують усе інше
let TH; // висота, від якої рахують малюнок титулу: герої стоять над кнопкою «Грати», а не під нею
const titleFit = () => {
  const y = $('play').getBoundingClientRect().top; // 0, якщо титул сховано
  TH = y ? Math.min(H, y / 0.79) : H;
};
function burst(x, y, n, colors) {
  if (quiet) return;
  for (let i = 0; i < (calm ? n >> 2 : n); i++) {
    const a = Math.random() * TAU,
      v = C * (1 + Math.random() * 3);
    bits.push({
      x,
      y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - C * 2,
      l: 0.6 + Math.random() * 0.5,
      c: colors[i % colors.length],
    });
  }
}
function confetti(dt) {
  bits = bits.filter((b) => {
    b.l -= dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vy += C * 14 * dt;
    return b.l > 0;
  });
}
function confettiDraw() {
  for (const b of bits) {
    g.globalAlpha = Math.min(1, b.l * 2);
    E(b.x, b.y, C * 0.07, C * 0.07, b.c);
  }
  g.globalAlpha = 1;
}
const INK = '#2f2a4a';
/* Тваринки намальовані як наліпки: біла облямівка, темний контур, а тоді сам малюнок.
   sticker(f, w) малює те саме двічі: спершу облямівку, потім тварину з контуром завтовшки w */
let glue = 0, // 1: облямівка, 2: контур, 3: малює стиль із looks.js
  gw = 6;
const inked = (c) => c.length == 7 || c.length == 4; // рум'янець і сяйво напівпрозорі, їм контур не потрібен
const sticker =
  (f, w = 6) =>
  (...a) => {
    if (glue) return f(...a);
    gw = w;
    if (art) return volume(() => f(...a));
    for (glue = 1; glue < 3; glue++) f(...a);
    glue = 0;
  };
function E(x, y, rx, ry, c, r = 0) {
  if (glue == 3 && inked(c) && Math.min(rx, ry) > 3) return lookOval(x, y, rx, ry, c, r);
  const line = glue && inked(c);
  if (glue == 1 && !line) return;
  g.fillStyle = glue == 1 ? '#fff' : c;
  g.beginPath();
  g.ellipse(x, y, rx + (glue == 1 ? gw * 2 : 0), ry + (glue == 1 ? gw * 2 : 0), r, 0, TAU);
  g.fill();
  if (glue != 2 || !line || Math.min(rx, ry) < gw * 1.9) return;
  g.strokeStyle = INK;
  g.lineWidth = gw;
  g.stroke();
}
function P(d, fill, line, w = 5) {
  const p = shape(d);
  g.lineCap = g.lineJoin = 'round';
  if (glue == 3) return lookPath(d, p, fill, line, w);
  if (glue == 1) {
    g.strokeStyle = '#fff';
    g.lineWidth = (line ? w : 0) + gw * 4;
    if (inked(fill || line)) g.stroke(p);
    return;
  }
  if (glue == 2 && !fill && line != INK && w >= gw * 1.9) {
    g.strokeStyle = INK;
    g.lineWidth = w + gw * 1.6;
    g.stroke(p);
  }
  if (fill) {
    g.fillStyle = fill;
    g.fill(p);
    if (glue == 2 && !line && inked(fill)) ((line = INK), (w = gw * 0.8));
  }
  if (line) {
    g.strokeStyle = line;
    g.lineWidth = w;
    g.stroke(p);
  }
}
function at(x, y, s, f, r = 0, flip = 1) {
  g.save();
  g.translate(x, y);
  g.rotate(r);
  g.scale(s * flip, s);
  g.lineCap = g.lineJoin = 'round';
  f();
  g.restore();
}
/* Герої живі: дихають і часом кліпають. seed: щоб кожен робив це у свій час.
   Лише на самому екрані: на картках і в збережених малюнках герой завмер би із заплющеними очима */
let shut = false;
function living(seed, f) {
  if (calm || glue || g.canvas != cv) return f();
  const t = T + seed;
  shut = t % 4.3 < 0.14;
  g.save();
  g.scale(1, 1 + Math.sin(t * 2.2) * 0.009);
  f();
  g.restore();
  shut = false;
}
const eye = (x, y, r = 5) => {
  if (shut) return P(`M${x - r} ${y} q${r} ${r * 0.8} ${r * 2} 0`, null, INK, r * 0.6);
  if (glue == 3 && art == 'fur') {
    // райдужка, зіниця й відблиск
    E(x, y, r * 1.35, r * 1.4, INK);
    E(x, y, r * 1.12, r * 1.17, '#8a5526');
    E(x, y, r * 0.68, r * 0.74, '#14101c');
    g.fillStyle = '#fff';
    g.beginPath();
    g.arc(x + r * 0.35, y - r * 0.45, r * 0.3, 0, TAU);
    return g.fill();
  }
  E(x, y, r, r * 1.15, INK);
  E(x + r * 0.3, y - r * 0.4, r * 0.35, r * 0.35, '#fff');
};
const rnd = (a) => () => ((a = (a * 16807) % 2147483647) - 1) / 2147483646;

// рука, що підказує
const hand = () => (
  P('M-10 -28 Q-2 -36 5 -28 L8 0 L28 6 Q36 12 32 32 L24 52 L-6 52 L-22 24 Q-24 12 -12 18 L-8 22Z', '#fff8ea', INK, 4),
  E(-3, -22, 3, 4, '#ff9fb2')
);
const tell = (t) => ($('live').textContent = t); // для екранного читача

/* ---------- вікна й кнопки ---------- */
let onOk = null,
  onAlt = null;
// «послухати завдання»: малюк ще не читає, тож може торкнутися динаміка на картці
let cardText = '';
const hear = document.createElement('button');
hear.id = 'hear';
hear.innerHTML =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9z"/><path d="M16 9q2 3 0 6M19 6q4 6 0 12"/></svg>';
hear.setAttribute('aria-label', tr('Послухати завдання', 'Listen to the task'));
hear.onclick = () => say(cardText, true);
$('card').append(hear);
function card(title, text, ok, f, alt, fa, pic) {
  $('ct').textContent = title;
  $('cp').textContent = text;
  $('ok').textContent = ok;
  $('ok').className = f == home ? 'go' : 'go run';
  // вихід на початок завжди той самий будиночок у кутку: велика кнопка лишається одна
  const out = alt == tr('На початок', 'Home');
  $('alt').className = out ? 'out' : '';
  $('alt').setAttribute('aria-label', alt);
  if (out) $('alt').innerHTML = $('home').innerHTML;
  else $('alt').textContent = alt;
  onOk = f;
  onAlt = fa;
  const old = g;
  g = $('pic').getContext('2d');
  g.clearRect(0, 0, 300, 200);
  pic();
  g = old;
  if (!$('card').open) $('card').showModal();
  $('ok').focus();
  tone(520, 0.12, 'sine', 0.05, 700); // поява картки чутна завжди
  cardText = `${title}. ${text}`;
  say(cardText);
}
// гра, до якої кличемо після останнього рівня: спершу та, якої дитина ще не пробувала
const offer = () => {
  const here = location.pathname.split('/').at(-2),
    left = Object.keys(STAGES).filter((k) => k != here && passed(k) < STAGES[k]);
  return left.find((k) => !passed(k) && suits(k)) || left.find(suits) || left[0];
};
// картка «дякую»: далі наступний рівень, а після останнього інша гра з її значком
/* Складність: 0 рівні-історії гри, 1 і 2 по вісім нових, їх щоразу складає сама гра.
   Нові рівні стоять у списку після історій, тож номери у збережених іграх не зсуваються */
const GRADES = [
    ['Легко', 'Easy'],
    ['Середньо', 'Medium'],
    ['Складно', 'Hard'],
  ],
  EIGHT = 8;
// історії найскладніших рівнів спільні для всіх ігор: [назва, про що, кінець]
const CONTEST = [
    [
      ['Лісові змагання', 'The Forest Contest'],
      ['Сова кличе на змагання найуважніших.', 'The owl invites the most careful players to a contest.'],
      ['Сова плескає крилами!', 'The owl claps her wings!'],
    ],
    [
      ['Загадка сови', 'The Owl’s Riddle'],
      ['Сова придумала щось дуже хитре.', 'The owl has thought of something very tricky.'],
      ['Сова дуже здивувалася!', 'The owl is very surprised!'],
    ],
    [
      ['Таємна записка', 'The Secret Note'],
      ['Вітер приніс записку з таємним завданням.', 'The wind has brought a note with a secret task.'],
      ['Таємницю розгадано!', 'The secret is out!'],
    ],
    [
      ['Велика вистава', 'The Big Show'],
      ['Усі друзі прийшли подивитися на твою гру.', 'All the friends have come to watch you play.'],
      ['Які гучні оплески!', 'What loud applause!'],
    ],
    [
      ['Срібна медаль', 'The Silver Medal'],
      ['Сьогодні змагання за срібну медаль.', 'Today’s contest is for the silver medal.'],
      ['Срібна медаль твоя!', 'The silver medal is yours!'],
    ],
    [
      ['День сюрпризів', 'Surprise Day'],
      ['Сьогодні все не так, як завжди.', 'Nothing is quite as usual today.'],
      ['Оце так сюрприз!', 'What a surprise!'],
    ],
    [
      ['Золота медаль', 'The Gold Medal'],
      ['Сьогодні змагання за золоту медаль.', 'Today’s contest is for the gold medal.'],
      ['Золота медаль твоя!', 'The gold medal is yours!'],
    ],
    [
      ['Головне завдання', 'The Greatest Task'],
      ['Сова зберегла для тебе найважче завдання.', 'The owl has saved the hardest task for you.'],
      ['Тепер ти майстер лісу!', 'Now you are the forest master!'],
    ],
  ],
  WELL = [
    ['Чудово! Усе вийшло!', 'Great! It all worked out!'],
    ['Друзі дуже вдячні!', 'The friends are very grateful!'],
    ['Як гарно вийшло!', 'How lovely it turned out!'],
    ['Ось це допомога!', 'That was a big help!'],
  ];
let tales0 = 0, // скільки в грі перших рівнів-історій
  tier = 0, // яку складність вибрали на титулі
  graded = [], // рівні гри, де є складності
  climb = (_t) => {}; // почати рівні складності t
// у списку спершу історія, далі 16 нових рівнів, а за ними історії, додані згодом (list.more): так номери у збереженнях не зсуваються
const gradeOf = (i) => (tales0 && i >= tales0 && i < tales0 + EIGHT * 2 ? 1 + (((i - tales0) / EIGHT) | 0) : 0),
  // номер нового рівня у своїй складності: 0–7
  stepIn = (i) => (i - tales0) % EIGHT,
  levelsOf = (t) => graded.map((_, i) => i).filter((i) => gradeOf(i) == t),
  both = (a, b) => a.map((t, i) => `${t} ${b[i]}`.trim());
// old: збережене; task: прохання, спільне для нових рівнів; list.plots: вісім історій гри [назва, name, про що, about]
function addGrades(list, old, task) {
  graded = list;
  tales0 = list.length;
  tier = [1, 2].includes(old?.tab) ? old.tab : 0;
  list.plots.forEach(([a, b, c, d], i) => list.push({ name: [a, b], plot: [c, d], ask: both([c, d], task), end: WELL[i % 4] }));
  CONTEST.forEach(([name, plot, end]) => list.push({ name, plot, ask: both(plot, task), end }));
  list.push(...(list.more ?? []));
}
// три кнопки з зірками під «Грати»; save.tab пам'ятає вибір, store() його записує, again() малює титул заново
function gradeRow(save, store, again, full = (_t) => false) {
  let row = $('grade');
  if (!row) {
    row = document.createElement('div');
    row.id = 'grade';
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', tr('Складність', 'Difficulty'));
    $('first').after(row);
  }
  row.replaceChildren(
    ...GRADES.map((name, t) => {
      const b = document.createElement('button');
      b.innerHTML = '<i></i>'.repeat(t + 1);
      b.setAttribute('aria-label', tr(...name));
      b.setAttribute('aria-pressed', String(t == tier));
      b.classList.toggle('full', full(t));
      b.onclick = () => {
        tier = save.tab = t;
        store();
        again();
        $('grade').children[t].focus({ preventScroll: true });
        say(tr(...name) + '.');
      };
      return b;
    }),
  );
}
// титул гри, де в кожної складності свої рівні
function gradePicker(list, save, begin, store, again, extra) {
  const ids = levelsOf(tier),
    part = ids.map((i) => list[i]);
  if (!tier) Object.assign(part, { draw: list.draw, face: list.face, shelf: list.shelf });
  climb = (t) => {
    tier = save.tab = t;
    store();
    begin(levelsOf(t).find((i) => !save.done.includes(i)) ?? levelsOf(t)[0]);
  };
  picker(
    part,
    ids.flatMap((i, k) => (save.done.includes(i) ? [k] : [])),
    (k) => begin(ids[k]),
    (L, k) => extra?.(L, ids[k]) ?? '',
  );
  gradeRow(save, store, again, (t) => levelsOf(t).every((i) => save.done.includes(i)));
}
function ending(title, text, count, out, pic) {
  const t = gradeOf(lv),
    tab = tales0 ? levelsOf(t) : [...Array(count).keys()],
    next = tab[tab.indexOf(lv) + 1],
    last = next == null,
    // історію закінчено без зайвих помилок: кличемо до складніших рівнів, бо малі зірки на титулі легко не помітити
    up = last && tales0 && t < 2 && save.skill != -1 && levelsOf(t + 1).some((i) => !save.done.includes(i)),
    other = last && offer(),
    go = other ? () => location.assign(`../${other}/`) : leave,
    name = other ? tr(...TITLES[other]) : out;
  if (up) {
    card(
      title,
      text +
        [
          tr(' А тепер рівні з двома зірками!', ' Now the levels with two stars!'),
          tr(' А тепер рівні з трьома зірками!', ' Now the levels with three stars!'),
        ][t],
      '★'.repeat(t + 2),
      () => climb(t + 1),
      name,
      go,
      pic,
    );
    $('ok').setAttribute('aria-label', tr(...GRADES[t + 1]));
    return;
  }
  card(
    title,
    text + (other ? tr(' А тепер спробуй іншу гру! ', ' Now try another game! ') + name + '.' : ''),
    last ? name : tr('Далі', 'Next'),
    last ? go : () => begin(next),
    !last ? tr('На початок', 'Home') : other ? out : tr('Ще раз', 'Play again'),
    last && !other ? () => begin(lv) : leave,
    pic,
  );
  if (!other) return;
  const i = new Image();
  i.alt = '';
  i.onerror = () => i.remove();
  i.src = `../${other}/icon.svg`;
  $('ok').prepend(i);
}
const shutCard = (f) => {
  hush();
  $('card').close();
  f();
};
$('ok').onclick = () => shutCard(onOk);
$('alt').onclick = () => shutCard(onAlt);
$('card').oncancel = (e) => {
  e.preventDefault();
  shutCard(onAlt);
};
// кнопка «Назад» на телефоні повертає до саду, а не виходить із гри
const leave = () => (history.state == 'dig' ? history.back() : home());
addEventListener('popstate', () => {
  if ($('card').open) $('card').close();
  home();
});
$('home').onclick = leave;
const wave = () => {
  $('wave').style.display = mute ? 'none' : '';
  $('snd').setAttribute('aria-pressed', !mute);
};
$('snd').onclick = () => {
  mute = !mute;
  hush();
  keep('veselka-mute', +mute);
  wave();
};

wave();

/* ---------- перший екран ---------- */
const numbers = (a, n) => (Array.isArray(a) ? [...new Set(a)].filter((i) => Number.isInteger(i) && i >= 0 && i < n) : []);
// новачок бачить лише «Грати»; далі з'являються кружечки з рівнями
function picker(levels, done, begin, extra = (_level, _i) => '') {
  const n = levels.findIndex((_, i) => !done.includes(i)),
    any = done.length > 0;
  $('play').textContent = n < 0 ? tr('Грати ще', 'Play again') : any ? tr('Далі', 'Next') : tr('Грати', 'Play');
  $('play').onclick = () => begin(n < 0 ? 0 : n);
  // гра з levels.draw(i) показує теми картинками, і всі вони відкриті одразу
  // levels.face(i): замість номерів малюнки, але відкриваються по черзі
  const face = levels.draw || levels.face;
  // levels.shelf: історії стоять на полиці великими обкладинками з назвою, малюнок у полі 360×300. Обкладинка сама є кнопкою
  $('title').classList.toggle('shelf', !!levels.shelf);
  $('pick').hidden = !any && !levels.draw;
  $('pick').className = levels.shelf
    ? ''
    : levels.draw
      ? levels.length > 16
        ? 'pics many'
        : 'pics'
      : levels.length > 16
        ? `strip${face ? ' faces' : ''}`
        : '';
  $('pick').replaceChildren(
    ...levels.map((L, i) => {
      const b = document.createElement('button');
      b.textContent = i + 1;
      b.disabled = !levels.draw && i > 0 && !done.includes(i - 1) && !done.includes(i);
      b.className = done.includes(i) ? 'done' : i == n ? 'next' : '';
      b.setAttribute(
        'aria-label',
        `${i + 1}. ${tr(...L.name)}${done.includes(i) ? tr(', пройдено', ', done') : ''}${extra(L, i)}`,
      );
      b.onclick = () => begin(i);
      if (face) {
        const c = document.createElement('canvas'),
          old = g;
        c.width = levels.shelf ? 540 : 160;
        c.height = levels.shelf ? 450 : 160;
        g = c.getContext('2d');
        if (levels.shelf) at(0, 0, 1.5, () => face(i));
        else at(80, 80, 1.4, () => face(i));
        g = old;
        b.replaceChildren(c);
        if (levels.shelf) b.append(tr(...L.name));
      }
      return b;
    }),
  );
  // не scrollIntoView: на збільшеній сторінці планшета Safari прокручує повз
  if (levels.length > 16 && !levels.draw) {
    const strip = $('pick'),
      b = strip.children[Math.max(n, 0)];
    strip.scrollLeft = b.offsetLeft - strip.children[0].offsetLeft - (strip.clientWidth - b.offsetWidth) / 2;
  }
}
function titled(uk, en) {
  document.querySelector('h1').textContent = tr(uk, en);
  document.title = `${tr(uk, en)} · ${tr('Ігри для малят', 'Kids Games')}`;
  for (const [i, uk, en] of [
    ['home', 'На початок', 'Home'],
    ['snd', 'Звук', 'Sound'],
    ['hub', 'Усі ігри', 'All games'],
  ])
    $(i)?.setAttribute('aria-label', tr(uk, en));
}
document.addEventListener('visibilitychange', () => document.hidden && hush());
function run() {
  let last = 0;
  const loop = (n) => {
    const dt = Math.min(0.05, (n - last) / 1000 || 0);
    last = n;
    if (!document.hidden) {
      step(dt);
      draw();
    }
    requestAnimationFrame(loop);
  };
  addEventListener('resize', resize);
  home();
  requestAnimationFrame(loop);
}
// дотик до титулу: сиплються папірці й лунає дзвіночок
cv.addEventListener('pointerdown', (e) => {
  if ($('title').hidden) return;
  burst(e.clientX, e.clientY, 14, ['#ff6f91', '#ffc62b', '#58b56c', '#6fb6ff']);
  tone([523, 659, 784, 1047][(Math.random() * 4) | 0], 0.2);
});
