import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { rateLimit } from 'express-rate-limit';
import User from '../models/User.js';
import { config } from '../config/env.js';
import { createAccessToken, publicUser, requireAuth } from '../middleware/auth.js';

const router = Router();
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'محاولات كثيرة. انتظر قليلًا ثم حاول مرة أخرى.' },
});

router.post('/register', authLimiter, async (request, response) => {
  const fullName = typeof request.body?.fullName === 'string' ? request.body.fullName.trim() : '';
  const email = typeof request.body?.email === 'string' ? request.body.email.trim().toLowerCase() : '';
  const password = typeof request.body?.password === 'string' ? request.body.password : '';
  const sectorId = typeof request.body?.sectorId === 'string' ? request.body.sectorId : '';
  const role = request.body?.role === 'leader' ? 'leader' : 'member';

  if (fullName.length < 2 || fullName.length > 80) {
    return response.status(400).json({ error: 'اكتب الاسم كاملًا (من حرفين إلى 80 حرفًا).' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return response.status(400).json({ error: 'اكتب بريدًا إلكترونيًا صحيحًا.' });
  }
  if (password.length < 10 || Buffer.byteLength(password, 'utf8') > 72) {
    return response.status(400).json({ error: 'كلمة المرور يجب ألا تقل عن 10 أحرف وألا تتجاوز 72 بايت.' });
  }
  if (!config.sectorIds.has(sectorId)) {
    return response.status(400).json({ error: 'اختر قطاعًا صحيحًا.' });
  }

  if (role === 'leader') {
    const inviteCode = config.leaderInvites[sectorId];
    if (!inviteCode || request.body?.inviteCode !== inviteCode) {
      return response.status(403).json({ error: 'كود دعوة القائد غير صحيح أو غير مفعّل لهذا القطاع.' });
    }
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ fullName, email, passwordHash, role, sectorId });
    return response.status(201).json({ token: createAccessToken(user), user: publicUser(user) });
  } catch (error) {
    if (error?.code === 11000) return response.status(409).json({ error: 'هذا البريد مسجّل بالفعل.' });
    console.error('Registration failed:', error.name);
    return response.status(500).json({ error: 'تعذر إنشاء الحساب حاليًا.' });
  }
});

router.post('/login', authLimiter, async (request, response) => {
  const email = typeof request.body?.email === 'string' ? request.body.email.trim().toLowerCase() : '';
  const password = typeof request.body?.password === 'string' ? request.body.password : '';
  if (!email || !password) return response.status(400).json({ error: 'أدخل البريد الإلكتروني وكلمة المرور.' });

  try {
    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return response.status(401).json({ error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' });
    }
    return response.json({ token: createAccessToken(user), user: publicUser(user) });
  } catch (error) {
    console.error('Login failed:', error.name);
    return response.status(500).json({ error: 'تعذر تسجيل الدخول حاليًا.' });
  }
});

router.get('/me', requireAuth, (request, response) => {
  response.json({ user: publicUser(request.user) });
});

export default router;