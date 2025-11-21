import Redis from 'ioredis';
import Redlock from 'redlock';

let redis: Redis | null = null;
let redlock: Redlock | null = null;

export function getRedis(): Redis {
  if (!redis) {
    if (!process.env.REDIS_URL) {
      throw new Error('REDIS_URL environment variable is required');
    }
    redis = new Redis(process.env.REDIS_URL);
  }
  return redis;
}

export function getRedlock(): Redlock {
  if (!redlock) {
    const redisClient = getRedis() as unknown as Redlock.CompatibleRedisClient;
    redlock = new Redlock([redisClient], {
      retryCount: 10,
      retryDelay: 200,
    });
  }
  return redlock;
}
