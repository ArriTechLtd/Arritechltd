import { LOGO, R, boxes, distance, makeStrokes, strokes, type Frame } from './strokes';

const one = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const all = <T extends Element = HTMLElement>(s: string, from: ParentNode = document) => [...from.querySelectorAll<T>(s)];
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before `a`, 1 after `b`, slow at both ends. */
const between = (p: number, a: number, b: number) => { const t = clamp((p - a) / (b - a)); return t * t * t * (t * (6 * t - 15) + 10); };

const root = document.documentElement;
const film = one('#film'), canvas = one<HTMLCanvasElement>('#strokes'), open = one('.open'), run = one('.run'), mini = one('.mini');
const doors = all('.door'), doorBox = one('.doors'), glow = one('.glow');
const scenes = all('.sc'), minis = all<SVGPathElement>('.mini .v'), rows = all('#work li'), day = one('#day'), partner = one('#partner');
const pipe = one<SVGPathElement>('.pipe path'), stops = all('#day li'), wide = all('.fat');
const N = strokes.length;

/* The film, in screens of scrolling: the opening, five brands, then the logo comes back. */
const FIRST = 0.12, EACH = 1.4, TURN = 0.8, BACK = FIRST + EACH * N, END = BACK + 1.75;
const starts = strokes.map((_, k) => FIRST + k * EACH);

let W = 0, H = 0, phone = false, cur = scrollY, dirty = true, born = 0;
let art: ReturnType<typeof makeStrokes>;
const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

interface View { x: number; y: number; scale: number }
const closeUp = (k: number): View => {
  const b = boxes[k];
  return { x: b.x, y: b.y, scale: Math.min((W * (phone ? 0.86 : 0.7)) / b.w, (H * 0.74) / b.h) };
};
const ending = (): View => {
  const scale = Math.min((W * (phone ? 0.86 : 0.5)) / LOGO.w, (H * 0.26) / LOGO.h);
  return { x: LOGO.x, y: LOGO.y + (H * 0.5 - Math.max(H * (phone ? 0.26 : 0.23), 84 + 380 * scale)) / scale, scale };
};
const blend = (a: View, b: View, t: number): View => {
  const scale = a.scale * (b.scale / a.scale) ** t;
  return { x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), scale };
};
/** How thick a stroke must be to cover the whole screen. */
const covers = (k: number, v: View) => Math.max(...[-1, 1].flatMap((i) => [-1, 1].map((j) => distance(k, v.x + (i * W) / 2 / v.scale, v.y + (j * H) / 2 / v.scale)))) + 8;
const swell = (k: number, v: View, t: number) => R * (covers(k, v) / R) ** t;

function frame(t: number, now: number): Frame {
  const o: Frame = { x: 0, y: 0, scale: 1, drawn: [0, 0, 0, 0, 0], radius: [R, R, R, R, R], fit: [0, 0, 0, 0, 0], solid: [0, 0, 0, 0, 0], zoom: [1, 1, 1, 1, 1], base: -1, ground: [0.941, 0.416, 0.184], px: pointer.x, py: pointer.y, time: now / 1000 };
  let v: View;
  strokes.forEach((_, k) => { o.zoom[k] = 1 + 0.07 * clamp((t - starts[k]) / (EACH + TURN)); });

  if (t >= BACK) { // The last photo shrinks back into the i, and the other strokes write themselves again.
    const a = clamp(t - BACK), s = between(a, 0, 0.62);
    v = blend(closeUp(4), ending(), between(a, 0.1, 0.8));
    o.ground = [0.043, 0.043, 0.055];
    strokes.forEach((_, k) => { o.drawn[k] = k === 4 ? 1 : between(a, 0.34 + k * 0.1, 0.62 + k * 0.1); o.solid[k] = between(a, 0.6 + k * 0.05, 0.8 + k * 0.05); });
    o.radius[4] = swell(4, v, 1 - s);
    o.fit[4] = 1 - s;
  } else if (t >= starts[1]) {
    const k = Math.min(N - 1, Math.floor((t - FIRST) / EACH)), a = clamp((t - starts[k]) / TURN), s = between(a, 0.36, 1);
    v = closeUp(k);
    v.scale *= mix(0.9, 1.06, a);
    o.base = k - 1;
    o.fit[k - 1] = 1;
    o.drawn[k] = between(a, 0, 0.6);
    o.radius[k] = swell(k, v, s) * clamp(a * 9);
    o.fit[k] = s;
  } else { // The doors cover the screen until the first photo fills it.
    v = closeUp(0);
    o.base = 0;
    o.fit[0] = 1;
  }
  return Object.assign(o, v);
}

/** Lines of a heading slide up into place, and out at the top. `on` -1 waits below, 0 is in place, 1 has left. */
function lines(box: HTMLElement, enter: number, leave: number) {
  const shown = enter > 0 && leave < 1;
  box.style.visibility = shown ? 'visible' : 'hidden';
  if (!shown) return;
  all('.ln>span', box).forEach((s, i) => { s.style.transform = `translateY(${(1 - between(enter, i * 0.12, 0.8 + i * 0.1)) * 112 - between(leave, 0, 0.9) * 112}%)`; });
  box.style.setProperty('--in', String(between(enter, 0.35, 1) * (1 - between(leave, 0, 0.6))));
  box.style.setProperty('--w', `${Math.round(mix(78, 116, between(enter, 0, 1)))}%`);
}

/* The opening: five doors take turns to open, and the first one opens onto the whole screen. */
const STEP = [0.1, 0, 0.17, 0.06, 0.2], wideness = [1, 0, 0, 0, 0];
let turnAt = 0, turns = 0, openDoor = 0, pointed = -1, doorsTop = 0;
function hall(t: number, now: number) {
  const a = clamp((t - FIRST) / TURN), age = (now - born) / 1000, e = between(a, 0, 0.88);
  doorBox.style.visibility = a >= 1 ? 'hidden' : 'visible';
  doorBox.style.backgroundColor = a > 0.88 ? 'transparent' : '';
  const n = a > 0.55 ? 'dark' : 'day';
  if (t < BACK && film.dataset.n !== n) { film.dataset.n = n; dispatchEvent(new Event('scroll')); }
  if (a >= 1) return;
  // Two rounds on their own, then they wait for the pointer.
  if (now - turnAt > 2600 && age > 3 && pointed < 0 && turns < N * 2) { openDoor = (openDoor + 1) % N; turnAt = now; turns++; }
  const wanted = a > 0 || t > FIRST * 0.5 ? 0 : pointed >= 0 ? pointed : openDoor;
  const edge = phone ? 10 : 18, gap = phone ? 7 : 14, room = W - 2 * edge - (N - 1) * gap, thin = room * (phone ? 0.1 : 0.125), tall = H - doorsTop;
  let x = edge, light = 0;
  doors.forEach((d, k) => {
    wideness[k] = mix(wideness[k], k === wanted ? 1 : 0, 0.085);
    const o = wideness[k], w = thin + (room - N * thin) * o, h = tall * (0.76 + STEP[k] * (1 - o) + 0.24 * o);
    const up = (1 - between(age, 0.15 + k * 0.1, 1.15 + k * 0.1)) * (h + 20), r = Math.min(phone ? 60 : 130, w / 2);
    const first = k === 0 ? e : 0, away = k ? between(a, 0.03 * k, 0.4 + 0.05 * k) * (h + 40) : 0;
    d.style.width = `${mix(w, W, first)}px`;
    d.style.height = `${mix(h, H, first)}px`;
    d.style.borderRadius = `${mix(r, 0, first)}px ${mix(r, 0, first)}px 0 0`;
    d.style.transform = `translate(${mix(x, 0, first)}px,${up + away}px)`;
    d.style.opacity = k ? '1' : String(1 - between(a, 0.88, 1));
    d.style.setProperty('--l', String(between(o, 0.75, 1) * (1 - between(a, 0, 0.12)) * between(age, 1, 1.6)));
    (d.firstElementChild as HTMLElement).style.transform = `scale(${mix(1.14 - 0.1 * o, 1.03, first)}) translate(${pointer.x * -0.6 * (1 - first)}%,0)`;
    light += o * (x + w / 2);
    x += w + gap;
  });
  // The light stands behind the open door and leans towards the pointer.
  glow.style.opacity = String(between(age, 0.2, 2) * (1 - between(a, 0.5, 0.85)));
  glow.style.setProperty('--x', `${light + pointer.x * W * 0.05}px`);
  glow.style.setProperty('--y', `${pointer.y * H * 0.04}px`);
}

function scroll(t: number) {
  lines(open, 1, clamp((t - FIRST) / 0.38));
  scenes.forEach((s, k) => lines(s, clamp((t - starts[k] - TURN * 0.74) / 0.36), clamp((t - (starts[k] + EACH)) / 0.3)));
  lines(run, clamp((t - BACK - 0.55) / 0.5), 0);
  mini.classList.toggle('on', t > FIRST + 0.5 && t < BACK + 0.1);
  minis.forEach((m, k) => { m.style.strokeDashoffset = String(1 - clamp((t - starts[k] - TURN * 0.5) / (EACH - 0.1))); m.style.opacity = t > starts[k] + TURN * 0.5 ? '1' : '0'; });
}

/* What we do: the row in the middle of the screen opens its photo. */
function list() {
  for (const li of rows) {
    const r = li.getBoundingClientRect();
    if (r.bottom < -100 || r.top > H + 100) continue;
    const k = 1 - clamp((Math.abs(r.top + r.height / 2 - H * 0.52) - r.height * 0.3) / (r.height * 0.85));
    li.style.setProperty('--k', (k * k * (3 - 2 * k)).toFixed(3));
  }
}

/* Useful every day: one line runs from photo to photo as the page turns from day to night. */
let table: [number, number][] = [], total = 0, along = 0, tops: number[] = [], dayTop = 0, dayHeight = 1;
function lay() {
  const box = day.getBoundingClientRect();
  dayTop = box.top + scrollY;
  dayHeight = box.height;
  const at = stops.map((li, i) => {
    const r = li.querySelector('.ph')!.getBoundingClientRect(), row = li.getBoundingClientRect();
    return { x: phone ? (i % 2 ? W - 30 : 30) : r.left + r.width / 2, top: r.top - box.top, bottom: row.bottom - box.top, mid: r.top - box.top + r.height * 0.3 };
  });
  const c = phone ? 34 : Math.min(120, W * 0.075);
  let d = `M${at[0].x} ${phone ? at[0].top - 20 : at[0].top - Math.min(220, H * 0.22)}`;
  at.slice(1).forEach((b, i) => {
    const a = at[i], y = (a.bottom + b.top) / 2, s = Math.sign(b.x - a.x);
    const q = Math.min(c, Math.abs(b.x - a.x) / 2);
    d += ` V${y - q} Q${a.x} ${y} ${a.x + s * q} ${y} H${b.x - s * q} Q${b.x} ${y} ${b.x} ${y + q}`;
  });
  const last = at[at.length - 1];
  d += ` V${phone ? last.bottom - 20 : last.top + 120}`;
  pipe.setAttribute('d', d);
  total = pipe.getTotalLength();
  table = Array.from({ length: 161 }, (_, i) => { const l = (total * i) / 160; return [pipe.getPointAtLength(l).y, l]; });
  tops = at.map((a) => a.mid);
  pipe.style.strokeDasharray = `${total} ${total + 200}`;
}
function thread(): boolean {
  const y = cur - dayTop + H * 0.62;
  let want = 0;
  for (const [ty, l] of table) { if (ty > y) break; want = l; }
  along = Math.abs(want - along) > H * 4 ? want : mix(along, want, 0.11);
  if (Math.abs(want - along) < 0.5) along = want;
  pipe.style.strokeDashoffset = String(total - along);
  pipe.style.opacity = along > 1 ? '1' : '0';
  let tipY = 0;
  for (const [ty, l] of table) { if (l > along) break; tipY = ty; }
  stops.forEach((s, i) => s.classList.toggle('on', tipY >= tops[i] - H * 0.12));
  const night = clamp((y - (tops[2] + tops[3]) / 2 + H * 0.1) / (H * 0.3));
  day.style.setProperty('--night', String(between(night, 0, 1)));
  day.classList.toggle('night2', night > 0.5);
  const n = night > 0.5 ? 'dark' : 'day';
  if (day.dataset.n !== n) { day.dataset.n = n; dispatchEvent(new Event('scroll')); } // the menu follows the colour
  return want !== along;
}

function field() {
  const r = partner.getBoundingClientRect(), a = clamp((H - r.top) / (H * 0.95));
  partner.style.setProperty('--a', between(a, 0, 0.9).toFixed(4));
  wide.forEach((w, i) => { w.style.fontStretch = `${mix(75, 125, between(a, 0.2 + i * 0.12, 0.85 + i * 0.15)).toFixed(1)}%`; });
}

function size() {
  W = root.clientWidth;
  H = one('.screen').clientHeight;
  phone = W <= 860;
  film.style.height = `${(END + 1) * H}px`;
  one('#brands').style.cssText = `top:${(starts[0] + TURN + 0.05) * H}px;height:${(BACK - starts[0] - TURN) * H}px`;
  one('#about').style.cssText = `top:${(BACK + 1.12) * H}px;height:${(END - BACK) * H}px`;
  art?.size();
  doorsTop = Math.min(H * 0.62, open.offsetHeight + (phone ? 24 : 40));
  lay();
  dirty = true;
}

let slow = 0, before = 0;
function draw(now: number) {
  requestAnimationFrame(draw);
  const gap = now - before;
  before = now;
  const y = scrollY, moved = Math.abs(y - cur) > 0.3;
  cur = !moved || Math.abs(y - cur) > H * 3 ? y : cur + (y - cur) * (1 - 0.86 ** Math.min(4, gap / 16.7));
  const t = clamp((cur - film.offsetTop) / H, 0, END), change = moved || dirty;

  if (cur < film.offsetTop + film.offsetHeight) {
    pointer.x = mix(pointer.x, pointer.tx, 0.07);
    pointer.y = mix(pointer.y, pointer.ty, 0.07);
    // A full-screen photo needs drawing only when something changes.
    const alive = Math.abs(pointer.x - pointer.tx) + Math.abs(pointer.y - pointer.ty) > 0.004;
    if (t < FIRST + TURN || change) hall(t, now);
    if (alive || change) {
      art?.draw(frame(t, now));
      if (gap > 24 && gap < 200 && now - born > 2500) { if (++slow > 24) { art?.lower(); slow = 0; } } else slow = Math.max(0, slow - 0.3);
    }
  }
  if (change && cur < film.offsetTop + film.offsetHeight + H) scroll(t);
  if (change) { list(); field(); }
  const busy = (cur + H > dayTop && cur < dayTop + dayHeight) || dirty ? thread() : false;
  dirty = busy && dirty;
}

function follow(e: PointerEvent) {
  pointer.tx = (e.clientX / W) * 2 - 1;
  pointer.ty = (e.clientY / H) * 2 - 1;
}
const go = (k: number) => scrollTo({ top: film.offsetTop + (starts[k] + TURN + 0.12) * H, behavior: 'smooth' });

if (!root.classList.contains('still')) {
  const phoneNow = root.clientWidth <= 860;
  art = makeStrokes(canvas, scenes.map((s) => { const [x, y] = s.dataset.keep!.split(',').map(Number); return { src: `/brand/photos/${s.dataset.photo}-${phoneNow ? 800 : 1333}.webp`, x, y }; }), () => { dirty = true; });
  if (!art) root.classList.add('still'); // No WebGL here: the plain page has the same content.
  else {
    canvas.addEventListener('webglcontextlost', () => { root.classList.add('still'); film.style.height = ''; });
    born = performance.now();
    root.classList.add('film');
    doors.forEach((d, k) => {
      d.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pointed = openDoor = k; });
      d.addEventListener('pointerleave', () => { pointed = -1; turnAt = performance.now(); });
      d.addEventListener('click', () => go(k));
    });
    film.append(one('#brands'), one('#about')); // The menu jumps to these places in the film, not in the pinned screen.
    size();
    addEventListener('resize', size);
    document.fonts.ready.then(size);
    addEventListener('load', size);
    addEventListener('pointermove', follow, { passive: true });
    all<HTMLAnchorElement>('.mini a').forEach((a, k) => a.addEventListener('click', (e) => { e.preventDefault(); go(k); }));
    requestAnimationFrame(draw);
  }
}
