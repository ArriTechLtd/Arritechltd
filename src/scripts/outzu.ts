// One night, told by scrolling. Every scene has a length in screens; `p` runs from 0 to 1 inside it.
// Photos open as a circle (Outzu's sun). Elements with `data-at` get the class `on` when `p` passes that value.
const root = document.querySelector<HTMLElement>('.oz')!;
if (!document.documentElement.classList.contains('still')) {
  const $ = <T extends Element = HTMLElement>(q: string, el: ParentNode = root) => el.querySelector<T>(q)!;
  const $$ = <T extends Element = HTMLElement>(q: string, el: ParentNode = root) => [...el.querySelectorAll<T>(q)];
  const night = $('#night'), phone = $('.phone'), clock = $('.clock'), time = $('.clock span'), bar = document.querySelector('.bar')!;
  const kinds = $$('.kind-a').map((el) => el.id);

  interface Scene { id: string; len: number; from: number; at: HTMLElement[]; counts: { el: HTMLElement; dp: number; runs: number[][] }[] }
  let end = 0;
  const scenes: Scene[] = ([['open', 2.6], ['plan', 1.5], ['vote', 1.6], ['way', 2.2], ['table', 2.3], ['bill', 1.8], ['home', 2.3], ...kinds.map((k) => [k, 1.1])] as [string, number][]).map(([id, len]) => {
    const parts = [$(`[data-lay="${id}"]`), $(`[data-s="${id}"]`), root.querySelector<HTMLElement>(`article#${id}`)].filter((x): x is HTMLElement => !!x);
    const s: Scene = {
      id, len, from: end,
      at: parts.flatMap((x) => $$('[data-at]', x)),
      counts: parts.flatMap((x) => $$('[data-count]', x)).map((el) => ({ el, dp: Number(el.dataset.dp ?? 0), runs: el.dataset.count!.split(';').map((r) => r.split(',').map(Number)) })),
    };
    end += len;
    return s;
  });
  const start = Object.fromEntries(scenes.map((s) => [s.id, s.from]));
  night.style.height = `${(end + 1) * 100}svh`;

  // Where to look in each photo. Wide screens: `f` in the photo lands on `wide`, with this zoom. Tall screens: `v` photo pixels fit across, the photo starts at `y`.
  const looks: Record<string, { f: [number, number]; wide: [number, number]; zoom: number; v: number; y: number }> = {
    plan: { f: [860, 480], wide: [0.44, 0.34], zoom: 1.1, v: 800, y: 0.225 },
    vote: { f: [1010, 470], wide: [0.46, 0.34], zoom: 1.08, v: 880, y: 0.225 },
    street: { f: [1000, 640], wide: [0.42, 0.4], zoom: 1.12, v: 900, y: 0.17 },
    bill: { f: [1010, 950], wide: [0.37, 0.72], zoom: 1.22, v: 780, y: -0.04 },
    home: { f: [1000, 900], wide: [0.5, 0.7], zoom: 1, v: 1500, y: 0 },
  };
  const lays = Object.fromEntries($$('.lay').map((el) => [el.dataset.lay!, { el, co: el.querySelector<HTMLElement>('.co') }]));
  const round = $('.round'), seats = $$('.guests i');
  const map = $<SVGSVGElement>('.map svg');
  const runs = (['sara', 'tom', 'josh', 'priya'] as const).map((w, i) => {
    const path = $<SVGPathElement>(`.route.${w}`), length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    return { path, length, face: $<SVGGElement>(`.pal.${w}`), to: [0.48, 0.62, 0.55, 0.42][i], round: i };
  });
  const walk = $<SVGPathElement>('.walk .path'), me = $<SVGGElement>('.walk .me'), far = walk.getTotalLength();

  /** Tall screens: where the words of each scene end. */
  const ends: Record<string, number> = {};
  let W = 0, H = 0, tall = false, top = 0, now = -1, shown = '', scr: HTMLElement | null = null;
  const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;

  function size() {
    const box = $('.stage');
    W = box.clientWidth; H = box.clientHeight; tall = W <= 860;
    top = night.getBoundingClientRect().top + scrollY;
    const s = tall ? Math.min(W * 0.76, 300 + Math.max(0, W - 400) * 0.25) / 340 : clamp((H - 110) / 680, 0.6, 1.6);
    phone.style.setProperty('--s', `${s}`);
    phone.style.setProperty('--px', `${tall ? (W - 340 * s) / 2 : W - W * 0.085 - 340 * s}px`);
    map.setAttribute('viewBox', tall ? '200 -540 860 1861' : '0 50 1440 900');
    for (const el of $$('.say,.kind-a')) ends[el.id] = el.offsetTop + el.offsetHeight + (el.matches('.kind-a') ? $('.kinds').offsetTop : 0);
    now = -1;
  }

  /** Puts a photo where it should be, never leaving a gap at the sides. */
  function place(name: string, push: number) {
    const { co } = lays[name], look = looks[name], zoom = 1.08 - 0.08 * push;
    const k = tall ? (W / look.v / (name === 'home' || W <= 600 ? 1 : 1.5)) * zoom : Math.max(W / 2000, H / 1333) * look.zoom * zoom;
    const x = clamp(W * (tall ? 0.5 : look.wide[0]) - look.f[0] * k, W - 2000 * k, 0);
    const y = !tall ? clamp(H * look.wide[1] - look.f[1] * k, H - 1333 * k, 0) : name === 'home' ? H - 1333 * k : Math.max(H * look.y, ends[name === 'street' ? 'way' : name] - (name === 'bill' ? 745 : name === 'street' ? 440 : 190) * k);
    co!.style.transform = `translate3d(${x}px,${y}px,0) scale(${k})`;
    co!.style.maskImage = tall && y > 0 ? 'linear-gradient(transparent,#000 26%)' : '';
  }

  /** Opens a layer as a circle from a point; `t` 0 is shut, 1 covers the screen. */
  function open(name: string, t: number, x: number, y: number) {
    const { el } = lays[name];
    el.style.visibility = t > 0 ? 'visible' : 'hidden';
    if (t <= 0) return;
    el.style.clipPath = t >= 1 ? 'none' : `circle(${ease(t) * Math.hypot(Math.max(x, W - x), Math.max(y, H - y))}px at ${x}px ${y}px)`;
  }

  /** The friends come to the table and sit down, then the restaurant opens around them. */
  function hero(p: number) {
    const t = ease((p - 0.04) / 0.46), wide = ease((p - 0.6) / 0.24), far = Math.hypot(W, H) / 2;
    const r0 = tall ? Math.min(W * 0.265, H * (H < 700 ? 0.105 : 0.125)) : Math.min(W * 0.142, H * 0.21), r1 = tall ? Math.min(W * 0.31, H * 0.2) : H * 0.27;
    const x = mix(tall ? W * 0.5 : W * 0.735, W / 2, t), y = mix(tall ? H * 0.785 : H * 0.55, H / 2, t), r = mix(r0, r1, t);
    round.style.visibility = wide >= 1 ? 'hidden' : 'visible';
    round.style.transform = `translate3d(${x}px,${y}px,0) rotate(${(1 - t) * -50}deg) scale(${r / 300})`;
    const { el, co } = lays.arrive, grown = wide * wide * (far + 4);
    el.style.visibility = wide > 0 ? 'visible' : 'hidden';
    el.style.clipPath = wide >= 1 ? 'none' : `circle(${grown}px at ${x}px ${y}px)`;
    const k = (tall ? W / 900 : Math.max(W / 2000, H / 1333)) * (1.1 - 0.1 * ease((p - 0.6) / 0.4));
    co!.style.transform = `translate3d(${clamp(W / 2 - 1010 * k, W - 2000 * k, 0)}px,${Math.min(mix(y - 400 * k, tall ? H * 0.44 - 640 * k : clamp(H * 0.46 - 640 * k, H - 1333 * k, 0), wide), tall ? H : Math.max(0, y - grown))}px,0) scale(${k})`;
    co!.style.maskImage = tall ? 'linear-gradient(transparent,#000 20%,#000 78%,transparent)' : '';
    // Each friend leaves in turn, swings a quarter of the way round and stops at the edge of the table.
    seats.forEach((d, i) => {
      const go = ease((p - 0.06 - (3 - i) * 0.04) / 0.38), a = Math.PI * (1.25 + i * 0.5 + go * 0.5), f = mix(r0 * 0.36, r1 * 0.29, go);
      const out = mix(1, 0, go), away = Math.max(mix(0, r1 + f * 0.5, go), grown > r1 ? grown + f * 1.5 : 0);
      const dx = Math.cos(a) * (away + out * r0 * (tall ? 1.98 : 2)), dy = Math.sin(a) * (away + out * r0 * (tall ? 1.85 : 1.62));
      const at = tall && grown <= r1 ? clamp(x + dx, f + 8, W - f - 8) : x + dx;
      d.style.transform = `translate3d(${at}px,${y + dy}px,0) scale(${f / 50})`;
      d.style.visibility = wide >= 1 ? 'hidden' : 'visible';
    });
    $('.how').classList.toggle('on', p > 0.82 && p < 1);
    const hi = $('.hi'), gone = clamp(p / 0.18);
    hi.style.opacity = `${1 - gone}`; hi.style.visibility = gone >= 1 ? 'hidden' : 'visible'; hi.style.transform = `translateY(${-gone * 70}px)`;
  }

  function travel(p: number) {
    for (const r of runs) {
      const t = ease((p - 0.1) / (r.to - 0.1)), at = r.path.getPointAtLength(r.length * t);
      const a = (r.round * Math.PI) / 2 + 0.8, ring = ease((t - 0.8) / 0.2) * (tall ? 84 : 62), big = tall ? 1.7 : 1;
      r.path.style.strokeDashoffset = `${r.length * (1 - t)}`;
      r.face.setAttribute('transform', `translate(${at.x + Math.cos(a) * ring} ${at.y + Math.sin(a) * ring}) scale(${big})`);
    }
  }

  const times: Record<string, [string, number, number]> = { plan: ['Tuesday', 1090, 1102], vote: ['Wednesday', 1072, 1085], way: ['Friday', 1145, 1170], table: ['Friday', 1270, 1282], bill: ['Friday', 1284, 1295], home: ['Friday', 1400, 1428] };
  const order = ['plan', 'vote', 'way', 'table', 'home'];

  function show(id: string) {
    shown = id;
    const kind = kinds.includes(id);
    for (const el of $$('.say,.kind-a')) el.classList.toggle('on', el.id === id);
    $('.kinds').classList.toggle('on', kind);
    const next = root.querySelector<HTMLElement>(`[data-s="${id}"]`);
    if (next && next !== scr) { $$('.phone .scr').forEach((x) => x.classList.remove('on', 'was')); scr?.classList.add('was'); next.classList.add('on'); scr = next; }
    clock.classList.toggle('on', id in times); clock.style.color = kind ? '#1b1640' : '#fff';
    const step = order.indexOf(id === 'bill' ? 'table' : id);
    $$('.clock .dot').forEach((d, i) => d.classList.toggle('on', i <= step));
    night.dataset.n = kind ? 'day' : 'dark'; bar.classList.toggle('day', kind && scrollY + 112 < top + night.offsetHeight);
  }

  /** Tall screens: the phone sits under the words and the photo, cut off by the bottom edge. */
  function low(id: string) {
    const at = { plan: 0.57, vote: 0.57, way: 0.6, table: 0.665, bill: 0.63, home: 0.5 }[id];
    if (!at) return Math.max(H * 0.37, (ends[id] || 0) + 16);
    const gap = id === 'table' ? Math.min(W, H * 0.47) / 1.5 : id === 'bill' ? H * 0.19 : id === 'home' ? 20 : H * 0.17;
    return Math.min(H * 0.76, Math.max(H * at, ends[id] + gap));
  }

  function draw(y: number) {
    let i = scenes.length - 1;
    while (i > 0 && y < scenes[i].from) i--;
    const s = scenes[i], p = (y - s.from) / s.len, here = (id: string) => y - start[id];
    hero(clamp(here('open') / 2.6));
    const px = tall ? W / 2 : W * 0.915 - 170, py = tall ? H * 0.75 : H / 2, wipe = 0.42;
    for (const [name, after] of [['plan', 'way'], ['vote', 'table']] as const) {
      const on = y > start[name] && y < start[after] + 0.5;
      open(name, on ? here(name) / wipe : 0, px, py);
      if (on) place(name, clamp(here(name) / 1.6));
    }
    const way = here('way') / 2.2, onWay = way > 0 && here('table') < 0.5;
    open('way', onWay ? here('way') / wipe : 0, px, py);
    if (onWay) travel(way);
    // Where the four meet, the street opens.
    const m = tall ? { x: ((620 - 200) / 860) * W, y: H / 2 + (430 - 390.5) * (W / 860) } : (() => { const k = Math.max(W / 1440, H / 900); return { x: W / 2 + (620 - 720) * k, y: H / 2 + (430 - 500) * k }; })();
    open('street', onWay ? (way - 0.68) / 0.18 : 0, m.x, m.y);
    if (onWay) place('street', clamp((way - 0.68) / 0.4));
    const onTable = here('table') > 0 && here('bill') < 0.5;
    open('table', onTable ? here('table') / wipe : 0, px, py);
    if (onTable) {
      const w = tall ? Math.min(W, H * 0.47) : Math.min(W * 0.58, (H - 330) * 1.5), k = w / 2000, up = (1 - ease(here('table') / 0.7)) * 120;
      lays.table.co!.style.transform = tall ? `translate3d(${(W - w) / 2}px,${Math.max(H * 0.35, ends.table + 6) + up}px,0) scale(${k})` : `translate3d(${W * 0.06}px,${Math.max(250, H - 1333 * k - 50) + up}px,0) scale(${k})`;
    }
    const onBill = here('bill') > 0 && here('home') < 0.5;
    open('bill', onBill ? here('bill') / wipe : 0, px, py);
    if (onBill) place('bill', clamp(here('bill') / 1.8));
    const onHome = here('home') > 0 && here('any') < 0.7;
    open('home', onHome ? here('home') / wipe : 0, px, py);
    if (onHome) place('home', clamp(here('home') / 1.4));
    open('dawn', here('any') > 0 ? here('any') / 0.5 : 0, W / 2, H * (tall ? 0.82 : 0.6));

    const late = s.id === 'home' && p > 0.5;
    const id = i === 0 || late || (i > 0 && y - s.from < 0.14) ? '' : s.id;
    if (id !== shown && (id || late || i === 0)) show(id);
    $('.safe').classList.toggle('on', late && p > 0.54 && p < 0.985);
    phone.classList.toggle('on', i > 0 && !late && !(s.id === 'any' && id === ''));
    phone.style.setProperty('--py', `${tall ? low(s.id) : (H - 680 * Number(phone.style.getPropertyValue('--s'))) / 2 + 24}px`);
    for (const el of s.at) el.classList.toggle('on', p >= Number(el.dataset.at));
    for (const o of scenes) if (o !== s && o.at.length) for (const el of o.at) el.classList.toggle('on', o.from < s.from);
    for (const c of s.counts) {
      let v = c.runs[0][0];
      for (const [a, b, f, t] of c.runs) if (p >= f) v = mix(a, b, clamp((p - f) / (t - f)));
      c.el.textContent = v.toFixed(c.dp);
    }
    if (s.id === 'vote') { root.querySelector<HTMLElement>('.race')!.style.setProperty('--v', `${ease((p - 0.24) / 0.36)}`); $('[data-s=vote]').classList.toggle('locked', p >= 0.68); }
    if (s.id === 'home') { const q = walk.getPointAtLength(far * ease((p - 0.1) / 0.3)); me.setAttribute('transform', `translate(${q.x} ${q.y})`); }
    const t = id ? times[s.id] : undefined;
    if (t) { const n = Math.round(mix(t[1], t[2], clamp(p))); time.textContent = `${t[0]} ${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`; }
  }

  /** Opens each photo further down while its section rises into view. */
  const photos = $$('.band').map((el) => ({ el, was: -1 }));
  function unfold() {
    for (const x of photos) {
      const r = x.el.getBoundingClientRect();
      if (r.top > H * 1.5 || r.bottom < -H * 0.5) continue;
      const c = Math.round((1 - ease((H * 0.78 - r.top) / (H * 0.74))) * 1000) / 1000;
      if (c !== x.was) { x.was = c; x.el.style.setProperty('--c', `${c}`); }
    }
  }

  // Follow the scroll with a little give, and rest when nothing changes.
  let ticking = false;
  const goal = () => clamp((scrollY - top) / H, 0, end);
  function tick() {
    const g = goal();
    now = now < 0 || Math.abs(g - now) > 2.5 ? g : now + (g - now) * 0.16;
    if (Math.abs(g - now) < 0.0006) now = g;
    draw(now);
    unfold();
    if (now !== g) requestAnimationFrame(tick); else ticking = false;
  }
  const wake = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };

  function jump(id: string, smooth = true) {
    const s = scenes.find((x) => x.id === id);
    if (s) scrollTo({ top: top + (s.from + Math.min(0.5, s.len * 0.55)) * H, behavior: smooth ? 'smooth' : 'instant' });
    return !!s;
  }
  root.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (a && jump(a.hash.slice(1), a.closest('nav') === null)) e.preventDefault();
  });
  // The sections after the night scroll like any page; each one plays when it arrives, and again if the visitor comes back.
  const bands = new IntersectionObserver((list) => {
    for (const x of list) {
      const parts = $$('.words,.case,.scr', x.target);
      if (x.intersectionRatio >= 0.3) parts.forEach((el) => el.classList.add('on'));
      else if (!x.isIntersecting) parts.forEach((el) => el.classList.remove('on'));
    }
  }, { threshold: [0, 0.3] });
  $$('.band').forEach((el) => bands.observe(el));
  const last = $('.last');
  last.classList.add('wait');
  new IntersectionObserver(([x], o) => { if (x.isIntersecting) { last.classList.remove('wait'); o.disconnect(); } }, { threshold: 0.3 }).observe(last);
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', () => { size(); wake(); });
  size(); wake();
  // A direct link to a step: go there once the browser has done its own jump.
  if (location.hash) { const go = () => { const id = location.hash.slice(1); if (!jump(id, false)) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' }); }; go(); addEventListener('load', () => requestAnimationFrame(go)); }
}
