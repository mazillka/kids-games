/* Паровоз із ведмедиком Чухом, вагон і дзвінок: для train/ і rails/. Рейки на висоті 0. */
let roll = 0; // на скільки повернулися колеса
const wheels = (...xs) =>
  xs.forEach((x) => at(x, -14, 1, () => (E(0, 0, 14, 14, '#454a63'), P('M-7 0 H7 M0 -7 V7', null, '#c9d3e6', 4)), roll));
const tub = sticker((c) => (P('M-52 -18 V-80 H52 V-18Z', c), P('M-60 -20 H60', null, '#5b6180', 9), wheels(-32, 32)), 3.4);
// звірятко у круглому віконці, центр 0,−50
function pass(k) {
  g.save();
  g.beginPath();
  g.ellipse(0, -50, 27, 25, 0, 0, TAU);
  g.clip();
  at(0, -3, 0.22, () => beast(k));
  g.restore();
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
const whistlePic = () => (
  P('M0 -34 V-14', null, '#8a5f3c', 7),
  E(0, 6, 25, 23, '#ffd23f'),
  P('M-34 26 H34', null, '#ffcb3d', 13),
  E(0, 36, 8, 8, '#8a5f3c')
);
const bell = sticker(whistlePic, 3.6);
