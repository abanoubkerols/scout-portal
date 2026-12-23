import { useState, type FormEvent } from 'react';
import { ArrowLeft, KeyRound, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../contexts/useAuth';

interface SectorAuthProps {
  sectorId: string;
  sectorName: string;
}

export default function SectorAuth({ sectorId, sectorName }: SectorAuthProps) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [role, setRole] = useState<'member' | 'leader'>('member');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register({ fullName, email, password, sectorId, role, inviteCode: role === 'leader' ? inviteCode : undefined });
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'تعذر إكمال الطلب.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="min-h-[65vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-emerald-950 text-white p-6 sm:p-8">
          <p className="text-emerald-200 text-sm font-bold">بوابة {sectorName}</p>
          <h1 className="text-2xl font-extrabold mt-2">{mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب'}</h1>
          <p className="text-emerald-100/80 text-sm mt-2">الحساب مرتبط بقطاع واحد، ولا يمكنه دخول غرف القطاعات الأخرى.</p>
        </div>

        <form onSubmit={submit} className="p-6 sm:p-8 space-y-4">
          {mode === 'register' && (
            <>
              <label className="block text-sm font-bold text-gray-700">
                الاسم الكامل
                <input value={fullName} onChange={(event) => setFullName(event.target.value)} required minLength={2} maxLength={80} autoComplete="name" className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 font-normal focus:outline-none focus:ring-2 focus:ring-emerald-600" />
              </label>
              <fieldset>
                <legend className="text-sm font-bold text-gray-700 mb-2">نوع الحساب</legend>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setRole('member')} className={`rounded-lg border px-3 py-2.5 text-sm font-bold ${role === 'member' ? 'border-emerald-700 bg-emerald-50 text-emerald-800' : 'border-gray-200 text-gray-600'}`}>عضو</button>
                  <button type="button" onClick={() => setRole('leader')} className={`rounded-lg border px-3 py-2.5 text-sm font-bold ${role === 'leader' ? 'border-emerald-700 bg-emerald-50 text-emerald-800' : 'border-gray-200 text-gray-600'}`}>قائد</button>
                </div>
              </fieldset>
              {role === 'leader' && (
                <label className="block text-sm font-bold text-gray-700">
                  كود دعوة القائد لهذا القطاع
                  <span className="relative block mt-1.5">
                    <KeyRound size={16} className="absolute right-3 top-3 text-gray-400" />
                    <input value={inviteCode} onChange={(event) => setInviteCode(event.target.value)} required autoComplete="off" className="w-full rounded-lg border border-gray-300 py-2.5 pr-9 pl-3 font-normal focus:outline-none focus:ring-2 focus:ring-emerald-600" />
                  </span>
                </label>
              )}
            </>
          )}

          <label className="block text-sm font-bold text-gray-700">
            البريد الإلكتروني
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 font-normal focus:outline-none focus:ring-2 focus:ring-emerald-600" />
          </label>
          <label className="block text-sm font-bold text-gray-700">
            كلمة المرور
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={mode === 'register' ? 10 : 1} maxLength={128} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 font-normal focus:outline-none focus:ring-2 focus:ring-emerald-600" />
            {mode === 'register' && <span className="text-xs text-gray-500 font-normal mt-1 block">10 أحرف على الأقل.</span>}
          </label>

          {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}

          <button type="submit" disabled={submitting} className="w-full rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-extrabold py-3 flex items-center justify-center gap-2">
            {mode === 'login' ? <LogIn size={17} /> : <UserPlus size={17} />}
            {submitting ? 'جارٍ التحقق...' : mode === 'login' ? 'دخول القطاع' : 'إنشاء الحساب'}
          </button>

          <button type="button" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }} className="w-full text-sm font-bold text-emerald-800 hover:underline">
            {mode === 'login' ? 'ليس لديك حساب؟ أنشئ حسابًا' : 'لديك حساب بالفعل؟ سجّل الدخول'}
          </button>
          <a href="#groups" className="flex items-center justify-center gap-1 text-sm text-gray-500 hover:text-gray-800"><ArrowLeft size={15} /> العودة للأقسام</a>
        </form>
      </div>
    </section>
  );
}