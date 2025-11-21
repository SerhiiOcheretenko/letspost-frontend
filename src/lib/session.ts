import { randomBytes } from 'crypto';
import { getRedis } from '@/lib/redis';

const SESSION_TTL = 40 * 24 * 60 * 60;

export interface SessionData {
  sessionId: string;
  accessToken: string;
  refreshToken: string;
}

export async function createSession(data: SessionData): Promise<string> {
  const sessionId = randomBytes(32).toString('hex');
  await getRedis().set(
    `fe:session:${sessionId}`,
    JSON.stringify(data),
    'EX',
    SESSION_TTL,
  );
  return sessionId;
}

export async function getSession(
  sessionId: string,
): Promise<SessionData | null> {
  const data = await getRedis().get(`fe:session:${sessionId}`);
  return data ? JSON.parse(data) : null;
}

export async function updateSession(
  sessionId: string,
  data: SessionData,
): Promise<void> {
  await getRedis().set(
    `fe:session:${sessionId}`,
    JSON.stringify(data),
    'EX',
    SESSION_TTL,
  );
}

export async function deleteSession(sessionId: string): Promise<void> {
  await getRedis().del(`fe:session:${sessionId}`);
}
