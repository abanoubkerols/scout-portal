import ChatMessage from '../models/ChatMessage.js';
import { config } from '../config/env.js';

const rooms = new Map();

function getRoom(sectorId) {
  if (!rooms.has(sectorId)) rooms.set(sectorId, new Map());
  return rooms.get(sectorId);
}

function presenceFor(room) {
  const members = [...room.values()];
  return {
    onlineMembers: members.filter((member) => member.role === 'member').length,
    onlineLeaders: members.filter((member) => member.role === 'leader').length,
  };
}

export function attachSectorChat(io) {
  io.on('connection', (socket) => {
    socket.on('join-sector', async (payload, acknowledge = () => {}) => {
      const respond = typeof acknowledge === 'function' ? acknowledge : () => {};
      const sectorId = typeof payload?.sectorId === 'string' ? payload.sectorId : '';
      const user = socket.data.user;

      if (!config.sectorIds.has(sectorId) || sectorId !== user.sectorId) {
        return respond({ error: 'هذا الحساب غير مصرح له بدخول هذا القطاع.' });
      }

      if (socket.data.sectorId && socket.data.sectorId !== sectorId) {
        const previousRoom = getRoom(socket.data.sectorId);
        previousRoom.delete(socket.id);
        socket.to(socket.data.sectorId).emit('sector-presence', presenceFor(previousRoom));
        socket.leave(socket.data.sectorId);
      }

      try {
        const storedMessages = await ChatMessage.find({ sectorId })
          .sort({ createdAt: -1 })
          .limit(50)
          .lean();
        const messages = storedMessages.reverse().map((message) => ({
          id: message._id.toString(),
          displayName: message.senderName,
          role: message.role,
          text: message.text,
          createdAt: message.createdAt.toISOString(),
        }));
        const room = getRoom(sectorId);
        socket.data.sectorId = sectorId;
        room.set(socket.id, { role: user.role });
        socket.join(sectorId);
        respond({ messages, role: user.role, ...presenceFor(room) });
        io.to(sectorId).emit('sector-presence', presenceFor(room));
      } catch (error) {
        console.error('Could not load chat history:', error.name);
        respond({ error: 'تعذر تحميل سجل المحادثة.' });
      }
    });

    socket.on('send-sector-message', async (text, acknowledge = () => {}) => {
      const respond = typeof acknowledge === 'function' ? acknowledge : () => {};
      const sectorId = socket.data.sectorId;
      const user = socket.data.user;
      const message = typeof text === 'string' ? text.trim() : '';
      const now = Date.now();

      if (!sectorId || sectorId !== user.sectorId) return respond({ error: 'ادخل غرفتك قبل إرسال الرسائل.' });
      if (!message || message.length > 500) return respond({ error: 'الرسالة مطلوبة ويجب ألا تتجاوز 500 حرف.' });
      if (now - (socket.data.lastMessageAt ?? 0) < 700) return respond({ error: 'انتظر قليلًا قبل إرسال رسالة أخرى.' });

      socket.data.lastMessageAt = now;
      try {
        const savedMessage = await ChatMessage.create({
          sectorId,
          senderId: user.id,
          senderName: user.fullName,
          role: user.role,
          text: message,
        });
        const entry = {
          id: savedMessage._id.toString(),
          displayName: savedMessage.senderName,
          role: savedMessage.role,
          text: savedMessage.text,
          createdAt: savedMessage.createdAt.toISOString(),
        };
        io.to(sectorId).emit('sector-message', entry);
        return respond({ ok: true });
      } catch (error) {
        console.error('Could not save chat message:', error.name);
        return respond({ error: 'تعذر حفظ الرسالة. حاول مرة أخرى.' });
      }
    });

    socket.on('disconnect', () => {
      const sectorId = socket.data.sectorId;
      if (!sectorId) return;
      const room = getRoom(sectorId);
      room.delete(socket.id);
      io.to(sectorId).emit('sector-presence', presenceFor(room));
    });
  });
}