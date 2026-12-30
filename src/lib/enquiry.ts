// The "Write to us" form. This server checks the message and passes it to the admin at
// arritechltd.co.uk, which keeps it. Nothing is stored here.
import { createHash } from 'node:crypto';

export const limits = { name: 120, company: 120, email: 254, message: 5000 };
export interface Fields { name: string; company: string; email: string; message: string }
export type Result = { ok: true } | { ok: false; status: number; error: string };

const EMAIL = /^[^\s@<>(),;:"[\]\\]+@[^\s@.]+(\.[^\s@.]+)+$/;
const fallback = 'Your message was not sent. Please try again, or email info@arritechltd.com.';

export function check(f: Fields): string | undefined {
  if (!f.name) return 'Please write your name.';
  if (!EMAIL.test(f.email)) return 'Please check your email address.';
  if (!f.message) return 'Please write your message.';
  const long = (Object.keys(limits) as (keyof Fields)[]).find((k) => [...f[k]].length > limits[k]);
  if (long) return `Please make your ${long} shorter.`;
}

// Five messages an hour from one address, kept in memory: the site runs as one process.
const HOUR = 3600_000, PER_HOUR = 5;
const recent = new Map<string, number[]>();
export function allowed(ip: string, now = Date.now()): boolean {
  if (recent.size > 5000) for (const [k, t] of recent) if (now - t[t.length - 1]! > HOUR) recent.delete(k);
  const times = (recent.get(ip) ?? []).filter((t) => now - t < HOUR);
  if (times.length >= PER_HOUR) return false;
  recent.set(ip, [...times, now]);
  return true;
}

export async function send(f: Fields, form: string): Promise<Result> {
  const url = process.env.ENQUIRY_URL, key = process.env.ENQUIRY_KEY;
  if (!url || !key) {
    console.error('enquiry: ENQUIRY_URL or ENQUIRY_KEY is not set');
    return { ok: false, status: 503, error: fallback };
  }
  // The same message from the same page load has the same id, so a retry is not filed twice.
  const submission_id = createHash('sha256').update(JSON.stringify([form, f])).digest('hex');
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify({ submission_id, ...f }),
      signal: AbortSignal.timeout(10_000),
      redirect: 'error',
    });
    if (res.ok) return { ok: true };
    console.error('enquiry: the admin answered', res.status);
    if (res.status === 422) return { ok: false, status: 422, error: 'Please check your name, email address and message.' };
  } catch (e) {
    console.error('enquiry: the admin did not answer:', e instanceof Error ? e.message : e);
  }
  return { ok: false, status: 502, error: fallback };
}
