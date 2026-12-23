import { site } from '../data/site';
export const GET = () =>
  new Response(`User-agent: *\nDisallow: /login\nDisallow: /admin\n\nSitemap: ${site.url}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
