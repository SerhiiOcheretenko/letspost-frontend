import { getRedlock } from '@/lib/redis';
import Redlock, { Lock } from 'redlock'; // Import the Lock type

const LOCK_TTL = 5000;

export async function withSessionLock<T>(
  sessionId: string,
  callback: () => Promise<T>,
): Promise<T> {
  const resource = `locks:session:${sessionId}`;

  const redlockClient: Redlock = getRedlock();

  const lock: Lock = await redlockClient.acquire([resource], LOCK_TTL);

  try {
    return await callback();
  } catch (callbackError) {
    console.error('Error during session lock callback:', callbackError);
    throw callbackError;
  } finally {
    try {
      await redlockClient.release(lock);
    } catch (releaseError) {
      console.error('Failed to release session lock:', releaseError);
    }
  }
}
