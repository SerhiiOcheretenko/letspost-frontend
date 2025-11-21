import { NextResponse } from 'next/server';
import { deleteSession } from '@/lib/session';
import { cookies } from 'next/headers';

export async function POST() {
  const sessionId = (await cookies()).get('sessionId')?.value;
  if (sessionId) {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      });
    } catch (err: unknown) {
      console.error('Logout backend call failed', err);
    }

    await deleteSession(sessionId);
  }
  (await cookies()).set('sessionId', '', { maxAge: -1, path: '/' });
  return NextResponse.json({ success: true });
}
