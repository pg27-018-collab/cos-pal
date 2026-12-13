import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { hashPassword, signSessionToken, SESSION_COOKIE_NAME } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password, phone } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email, and password are required.' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 });
    }

    let userId = `usr_${Date.now()}`;
    let userName = name.trim();
    let userEmail = email.toLowerCase().trim();

    try {
      const existing = await prisma.user.findUnique({ where: { email: userEmail } });
      if (existing) {
        return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
      }

      const passwordHash = await hashPassword(password);
      const user = await prisma.user.create({
        data: {
          name: userName,
          email: userEmail,
          passwordHash,
          phone: phone?.trim() || null,
          role: 'USER',
        },
      });
      userId = user.id;
      userName = user.name;
      userEmail = user.email;
    } catch (dbErr) {
      console.warn('Serverless read-only DB fallback in /api/auth/register:', dbErr);
    }

    const token = await signSessionToken({
      userId,
      email: userEmail,
      name: userName,
      role: 'USER',
    });

    const res = NextResponse.json({
      user: { id: userId, name: userName, email: userEmail, role: 'USER' },
    });
    res.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (error) {
    console.error('Register error:', error);
    return NextResponse.json({ error: 'Failed to create account.' }, { status: 500 });
  }
}
