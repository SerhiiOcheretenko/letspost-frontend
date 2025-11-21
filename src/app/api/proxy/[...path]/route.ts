import { NextRequest, NextResponse } from 'next/server';
import {
  getSession,
  updateSession,
  SessionData,
  deleteSession,
} from '@/lib/session';
import { cookies } from 'next/headers';
import { jwtDecode } from 'jwt-decode';
import { withSessionLock } from '@/lib/locks';

function getRequestBody(req: NextRequest): Promise<string | undefined> {
  if (['GET', 'HEAD'].includes(req.method)) return Promise.resolve(undefined);
  return req.text();
}

async function handler(req: NextRequest) {
  const path = req.nextUrl.pathname.replace('/api/proxy', '');
  const backendUrl = `${process.env.NEXT_PUBLIC_API_URL}${path}${req.nextUrl.search}`;

  const cookieStore = await cookies();
  const sessionId = cookieStore.get('sessionId')?.value;
  if (!sessionId) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  let session = await getSession(sessionId);
  if (!session) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const decodedToken: { exp: number } = jwtDecode(session.accessToken);
  const isExpired = Date.now() >= decodedToken.exp * 1000;

  if (isExpired) {
    try {
      await withSessionLock(sessionId, async () => {
        const latestSession = await getSession(sessionId);
        if (!latestSession) throw new Error('Session missing');

        const latestDecoded: { exp: number } = jwtDecode(
          latestSession.accessToken,
        );
        const stillExpired = Date.now() >= latestDecoded.exp * 1000;

        if (!stillExpired) {
          session = latestSession;
          return;
        }

        const refreshRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/v1/auth/refresh`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              refreshToken: latestSession.refreshToken,
              sessionId: latestSession.sessionId,
            }),
          },
        );

        if (!refreshRes.ok) {
          console.error('FAILED REFRESH');
          await deleteSession(sessionId);
          cookieStore.set('sessionId', '', { maxAge: -1, path: '/' });
          throw new Error('Session refresh failed');
        }

        console.log('SUCCESS REFRESH');

        const newTokens: SessionData = await refreshRes.json();
        await updateSession(sessionId, newTokens);
      });

      const refreshed = await getSession(sessionId);
      if (!refreshed) {
        return NextResponse.json(
          { message: 'Session expired' },
          { status: 401 },
        );
      }

      session = refreshed;
    } catch (err) {
      console.error('Refresh error:', err);
      return NextResponse.json({ message: 'Session expired' }, { status: 401 });
    }
  }

  const headers = new Headers(req.headers);
  headers.set('Authorization', `Bearer ${session.accessToken}`);
  headers.delete('cookie');

  const reqBody = await getRequestBody(req);

  const backendRes = await fetch(backendUrl, {
    method: req.method,
    headers,
    body: reqBody,
  });

  return backendRes;
}

export const GET = handler;
export const POST = handler;
export const PUT = handler;
export const DELETE = handler;
export const PATCH = handler;
