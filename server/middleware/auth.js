import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { config } from '../config/env.js';

export function publicUser(user) {
  return {
    id: user._id.toString(),
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    sectorId: user.sectorId,
  };
}

export function createAccessToken(user) {
  return jwt.sign({ sub: user._id.toString() }, config.jwtSecret, { expiresIn: '7d' });
}

export async function findUserFromToken(token) {
  const payload = jwt.verify(token, config.jwtSecret);
  if (typeof payload !== 'object' || typeof payload.sub !== 'string') return null;
  return User.findById(payload.sub);
}

export async function requireAuth(request, response, next) {
  const authorization = request.headers.authorization ?? '';
  const token = authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  if (!token) return response.status(401).json({ error: 'سجّل الدخول أولًا.' });

  try {
    const user = await findUserFromToken(token);
    if (!user) return response.status(401).json({ error: 'الحساب غير موجود أو انتهت الجلسة.' });
    request.user = user;
    return next();
  } catch {
    return response.status(401).json({ error: 'الجلسة غير صالحة أو انتهت. سجّل الدخول مرة أخرى.' });
  }
}