import type { APIRoute } from 'astro';
import { allowed, check, send, type Result } from '../../lib/enquiry';

const fail = (status: number, error: string): Result => ({ ok: false, status, error });

// The last address in the list is the one our own web server added; the rest is what the visitor sent.
const ipOf = (r: Request) => r.headers.get('x-forwarded-for')?.split(',').pop()?.trim() || 'local';

function sameSite(r: Request): boolean {
  // Browsers always send Origin on a cross-site POST. LiteSpeed passes it on twice, joined with a comma, so every one must match.
  const origins = r.headers.get('origin')?.split(',').map((o) => o.trim()) ?? [];
  const hosts = [r.headers.get('host'), 'www.arritechltd.com', 'arritechltd.com'];
  return origins.every((o) => URL.canParse(o) && hosts.includes(new URL(o).host));
}

async function handle(r: Request): Promise<Result> {
  if (!sameSite(r)) return fail(403, 'Please send your message from our own page.');
  if (!/^(application\/x-www-form-urlencoded|multipart\/form-data)/.test(r.headers.get('content-type') ?? '')) return fail(415, 'That is not a form.');
  if (!(Number(r.headers.get('content-length')) <= 64_000)) return fail(413, 'Please make your message shorter.');
  let d: FormData;
  try { d = await r.formData(); } catch { return fail(400, 'Please try again.'); }
  const v = (n: string) => String(d.get(n) ?? '').trim();
  const f = { name: v('name'), company: v('company'), email: v('email'), message: v('message').replace(/\r\n/g, '\n') };

  // People do not see "extra" and need more than two seconds. Say so rather than drop it, in case it is a person.
  const opened = Number(v('opened'));
  if (v('extra') || !opened || Date.now() - opened < 2000) return fail(400, 'Please wait a moment and press Send again, or email info@arritechltd.com.');
  const wrong = check(f);
  if (wrong) return fail(422, wrong);
  if (!allowed(ipOf(r))) return fail(429, 'You have sent several messages already. Please email info@arritechltd.com.');
  return send(f, v('form'));
}

export const POST: APIRoute = async ({ request }) => {
  const result = await handle(request);
  const status = result.ok ? 200 : result.status;
  if (request.headers.get('accept')?.includes('application/json')) return Response.json(result, { status, headers: { 'cache-control': 'no-store' } });
  // Without JavaScript the browser lands here itself.
  if (result.ok) return new Response(null, { status: 303, headers: { location: '/contact?sent=1#contact' } });
  const page = `<!doctype html><html lang="en-GB"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Message not sent</title><body style="font:18px/1.5 sans-serif;max-width:32em;margin:15vh auto;padding:0 20px"><h1>Message not sent</h1><p>${result.error}</p><p>Use your browser's Back button. What you wrote is usually still there.</p>`;
  return new Response(page, { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
};

export const GET: APIRoute = () => new Response(null, { status: 303, headers: { location: '/contact' } });
