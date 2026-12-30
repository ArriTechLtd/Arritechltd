type Gem = ReturnType<typeof import('./gem').makeGem>;

const one = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const all = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before `a`, 1 after `b`, smooth in between. */
const between = (p: number, a: number, b: number) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

const still = document.documentElement.classList.contains('still');
const ids = ['hero', 'brands', 'about', 'work', 'more', 'partner'] as const;
type Id = (typeof ids)[number];
const stage = {} as Record<Id, { top: number; height: number }>;

const copy = one('.copy'), fly = one('#fly'), cards = all('.wheel .bc'), words = one('.words'), row = one('.row');
const bigA = one('.big.a'), bigB = one('.big.b'), lit = one<SVGElement>('.lit'), strokes = all<SVGPathElement>('.lit path');
const side1 = one('.s1'), side2 = one('.s2'), tiles = all('.mo'), mid = one('.mid'), canvas = one<HTMLCanvasElement>('#gem');
const spots = tiles.map((t) => t.dataset.at!.split(',').map(Number)); // x%, y%, width%, height ratio, depth

let W = 0, H = 0, cardH = 500, phone = false, cur = scrollY, dirty = true;
let gem: Gem | undefined;

function size() {
  W = document.documentElement.clientWidth;
  H = one('#hero .pin').clientHeight;
  phone = W <= 860;
  cardH = cards[0].offsetHeight;
  for (const id of ids) { const e = document.getElementById(id)!; stage[id] = { top: e.offsetTop, height: e.offsetHeight }; }
  tiles.forEach((t, i) => {
    const w = (spots[i][2] / 100) * W * (phone ? 1.9 : 1);
    t.style.width = `${w}px`;
    t.style.height = `${w * spots[i][3]}px`;
    (t.lastElementChild as HTMLElement).hidden = w < 118;
  });
  gem?.size();
  dirty = true;
}
const progress = (id: Id) => clamp((cur - stage[id].top) / (stage[id].height - H));

function opening(now: number) {
  const p = progress('hero'), e = between(p, 0, 0.85);
  copy.style.transform = `perspective(1200px) translateY(${-e * 30}px) rotateX(${e * 16}deg) scale(${1 - e * 0.24})`;
  copy.style.opacity = String(1 - between(p, 0.5, 0.85));
  copy.style.visibility = p > 0.86 ? 'hidden' : 'visible';

  // The first brand card flies from the opening to the front of the wheel.
  const k = clamp(cur / stage.brands.top), f = between(k, 0.12, 0.97), arc = Math.sin(f * Math.PI);
  const from = phone ? Math.min(0.8, (H * 0.36) / cardH) : Math.min(0.82, (H * 0.52) / cardH);
  const x = mix(phone ? W / 2 : W * 0.785, W / 2, f);
  const y = mix(phone ? H * 0.475 : H * 0.52, 14 + (H - 28) * 0.48, f) + arc * H * 0.13 + Math.sin(now / 1300) * 5 * (1 - f);
  fly.style.visibility = k >= 1 ? 'hidden' : 'visible';
  fly.style.transform = `translate(${x}px,${y}px) scale(${mix(from, wheelScale(), f)}) perspective(1200px) rotateY(${-arc * 34 - (1 - f) * 7}deg) rotateZ(${arc * 5}deg) translate(-50%,-50%)`;
  return k;
}
const wheelScale = () => Math.min(1.02, (H * 0.63) / cardH);

function wheel(landed: boolean) {
  const at = progress('brands') * (cards.length - 1), near = Math.round(at), off = at - near;
  const q = near + (Math.sign(off) * Math.pow(Math.abs(off) * 2, 2.2)) / 2; // each card rests at the front for a while
  const radius = phone ? W * 0.72 : Math.min(W * 0.36, 560);
  cards.forEach((card, i) => {
    const angle = (i - q) * 62, r = (angle * Math.PI) / 180;
    card.style.visibility = Math.abs(angle) < 100 && (i > 0 || landed) ? 'visible' : 'hidden';
    card.style.transform = `translateX(${Math.sin(r) * radius}px) translateZ(${(Math.cos(r) - 1) * radius * 0.6}px) rotateY(${angle * 0.95}deg) scale(${wheelScale()})`;
    card.style.filter = `brightness(${1 - Math.min(1, Math.abs(i - q)) * 0.32})`;
    card.style.zIndex = String(100 - Math.round(Math.abs(angle)));
  });
  const t = clamp((cur - stage.brands.top + H * 0.5) / (stage.brands.height - H * 0.5));
  words.style.transform = `translateX(${mix(W * 0.06, -(words.offsetWidth - W * 0.9), t)}px)`;
}

function about() {
  const p = progress('about'), heat = between(p, 0.12, 0.55), dim = String(1 - between(p, 0.72, 0.95) * 0.55);
  bigA.style.transform = `translateX(${mix(3, -1.5, p)}vw)`;
  bigB.style.transform = `translateX(${mix(-3, 1.5, p)}vw)`;
  bigA.style.opacity = bigB.style.opacity = dim;
  strokes.forEach((s, i) => {
    s.style.strokeDashoffset = String(1.2 * (1 - between(p, 0.04 + i * 0.09, 0.26 + i * 0.09)));
    s.style.stroke = `rgb(255,${Math.round(mix(150, 255, heat))},${Math.round(mix(90, 250, heat))})`;
  });
  lit.style.filter = `drop-shadow(0 0 ${8 + heat * 18}px rgba(255,130,60,${0.35 + heat * 0.6})) drop-shadow(0 0 ${heat * 70}px rgba(240,106,47,${heat * 0.8}))`;
  side1.style.opacity = String(between(p, 0.28, 0.42) * (1 - between(p, 0.62, 0.7)));
  side2.style.opacity = String(between(p, 0.72, 0.84));
}

function pictures() {
  const p = progress('more'), text = between(p, 0.42, 0.68);
  tiles.forEach((t, i) => {
    const [x, y, , , depth] = spots[i];
    t.style.transform = `translate(${(x / 100) * W * (phone ? 0.92 : 1)}px,${(y / 100) * H - p * H * 0.62 * depth}px)`;
    t.style.opacity = String(mix(Math.min(1, 0.45 + depth * 0.42), 0.2, text));
  });
  mid.style.opacity = String(text);
  mid.style.visibility = text ? 'visible' : 'hidden';
  mid.style.transform = `translateY(${(1 - text) * 40}px)`;
}

function draw(now: number) {
  requestAnimationFrame(draw);
  const y = scrollY, moved = y !== cur;
  cur = Math.abs(y - cur) > H * 2 ? y : cur + (y - cur) * 0.16;
  if (Math.abs(y - cur) < 0.3) cur = y;
  const seen = (id: Id) => cur > stage[id].top - H && cur < stage[id].top + stage[id].height;

  if (gem && seen('partner')) gem.draw(now, clamp((cur - stage.partner.top + H) / (stage.partner.height + H)));
  const near = cur < stage.brands.top;
  if (!moved && !dirty && !near) return;
  const k = near || dirty || moved ? opening(now) : 1;
  if (dirty || seen('brands')) wheel(k >= 1);
  if (dirty || seen('about')) about();
  if (dirty || seen('work')) row.style.transform = `translate(${-progress('work') * Math.max(0, row.scrollWidth - W)}px,-50%)`;
  if (dirty || seen('more')) pictures();
  dirty = false;
}

// The 3D logo is heavy, so it loads only when the visitor gets close to it.
new IntersectionObserver((entries, watch) => {
  if (!entries.some((e) => e.isIntersecting)) return;
  watch.disconnect();
  import('./gem').then(({ makeGem }) => {
    gem = makeGem(canvas, still);
    gem.size();
    if (still) gem.draw(0, 0.62);
  }).catch(() => { /* no 3D on this device: the section works without it */ });
}, { rootMargin: '1500px 0px' }).observe(canvas);

if (still) {
  addEventListener('resize', () => { gem?.size(); gem?.draw(0, 0.62); });
} else {
  size();
  addEventListener('resize', size);
  document.fonts.ready.then(size);
  requestAnimationFrame(draw);
  // Land on the lit logo, not on the empty start of that stage.
  all<HTMLAnchorElement>('a[href="#about"]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    scrollTo({ top: stage.about.top + H, behavior: 'smooth' });
  }));
}
