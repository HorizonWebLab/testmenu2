import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import bcrypt from 'bcryptjs';
import { SignJWT } from 'jose';
import dbConnect from '@/lib/mongodb';
import { Admin } from '@/models/Admin';

// Simple in-memory rate limiting map for login
const rateLimitMap = new Map();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 mins

export async function POST(request: Request) {
  try {
    const ip = request.headers.get('x-forwarded-for') || 'unknown';
    const currentTime = Date.now();
    const rateLimitData = rateLimitMap.get(ip) || { count: 0, startTime: currentTime };
    
    if (currentTime - rateLimitData.startTime > RATE_LIMIT_WINDOW_MS) {
      rateLimitData.count = 1;
      rateLimitData.startTime = currentTime;
    } else {
      rateLimitData.count++;
    }
    rateLimitMap.set(ip, rateLimitData);

    if (rateLimitData.count > RATE_LIMIT_MAX) {
      return NextResponse.json({ error: 'Too many login attempts. Please try again later.' }, { status: 429 });
    }

    const { email, password } = await request.json();

    const sessionSecret = process.env.SESSION_SECRET;

    if (!sessionSecret) {
      console.error('Missing environment variables for authentication.');
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }

    if (email && password) {
      await dbConnect();
      const admin = await Admin.findOne({ email: String(email) });
      
      if (admin) {
        const isValid = await bcrypt.compare(String(password), admin.passwordHash);
        if (isValid) {
          // Sign secure JWT session
        const secret = new TextEncoder().encode(sessionSecret);
        const token = await new SignJWT({ role: 'admin' })
          .setProtectedHeader({ alg: 'HS256' })
          .setIssuedAt()
          .setExpirationTime('7d')
          .sign(secret);

        const cookieStore = await cookies();
        cookieStore.set('admin_session', token, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'lax',
          path: '/',
          maxAge: 60 * 60 * 24 * 7 // 1 week
        });
        
        rateLimitMap.delete(ip); // Clear limit on success
        return NextResponse.json({ success: true }, { status: 200 });
        }
      }
    }

    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
