import { useState } from 'react';
import { ArrowLeft, Gamepad2, GraduationCap, X } from 'lucide-react';
import { scoutStages } from '../data/stagesData';

interface MemberPortalProps {
  onClose: () => void;
}

const quiz = [
  { question: 'ما أشهر اتجاهات البوصلة؟', answers: ['الشمال والجنوب والشرق والغرب', 'أحمر وأصفر وأزرق'], correct: 0 },
  { question: 'ماذا نفعل عند رؤية طبيعتنا متسخة؟', answers: ['نتركها كما هي', 'نجمع القمامة ونعتني بها'], correct: 1 },
  { question: 'العمل مع فريق يسمى؟', answers: ['عمل فردي', 'عمل جماعي وتعاون'], correct: 1 },
] as const;

export default function MemberPortal({ onClose }: MemberPortalProps) {
  const [selectedId, setSelectedId] = useState(scoutStages[0]?.id ?? '');
  const [quizIndex, setQuizIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const stage = scoutStages.find((item) => item.id === selectedId) ?? scoutStages[0];

  function chooseStage(id: string) {
    setSelectedId(id);
    setQuizIndex(0);
    setScore(0);
    setAnswered(false);
  }

  function answerQuiz(answerIndex: number) {
    if (answered) return;
    if (answerIndex === quiz[quizIndex].correct) setScore((value) => value + 1);
    setAnswered(true);
  }

  function nextQuiz() {
    if (quizIndex < quiz.length - 1) {
      setQuizIndex((value) => value + 1);
      setAnswered(false);
    } else {
      setQuizIndex(0);
      setScore(0);
      setAnswered(false);
    }
  }

  if (!stage) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-slate-950/70 backdrop-blur-sm" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
        <div className={`bg-gradient-to-l ${stage.color} px-5 sm:px-8 py-5 text-white flex items-center justify-between shrink-0`}>
          <div>
            <p className="text-white/75 text-xs font-bold mb-1">بوابة أقسام الكشافة</p>
            <h2 className="text-xl sm:text-2xl font-extrabold">محتوى مناسب لكل مرحلة عمرية</h2>
          </div>
          <button onClick={onClose} className="w-9 h-9 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center" aria-label="إغلاق">
            <X size={18} />
          </button>
        </div>

        <div className="border-b border-gray-100 px-3 sm:px-6 py-3 overflow-x-auto shrink-0">
          <div className="flex gap-2 min-w-max">
            {scoutStages.map((item) => (
              <button
                key={item.id}
                onClick={() => chooseStage(item.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  item.id === selectedId
                    ? `bg-gradient-to-l ${item.color} text-white shadow-md`
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                <span>{item.icon}</span>
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-y-auto p-4 sm:p-6">
          <div className="grid lg:grid-cols-[1.55fr_1fr] gap-5">
            <div>
              <div className={`${stage.bg} border ${stage.border} rounded-3xl p-5 sm:p-7 mb-5`}>
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 shrink-0 rounded-2xl bg-gradient-to-br ${stage.color} text-3xl flex items-center justify-center shadow-lg`}>
                    {stage.icon}
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-gray-500">{stage.age}</span>
                    <h3 className="text-2xl font-extrabold text-gray-900 mt-1">{stage.name}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mt-2">{stage.fullDescription}</p>
                  </div>
                </div>
              </div>

              {stage.id === 'cubs' ? (
                <div className="bg-gradient-to-br from-emerald-700 to-emerald-900 text-white rounded-3xl p-5 sm:p-7">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-amber-300 text-emerald-950 flex items-center justify-center"><Gamepad2 size={22} /></div>
                    <div>
                      <p className="text-emerald-200 text-xs font-bold">تحدي البراعم التعليمي</p>
                      <h4 className="text-xl font-extrabold">لعبة المعرفة 🌟</h4>
                    </div>
                  </div>
                  <div className="bg-white/10 border border-white/15 rounded-2xl p-4 sm:p-5">
                    <div className="flex items-center justify-between text-sm mb-4">
                      <span className="font-bold">السؤال {quizIndex + 1} من {quiz.length}</span>
                      <span className="bg-amber-300 text-emerald-950 px-3 py-1 rounded-full font-extrabold">النقاط: {score}</span>
                    </div>
                    <p className="text-lg font-bold mb-4">{quiz[quizIndex].question}</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {quiz[quizIndex].answers.map((answer, index) => (
                        <button
                          key={answer}
                          onClick={() => answerQuiz(index)}
                          className={`p-3 rounded-xl text-sm font-bold text-right transition-colors ${
                            !answered
                              ? 'bg-white text-emerald-900 hover:bg-amber-100'
                              : index === quiz[quizIndex].correct
                                ? 'bg-amber-300 text-emerald-950'
                                : 'bg-white/10 text-white/70'
                          }`}
                        >
                          {answer}
                        </button>
                      ))}
                    </div>
                    {answered && (
                      <button onClick={nextQuiz} className="mt-4 w-full bg-white text-emerald-800 py-3 rounded-xl font-extrabold">
                        {quizIndex < quiz.length - 1 ? 'السؤال التالي ←' : 'ابدأ التحدي مرة أخرى'}
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-4">
                  {stage.activities.map((activity) => (
                    <div key={activity.id} className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-emerald-300 hover:shadow-md transition-all">
                      <div className="text-3xl mb-3">{activity.icon}</div>
                      <h4 className="font-extrabold text-gray-900 mb-2">{activity.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{activity.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <aside className="space-y-4">
              <div className="bg-white border border-gray-200 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-emerald-700 mb-4">
                  <GraduationCap size={19} />
                  <h4 className="font-extrabold text-gray-900">طريق التعلم</h4>
                </div>
                <div className="space-y-3">
                  {stage.features.map((feature, index) => (
                    <div key={feature} className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-full bg-gradient-to-br ${stage.color} text-white text-sm font-bold flex items-center justify-center shrink-0`}>
                        {index + 1}
                      </span>
                      <span className="text-sm font-bold text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                <h4 className="font-extrabold text-gray-900 mb-2">جدول اللقاءات</h4>
                <p className="text-sm text-gray-600 mb-4">{stage.meetingSchedule}</p>
                <button
                  onClick={() => { onClose(); window.location.hash = `stage/${stage.id}`; }}
                  className={`w-full bg-gradient-to-l ${stage.color} text-white py-3 rounded-xl font-extrabold flex items-center justify-center gap-2`}
                >
                  استكشف المرحلة <ArrowLeft size={16} />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
