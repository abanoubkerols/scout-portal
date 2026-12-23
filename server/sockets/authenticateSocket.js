import { findUserFromToken, publicUser } from '../middleware/auth.js';

export async function authenticateSocket(socket, next) {
  try {
    const token = socket.handshake.auth?.token;
    if (typeof token !== 'string' || !token) return next(new Error('سجّل الدخول لاستخدام المحادثة.'));
    const user = await findUserFromToken(token);
    if (!user) return next(new Error('الحساب غير موجود.'));
    socket.data.user = publicUser(user);
    return next();
  } catch {
    return next(new Error('الجلسة غير صالحة أو انتهت. سجّل الدخول مرة أخرى.'));
  }
}