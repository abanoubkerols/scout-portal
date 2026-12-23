import { config } from './env.js';

export function originAllowed(origin) {
  const localDevelopmentOrigin = config.origins.length === 0 && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin ?? '');
  return !origin || config.origins.includes(origin) || localDevelopmentOrigin;
}

export const corsOptions = {
  origin(origin, callback) {
    const allowed = originAllowed(origin);
    callback(allowed ? null : new Error('Origin not allowed'), allowed);
  },
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};