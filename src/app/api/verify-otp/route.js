// src/app/api/verify-otp/route.js
export const runtime = 'nodejs';

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req) {
  const { email, otp } = await req.json();

  if (!email || !otp) {
    return new Response(JSON.stringify({ error: 'Missing fields' }), { status: 400 });
  }

  const user = await prisma.adminUser.findUnique({ where: { email } });
  if (!user || user.otp !== otp) {
    return new Response(JSON.stringify({ error: 'Invalid OTP' }), { status: 401 });
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';

  // clear OTP and update IP
  await prisma.adminUser.update({
    where: { email },
    data: { otp: null, ip },
  });

  // set the admin cookie
  const cookie = `admin=${email}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${60 * 60 * 24}`; 
  // 1 day expiration

  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: {
      'Set-Cookie': cookie,
      'Content-Type': 'application/json'
    },
  });
}
