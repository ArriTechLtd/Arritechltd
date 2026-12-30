const bar = document.querySelector<HTMLElement>('.bar')!;
const button = bar.querySelector<HTMLButtonElement>('#mb')!;
const parts = [...document.querySelectorAll<HTMLElement>('[data-n]')];

/** On the home page the menu links point to parts of the page: mark the one on screen. */
const jumps = [...bar.querySelectorAll<HTMLAnchorElement>('.l[href^="#"]')].map((link) => ({ link, part: document.querySelector<HTMLElement>(link.hash) }));
function mark() {
  for (const { link, part } of jumps) {
    const r = part?.getBoundingClientRect();
    if (r && r.top <= innerHeight / 2 && r.bottom > innerHeight / 2) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

/** The menu is light over light parts of the page and dark over dark ones. */
function colour() {
  let day = true;
  for (const part of parts) {
    const r = part.getBoundingClientRect();
    if (r.top <= 46 && r.bottom > 46) day = part.dataset.n === 'day';
  }
  bar.classList.toggle('day', day);
  mark();
}
const setOpen = (yes: boolean) => {
  bar.classList.toggle('open', yes);
  button.setAttribute('aria-expanded', String(yes));
};
button.addEventListener('click', () => setOpen(!bar.classList.contains('open')));
bar.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && bar.classList.contains('open')) { setOpen(false); button.focus(); }
});
addEventListener('scroll', colour, { passive: true });
addEventListener('resize', colour);
colour();
