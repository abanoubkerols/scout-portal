import { FormEvent, useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { MessageCircle, Send, ShieldCheck, Wifi, WifiOff } from 'lucide-react';
import { useAuth } from '../contexts/useAuth';

interface SectorChatProps {
  sectorId: string;
  sectorName: string;
}

interface SectorMessage {
  id: string;
  displayName: string;
  role: 'member' | 'leader';
  text: string;
  createdAt: string;
}

interface JoinResponse {
  error?: string;
  messages?: SectorMessage[];
  role?: 'member' | 'leader';
  onlineMembers?: number;
  onlineLeaders?: number;
}

const socketUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export default function SectorChat({ sectorId, sectorName }: SectorChatProps) {
  const { token, user } = useAuth();
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<SectorMessage[]>([]);
  const [onlineMembers, setOnlineMembers] = useState(0);
  const [onlineLeaders, setOnlineLeaders] = useState(0);
  const [connection, setConnection] = useState<'offline' | 'connecting' | 'online'>('offline');
  const [error, setError] = useState('');
  const socketRef = useRef<Socket | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const socket = io(socketUrl, { autoConnect: false, auth: { token } });
    socketRef.current = socket;
    socket.on('connect', () => setConnection('online'));
    socket.on('disconnect', () => setConnection('offline'));
    socket.on('connect_error', (connectError) => {
      setConnection('offline');
      setError(connectError.message || 'تعذر الاتصال بخدمة المحادثة. تحقق من تشغيل API.');
    });
    socket.on('sector-message', (message: SectorMessage) => {
      setMessages((current) => [...current.slice(-49), message]);
    });
    socket.on('sector-presence', (presence: { onlineMembers: number; onlineLeaders: number }) => {
      setOnlineMembers(presence.onlineMembers);
      setOnlineLeaders(presence.onlineLeaders);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [token]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    container?.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  function joinChat(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const socket = socketRef.current;
    if (!socket) return;
    setError('');
    setConnection('connecting');
    socket.connect();
    socket.once('connect', () => {
      socket.emit('join-sector', { sectorId }, (response: JoinResponse) => {
        if (response.error) {
          setError(response.error);
          setConnection('offline');
          socket.disconnect();
          return;
        }
        setMessages(response.messages ?? []);
        setOnlineMembers(response.onlineMembers ?? 0);
        setOnlineLeaders(response.onlineLeaders ?? 0);
        setConnection('online');
      });
    });
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || connection !== 'online') return;
    socketRef.current?.emit('send-sector-message', message, (response: { error?: string }) => {
      if (response?.error) setError(response.error);
      else setError('');
    });
    setDraft('');
  }

  return (
    <section className="grid lg:grid-cols-[minmax(0,1fr)_300px] gap-5" aria-label={`محادثة ${sectorName}`}>
      <div className="border border-gray-200 rounded-2xl bg-white overflow-hidden flex flex-col h-[520px]">
        <header className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center"><MessageCircle size={20} /></span>
            <div>
              <h2 className="font-extrabold text-gray-900">غرفة {sectorName}</h2>
                  <p className="text-xs text-gray-500">{user?.fullName} · {user?.role === 'leader' ? 'قائد' : 'عضو'}</p>
            </div>
          </div>
          <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${connection === 'online' ? 'text-emerald-700' : 'text-gray-500'}`}>
            {connection === 'online' ? <Wifi size={15} /> : <WifiOff size={15} />}
            {connection === 'online' ? 'متصل' : connection === 'connecting' ? 'جارٍ الاتصال' : 'غير متصل'}
          </span>
        </header>

        <div ref={messagesContainerRef} className="flex-1 min-h-0 overflow-y-auto p-5 space-y-3 bg-gray-50/70" aria-live="polite">
          {messages.length === 0 && (
            <div className="h-full min-h-56 flex flex-col items-center justify-center text-center text-gray-500">
              <MessageCircle size={28} className="text-gray-300 mb-3" />
              <p className="font-bold">ابدأوا الحديث في غرفة القسم</p>
              <p className="text-sm mt-1">الرسائل متاحة للأعضاء المتصلين الآن.</p>
            </div>
          )}
          {messages.map((message) => (
            <article key={message.id} className="bg-white border border-gray-100 rounded-xl px-4 py-3 max-w-[90%]">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-sm text-gray-900">{message.displayName}</span>
                {message.role === 'leader' && <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 font-bold"><ShieldCheck size={12} /> قائد موثّق</span>}
                <time className="text-[10px] text-gray-400 mr-auto" dateTime={message.createdAt}>
                  {new Date(message.createdAt).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                </time>
              </div>
              <p className="text-sm text-gray-700 whitespace-pre-wrap break-words">{message.text}</p>
            </article>
          ))}
        </div>

        {connection === 'online' ? (
          <form onSubmit={sendMessage} className="p-3 border-t border-gray-100 flex gap-2">
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={500}
              placeholder="اكتب رسالة للقسم..."
              aria-label="نص الرسالة"
              className="flex-1 min-w-0 px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button type="submit" disabled={!draft.trim()} aria-label="إرسال الرسالة" className="w-12 shrink-0 rounded-xl bg-emerald-700 text-white flex items-center justify-center disabled:opacity-40 hover:bg-emerald-800">
              <Send size={18} />
            </button>
          </form>
        ) : (
          <form onSubmit={joinChat} className="p-4 border-t border-gray-100 flex items-center justify-between gap-3">
            <p className="text-sm text-gray-600">الدخول باسم حسابك المسجل في هذا القطاع.</p>
            <button type="submit" disabled={connection === 'connecting' || !token} className="shrink-0 px-5 py-2.5 rounded-lg bg-emerald-700 text-white font-bold disabled:opacity-50">{connection === 'connecting' ? 'جارٍ الاتصال...' : 'دخول الغرفة'}</button>
          </form>
        )}
      </div>

      <aside className="space-y-4">
        <div className="bg-emerald-950 text-white rounded-2xl p-5">
          <p className="text-emerald-200 text-sm font-bold mb-4">الحضور الآن</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 rounded-xl p-3"><p className="text-2xl font-extrabold">{onlineMembers}</p><p className="text-xs text-emerald-100">أعضاء</p></div>
            <div className="bg-white/10 rounded-xl p-3"><p className="text-2xl font-extrabold">{onlineLeaders}</p><p className="text-xs text-emerald-100">قادة متصلون</p></div>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <h3 className="font-extrabold text-gray-900 mb-2">إرشادات المحادثة</h3>
          <p className="text-sm text-gray-700 leading-relaxed">هذه غرفة جماعية يراها أعضاء القسم المتصلون. لا ترسل معلومات شخصية أو بيانات تواصل خاصة.</p>
          <p className="text-xs text-gray-500 mt-3">يُحتفظ بآخر 50 رسالة مؤقتًا أثناء تشغيل الخدمة.</p>
        </div>
        {error && <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl p-3">{error}</p>}
      </aside>
    </section>
  );
}