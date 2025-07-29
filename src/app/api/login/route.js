import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

/**
 * Utility: Hash a plain-text password using SHA-256
 */
const hashPassword = (input) => {
  return crypto.createHash('sha256').update(input).digest('hex');
};

export async function POST(req) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return new Response(JSON.stringify({ error: 'Email and password are required' }), {
        status: 400,
      });
    }

    // 🔍 Find user by email
    const user = await prisma.adminUser.findUnique({
      where: { email },
    });

    if (!user) {
      return new Response(JSON.stringify({ error: 'User not found' }), { status: 401 });
    }

    // 🔐 Hash input password and compare with stored one
    const inputHashed = hashPassword(password);

    if (inputHashed !== user.password) {
      return new Response(JSON.stringify({ error: 'Incorrect password' }), { status: 401 });
    }

    // ✅ Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // 🌐 Get IP address from request headers
    const ip = req.headers.get('x-forwarded-for') || 'unknown';

    // 💾 Store OTP and IP address
    await prisma.adminUser.update({
      where: { email },
      data: {
        otp,
        ip,
      },
    });

    // 🔧 Send or log OTP (replace with email in production)
    console.log(`🔐 OTP for ${email}: ${otp}`);

    return new Response(JSON.stringify({ step: 'otp-required' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Login error:', error);
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500,
    });
  }
}
