// src/app/api/contact/route.js
export const runtime = 'nodejs';

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const { name, email, phone, subject, message } = await req.json();

    // Basic validation
    if (!name?.trim() || !email?.trim() || !phone?.toString().trim() || !subject?.trim() || !message?.trim()) {
      return new Response(JSON.stringify({ error: 'All fields are required.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Optionally, enforce that subject must be one of your predefined options:
    const validSubjects = ['General Inquiry', 'Support', 'Sales', 'Other'];
    if (!validSubjects.includes(subject)) {
      return new Response(JSON.stringify({ error: 'Invalid subject option.' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Create record
    const contact = await prisma.contact.create({
      data: {
        name: name.trim(),
        email: email.trim(),
        phone: phone.toString().trim(),
        subject: subject.trim(),
        message: message.trim(),
      },
    });

    return new Response(JSON.stringify({ success: true, contactName: contact.name }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (err) {
    console.error('Contact submission error:', err);
    return new Response(JSON.stringify({ error: 'Server error.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }  
}
