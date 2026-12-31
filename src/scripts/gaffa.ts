// One job, told by scrolling. Every scene has a length in screens; `p` runs from 0 to 1 inside it.
// The camera moves between the stops in `keys`; elements with `data-at` get the class `on` when `p` passes that value.
import { Vector3 } from 'three';
import { build, type State } from './house';

const root = document.querySelector<HTMLElement>('.ug')!, html = document.documentElement;
const canGl = () => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } };
if (!html.classList.contains('still') && !canGl()) html.classList.add('still');
if (!html.classList.contains('still')) {
  const $ = <T extends Element = HTMLElement>(q: string, el: ParentNode = root) => el.querySelector<T>(q)!;
  const $$ = <T extends Element = HTMLElement>(q: string, el: ParentNode = root) => [...el.querySelectorAll<T>(q)];
  const job = $('#job'), stage = $('.stage'), phone = $('.phone'), track = $('.track'), when = $('.track b'), bar = document.querySelector('.bar')!;
  const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;

  const lens: [string, number][] = [['open', 2.7], ['post', 1.6], ['quotes', 2.1], ['choose', 1.7], ['fix', 1.8], ['review', 1.6], ['rest', 1], ['roof', 1.25], ['bathroom', 1.25], ['lights', 1.25], ['floors', 1.25], ['garden', 1.35], ['done', 1]];
  let end = 0;
  const scenes = lens.map(([id, len]) => {
    const parts = [root.querySelector<HTMLElement>(`[data-s="${id}"]`), root.querySelector<HTMLElement>(`article#${id}`)].filter((x): x is HTMLElement => !!x);
    const s = { id, len, from: end, at: parts.flatMap((x) => $$('[data-at]', x)) };
    end += len;
    return s;
  });
  const start = Object.fromEntries(scenes.map((s) => [s.id, s.from]));
  const day = new Set(['review', 'rest', 'roof', 'bathroom', 'lights', 'floors', 'garden', 'done']);
  job.style.height = `${(end + 1) * 100}svh`;

  // Camera stops: when, what to look at, from which side and how high, how much of it must fit (metres),
  // and where on the screen it goes: [middle x, middle y, share of the width, share of the height].
  type Box = [number, number, number, number];
  interface Key { at: number; t: [number, number, number]; az: number; el: number; w: number; h: number; wide: Box; tall: Box; /** Tall screens only: another side and width. */ slim?: [number, number] }
  const F = 2.95, full: Box = [0.44, 0.47, 1, 1], low: Box = [0.5, 0.66, 0.98, 0.6], side: Box = [0.735, 0.5, 0.5, 0.86], close: Box = [0.68, 0.5, 0.62, 0.84];
  const k = (id: string, off: number, t: Key['t'], az: number, el: number, w: number, h: number, wide = full, tall = low, slim?: Key['slim']): Key => ({ at: start[id] + off, t, az, el, w, h, wide, tall, slim });
  const keys: Key[] = [
    k('open', 0, [1.2, 4.3, 0], 0.5, 0.2, 19, 11.6, [0.72, 0.54, 0.6, 0.84], [0.5, 0.74, 1.05, 0.44]),
    k('open', 0.25, [0.6, 4.3, 0], 0.36, 0.18, 17, 11.4, [0.72, 0.54, 0.6, 0.84], [0.5, 0.74, 1.05, 0.44]),
    k('open', 0.85, [-2.3, 1.5, -0.6], 0.2, 0.08, 7.2, 4.4, [0.56, 0.5, 1, 1], [0.5, 0.6, 1, 0.8]),
    k('open', 1.55, [-2.7, 1.24, -2.45], -0.72, 0.16, 1.5, 1.1, [0.62, 0.55, 1, 1], [0.56, 0.4, 1, 1], [-0.42, 0.78]),
    k('open', 2.4, [-2.7, 1.2, -2.45], -0.55, 0.2, 1.4, 1, [0.62, 0.55, 1, 1], [0.56, 0.4, 1, 1], [-0.28, 0.72]),
    k('post', 0.45, [-2.15, 1.2, -1], 0.2, 0.1, 3.4, 2.7, [0.45, 0.44, 1, 1], [0.5, 0.5, 1, 0.62]),
    k('post', 1.5, [-2.05, 1.2, -1], 0.1, 0.1, 3.2, 2.6, [0.45, 0.44, 1, 1], [0.5, 0.5, 1, 0.62]),
    k('quotes', 0.75, [2, 0, 2], 0.3, 0.86, 54, 50, [0.34, 0.49, 0.56, 0.86], [0.5, 0.53, 0.84, 0.5]),
    k('quotes', 2, [2, 0, 2], 0.1, 0.8, 52, 48, [0.34, 0.48, 0.56, 0.86], [0.5, 0.53, 0.84, 0.5]),
    k('choose', 0.6, [8, 1, 3], 0.2, 0.4, 36, 22, [0.38, 0.4, 0.66, 0.7], [0.5, 0.46, 1.1, 0.4]),
    k('choose', 1.6, [-2, 3.4, 1], 0.02, 0.2, 22, 13, [0.38, 0.4, 0.6, 0.66], [0.5, 0.47, 1.05, 0.4]),
    k('fix', 0.5, [-2.35, 1.15, -1.7], 0.38, 0.12, 2.9, 2.3, [0.62, 0.46, 1, 1], [0.5, 0.6, 1, 0.7]),
    k('fix', 1.65, [-2.3, 1.15, -1.7], 0.2, 0.1, 2.7, 2.2, [0.62, 0.46, 1, 1], [0.5, 0.6, 1, 0.7]),
    k('review', 0.55, [0, 6.6, 0], 0.22, 0.06, 23, 14.6, [0.38, 0.41, 0.56, 0.62], [0.5, 0.47, 1.02, 0.42]),
    k('review', 1.5, [0, 6.6, 0], -0.16, 0.08, 23, 14.6, [0.38, 0.41, 0.56, 0.62], [0.5, 0.47, 1.02, 0.42]),
    k('rest', 0.5, [2.5, 4.4, 0], -0.34, 0.22, 24, 11.5, side, [0.5, 0.68, 1, 0.5]),
    k('roof', 0.4, [2.9, 7.4, 0], 0.92, 0.5, 8.4, 5.6, close),
    k('roof', 1.15, [2.9, 7.4, 0], 0.7, 0.46, 8, 5.4, close),
    k('bathroom', 0.4, [-2.46, F + 1.3, -1.6], 0.12, 0.08, 5, 3.1, close),
    k('bathroom', 1.15, [-2.46, F + 1.3, -1.6], -0.1, 0.06, 4.8, 3, close),
    k('lights', 0.4, [2.5, F + 1.25, -1], 0.24, 0.08, 5, 3.1, close),
    k('lights', 1.15, [2.5, F + 1.25, -1], 0.02, 0.06, 4.8, 3, close),
    k('floors', 0.4, [2.5, 1.1, -0.8], 0.22, 0.3, 5.2, 3.2, close),
    k('floors', 1.15, [2.5, 1.1, -0.8], 0, 0.22, 5, 3.1, close),
    k('garden', 0.4, [9.9, 1.2, -0.6], 0.3, 0.42, 8.4, 5.4, close),
    k('garden', 1.25, [9.9, 1.2, -0.6], 0.02, 0.34, 8.2, 5.2, close),
    k('done', 0.5, [2.4, 4.3, 0], 0.3, 0.2, 24, 11.5, side, [0.5, 0.7, 1, 0.5]),
    k('done', 1, [2.4, 4.3, 0], 0.4, 0.2, 24, 11.5, side, [0.5, 0.7, 1, 0.5]),
  ];

  const canvas = $<HTMLCanvasElement>('.view'), house = build(canvas, innerWidth <= 860);
  const { renderer, scene, camera } = house, tags = $$('.price');
  let W = 0, H = 0, tall = false, top = 0, now = -1, shown = '', scr: HTMLElement | null = null, sharp = Math.min(devicePixelRatio, innerWidth <= 860 ? 2 : 1.75);
  const ends: Record<string, number> = {};

  function size() {
    W = stage.clientWidth; H = stage.clientHeight; tall = W <= 860;
    top = job.getBoundingClientRect().top + scrollY;
    const s = tall ? Math.min(W * 0.72, 290 + Math.max(0, W - 400) * 0.25) / 340 : clamp((H - 110) / 680, 0.6, 1.6);
    phone.style.setProperty('--s', `${s}`);
    phone.style.setProperty('--px', `${tall ? (W - 340 * s) / 2 : W - W * 0.075 - 340 * s}px`);
    for (const el of $$('.say')) ends[el.id] = el.offsetTop + el.offsetHeight;
    phone.style.setProperty('--py', `${tall ? H * 0.62 : (H - 680 * s) / 2 + 24}px`);
    renderer.setPixelRatio(sharp); renderer.setSize(W, H, false);
    camera.aspect = W / H;
  }

  const look = new Vector3(), v = new Vector3();
  function shoot(y: number) {
    let i = 0; while (i < keys.length - 2 && y > keys[i + 1].at) i++;
    const a = keys[i], b = keys[i + 1], t = ease((y - a.at) / (b.at - a.at)), hf = Math.tan((camera.fov * Math.PI) / 360);
    const far = (q: Key) => { const m = tall ? q.tall : q.wide; return Math.max((tall && q.slim ? q.slim[1] : q.w) / (2 * hf * camera.aspect * m[2]), (tall && q.slim ? 0 : q.h) / (2 * hf * m[3])); }, from = (q: Key) => (tall && q.slim ? q.slim[0] : q.az);
    const ma = tall ? a.tall : a.wide, mb = tall ? b.tall : b.wide;
    // Distances mix as powers, so a long way in feels even.
    const d = Math.exp(mix(Math.log(far(a)), Math.log(far(b)), t)), az = mix(from(a), from(b), t), el = mix(a.el, b.el, t);
    look.set(mix(a.t[0], b.t[0], t), mix(a.t[1], b.t[1], t), mix(a.t[2], b.t[2], t));
    camera.position.set(look.x + d * Math.sin(az) * Math.cos(el), look.y + d * Math.sin(el), look.z + d * Math.cos(az) * Math.cos(el));
    camera.lookAt(look);
    camera.near = Math.max(0.2, d * 0.08); camera.far = d + 190;
    camera.setViewOffset(W, H, (0.5 - mix(ma[0], mb[0], t)) * W, (0.5 - mix(ma[1], mb[1], t)) * H, W, H);
  }

  const days: Record<string, string> = { post: 'Monday, 7:40', quotes: 'Monday, 12:15', choose: 'Tuesday, 9:00', fix: 'Tuesday, 10:20', review: 'Tuesday, 6:30' };
  const order = Object.keys(days);
  function show(id: string) {
    shown = id;
    for (const el of $$('.say')) el.classList.toggle('on', el.id === id);
    const next = root.querySelector<HTMLElement>(`[data-s="${id}"]`);
    if (next && next !== scr) { $$('.phone .scr').forEach((x) => x.classList.remove('on', 'was')); scr?.classList.add('was'); next.classList.add('on'); scr = next; }
    track.classList.toggle('on', id in days);
    if (id in days) when.textContent = days[id];
    $$('.track i').forEach((el, i) => el.classList.toggle('on', i <= order.indexOf(id)));
    for (const a of $$<HTMLAnchorElement>('.stops a')) { if (a.hash === `#${id}`) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }
  }

  function draw(y: number, clock: number) {
    let i = scenes.length - 1; while (i > 0 && y < scenes[i].from) i--;
    const s = scenes[i], p = (y - s.from) / s.len, here = (id: string, a: number, b: number) => clamp((y - start[id] - a) / (b - a));
    const state: State = {
      day: here('fix', 0, 0.5) * 0.75 + here('review', 0, 0.4) * 0.25,
      city: here('quotes', 0.1, 1) * (1 - here('choose', 0.95, 1.6)), ask: here('quotes', 0.35, 0.6), quotes: here('quotes', 0.75, 1.75), pick: here('choose', 0.1, 0.4), drive: here('choose', 0.45, 1.5),
      drip: 1 - here('fix', 1.02, 1.12), fix: here('fix', -0.1, 1.75) * (1 - (y > start.review + 0.45 ? 1 : 0)), stars: here('review', 0.5, 1.25) * (1 - here('rest', 0.05, 0.5)),
      roof: here('roof', 0.35, 1.1), bath: here('bathroom', 0.3, 1.05), lights: here('lights', 0.35, 0.95), floor: here('floors', 0.3, 1.05), garden: here('garden', 0.3, 1.2),
    };
    // The electrics scene is an evening: the room is dark until its lamp works.
    const dusk = here('lights', 0, 0.35) * (1 - here('floors', 0, 0.35));
    state.day *= 1 - dusk * 0.85;
    shoot(y); house.update(state, clock);
    renderer.render(scene, camera);

    const light = day.has(s.id) ? Math.min(1, state.day * 1.6) * (1 - dusk) : 0, bright = light > 0.5;
    stage.style.setProperty('--d', `${s.id === 'fix' ? here('fix', 0, 0.5) * 0.6 : light}`);
    stage.style.setProperty('--veil', `${Math.max(here('open', 0.9, 1.5) * (1 - here('fix', 0, 0.1)), here('fix', 0.05, 0.4) * (1 - here('review', 0, 0.3)), dusk)}`);
    stage.style.setProperty('--mist', `${here('roof', 0, 0.35) * (1 - here('done', 0, 0.4))}`);
    const n = bright ? 'day' : 'dark';
    if (job.dataset.n !== n) { job.dataset.n = n; if (scrollY < top + job.offsetHeight - 46) bar.classList.toggle('day', bright); }

    const hi = $('.hi'), gone = clamp(y / 0.45);
    hi.style.opacity = `${1 - gone}`; hi.style.visibility = gone >= 1 ? 'hidden' : 'visible'; hi.style.transform = `translateY(${-gone * 60}px)`;
    $$('.drip span').forEach((el, j) => el.classList.toggle('on', y > 1.35 + j * 0.24 && y < 2.62));
    const id = i === 0 || y - s.from < 0.16 ? '' : s.id;
    if (id !== shown && (id || i === 0 || !shown || s.id !== shown)) show(id || (i > 0 && y - s.from < 0.08 ? scenes[i - 1].id : ''));
    phone.classList.toggle('on', !!root.querySelector(`[data-s="${s.id}"]`) && y - s.from > 0.1 && p < (s.id === 'choose' ? 0.93 : s.id === 'review' ? 0.95 : 2));
    for (const el of s.at) el.classList.toggle('on', p >= Number(el.dataset.at));
    for (const o of scenes) if (o !== s) for (const el of o.at) el.classList.toggle('on', o.from < s.from);
    tags.forEach((el, j) => {
      const on = state.quotes >= j * 0.14 + 0.28 && y < start.choose + (j ? 0.3 : 0.75);
      el.classList.toggle('on', on);
      if (!on && y < start.quotes) return;
      v.copy(house.label(j)).project(camera);
      el.style.transform = `translate(${((v.x + 1) / 2) * W}px,${((1 - v.y) / 2) * H}px)`;
    });
  }

  // Follow the scroll with a little give. Water, rings and stars keep moving, so frames run while the house is on screen.
  let running = false, frames = 0, slow = 0, before = 0;
  const goal = () => clamp((scrollY - top) / H, 0, end);
  function tick(ms: number) {
    if (!running) return;
    const g = goal(), gap = ms - before; before = ms;
    now = now < 0 || Math.abs(g - now) > 3 ? g : now + (g - now) * (1 - Math.exp(-Math.min(gap, 60) / 95));
    if (Math.abs(g - now) < 0.0004) now = g;
    draw(now, ms / 1000);
    // A slow computer gets fewer pixels instead of a jumpy page.
    if (gap < 200 && ++frames > 20) { slow = slow * 0.95 + gap * 0.05; if (slow > 26 && sharp > 0.8 && frames > 60) { sharp = Math.max(0.75, sharp * 0.8); frames = 21; slow = 16; size(); } }
    requestAnimationFrame(tick);
  }
  new IntersectionObserver(([x]) => { const was = running; running = x.isIntersecting; if (running && !was) { before = performance.now(); requestAnimationFrame(tick); } }).observe(job);

  function jump(id: string, smooth = true) {
    const s = scenes.find((x) => x.id === id);
    if (s) scrollTo({ top: top + (s.from + Math.min(0.6, s.len * 0.5)) * H, behavior: smooth ? 'smooth' : 'instant' });
    return !!s;
  }
  root.addEventListener('click', (e) => { const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]'); if (a && jump(a.hash.slice(1))) e.preventDefault(); });
  const seen = new IntersectionObserver((list) => { for (const x of list) if (x.isIntersecting) { x.target.classList.remove('wait'); seen.unobserve(x.target); } }, { threshold: 0.25 });
  $$('.trade,.know,.last').forEach((el) => { el.classList.add('wait'); seen.observe(el); });
  addEventListener('resize', size);
  size(); document.fonts?.ready.then(size);
  // Draw each kind of scene once behind the first picture, so nothing has to be prepared in the middle of a scroll.
  for (const [id, off] of [['quotes', 1.9], ['choose', 1.2], ['fix', 0.8], ['review', 1.4], ['roof', 0.8], ['bathroom', 0.8], ['lights', 1.1], ['floors', 0.9], ['garden', 0.9]] as const) draw(start[id] + off, 0);
  draw(goal(), 0);
  root.classList.add('ready');
  if (location.hash) { const go = () => { const id = location.hash.slice(1); if (!jump(id, false)) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }); }; go(); addEventListener('load', () => requestAnimationFrame(go)); }
}
