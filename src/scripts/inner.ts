// Inside pages: parts further down come in as the visitor reaches them.
if (!document.documentElement.classList.contains('still')) {
  const parts = [...document.querySelectorAll<HTMLElement>('.body h2, .brow, .points li, .strip li, .cards li, .cta')];
  const watch = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) if (isIntersecting) { target.classList.remove('wait'); watch.unobserve(target); }
  }, { rootMargin: '0px 0px -12% 0px' });
  for (const part of parts) {
    if (part.getBoundingClientRect().top < innerHeight) continue; // already on screen: leave it alone
    const row = part.matches('li') ? [...part.parentElement!.children].indexOf(part) : 0;
    part.style.setProperty('--d', `${(row % 6) * 70}ms`);
    part.classList.add('move', 'wait');
    watch.observe(part);
  }
}
