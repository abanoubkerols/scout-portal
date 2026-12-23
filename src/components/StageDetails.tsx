import { useEffect, useState } from 'react';
import { LogOut } from 'lucide-react';
import { scoutStages } from '../data/stagesData';
import { leaders, getPublishedEvents } from '../data/mockData';
import SectorChat from './SectorChat';

interface StageDetailsProps {
    stageId: string;
    onLogout?: () => void;
}

export default function StageDetails({ stageId, onLogout }: StageDetailsProps) {
    const stage = scoutStages.find((s) => s.id === stageId);
    const [activeTab, setActiveTab] = useState<'overview' | 'lessons' | 'activities' | 'gallery' | 'testimonials' | 'leaders' | 'events' | 'chat'>('overview');

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [stageId]);

    if (!stage) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <p className="text-gray-500 text-lg">المرحلة غير موجودة</p>
            </div>
        );
    }

    const leaderSectionByStage: Record<string, string> = {
        cubs: 'قادة البراعم',
        lions: 'قادة الأشبال',
        beginners: 'قادة المبتدأ',
        advanced: 'قادة المتقدم',
        rovers: 'قادة الجوالة',
    };
    const stageLeaders = leaders.filter((leader) => leader.section_title === leaderSectionByStage[stage.id]);
    const publishedEvents = getPublishedEvents().filter((event) => !event.sector_id || event.sector_id === stage.id);

    return (
        <div className="min-h-screen bg-gray-50" dir="rtl">
            {/* Header */}
            <div className={`bg-gradient-to-l ${stage.color} text-white py-16 px-6`}>
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-start justify-between mb-8">
                        <div>
                            <div className="text-6xl mb-4">{stage.icon}</div>
                            <h1 className="text-5xl font-extrabold mb-2">{stage.name}</h1>
                            <p className="text-xl font-light opacity-90">{stage.nameEn}</p>
                        </div>
                        <div className="text-right flex flex-col items-end">
                            <div className="bg-white/20 px-6 py-3 rounded-full font-bold text-lg backdrop-blur">
                                {stage.age}
                            </div>
                            <button
                                onClick={() => {
                                    window.location.hash = '#groups';
                                }}
                                className="mt-4 self-start bg-white/90 text-gray-900 text-sm font-bold px-4 py-2 rounded-full shadow-sm hover:bg-white transition"
                            >
                                ← العودة للمجموعات
                            </button>
                            {onLogout && (
                                <button onClick={onLogout} className="mt-2 self-start inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white text-sm font-bold px-4 py-2 rounded-full transition">
                                    تسجيل الخروج <LogOut size={15} />
                                </button>
                            )}
                        </div>
                    </div>
                    <p className="text-lg opacity-95">{stage.fullDescription}</p>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="flex gap-6 overflow-x-auto">
                        {(['overview', 'lessons', 'activities', 'gallery', 'testimonials', 'leaders', 'events', 'chat'] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`py-2  font-bold transition-colors border-b-2 ${activeTab === tab
                                        ? `border-emerald-500 text-emerald-600`
                                        : 'border-transparent text-gray-600 hover:text-gray-900'
                                    }`}
                            >
                                {tab === 'overview' && 'نظرة عامة'}
                                {tab === 'lessons' && 'الدروس'}
                                {tab === 'activities' && 'الأنشطة'}
                                {tab === 'gallery' && 'الصور'}
                                {tab === 'testimonials' && 'التجارب'}
                                {tab === 'leaders' && 'القادة'}
                                {tab === 'events' && 'الفعاليات'}
                                {tab === 'chat' && 'تواصل مباشر'}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-16">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                    <div className="space-y-12">
                        {/* Objectives and Skills */}
                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h2 className="text-3xl font-extrabold text-gray-900 mb-6 flex items-center">
                                    <span className="text-4xl mr-3">🎯</span>
                                    الأهداف
                                </h2>
                                <ul className="space-y-3">
                                    {stage.objectives.map((obj, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <span className="text-emerald-500 font-bold ml-3">✓</span>
                                            <span className="text-gray-700">{obj}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div>
                                <h2 className="text-3xl font-extrabold text-gray-900 mb-6 flex items-center">
                                    <span className="text-4xl mr-3">⭐</span>
                                    المهارات المكتسبة
                                </h2>
                                <ul className="space-y-3">
                                    {stage.skillsDeveloped.map((skill, idx) => (
                                        <li key={idx} className="flex items-start">
                                            <span className="text-amber-500 font-bold ml-3">♦</span>
                                            <span className="text-gray-700">{skill}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* Program Details */}
                        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-2xl p-8 border border-gray-200">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">مدة البرنامج</h3>
                                <p className="text-gray-600 flex items-center">
                                    <span className="text-2xl mr-3">⏱️</span>
                                    {stage.programDuration}
                                </p>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">جدول الاجتماعات</h3>
                                <p className="text-gray-600 flex items-center">
                                    <span className="text-2xl mr-3">📅</span>
                                    {stage.meetingSchedule}
                                </p>
                            </div>
                        </div>

                        {/* Features */}
                        <div>
                            <h2 className="text-3xl font-extrabold text-gray-900 mb-8">المميزات الرئيسية</h2>
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {stage.features.map((feature, idx) => (
                                    <div
                                        key={idx}
                                        className={`${stage.bg} border ${stage.border} rounded-xl p-6 text-center hover:shadow-lg transition-shadow`}
                                    >
                                        <p className="font-bold text-gray-900">{feature}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Lessons Tab */}
                {activeTab === 'lessons' && (
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">الدروس على Drive</h2>
                        <div className={`bg-white border ${stage.border} rounded-2xl p-10 shadow-sm`}>
                            <p className="text-gray-700 mb-6">
                                اضغط على الرابط التالي لفتح محتوى الدروس الخاص بمرحلة {stage.name} في Google Drive.
                            </p>
                            <a
                                href={stage.driveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-full transition"
                            >
                                فتح الدروس في Drive
                            </a>
                        </div>
                    </div>
                )}

                {/* Activities Tab */}
                {activeTab === 'activities' && (
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">الأنشطة والبرامج</h2>
                        <div className="space-y-6">
                            {stage.activities.map((activity) => (
                                <div key={activity.id} className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                                    <div className="flex items-start gap-6">
                                        <div className="text-5xl">{activity.icon}</div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold text-gray-900 mb-2">{activity.title}</h3>
                                            <p className="text-gray-600 mb-4">{activity.description}</p>
                                            <div>
                                                <h4 className="font-semibold text-gray-900 mb-2">الفوائد:</h4>
                                                <ul className="flex flex-wrap gap-2">
                                                    {activity.benefits.map((benefit, idx) => (
                                                        <li
                                                            key={idx}
                                                            className={`bg-gradient-to-r ${stage.color} text-white px-4 py-2 rounded-full text-sm font-medium`}
                                                        >
                                                            {benefit}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Gallery Tab */}
                {activeTab === 'gallery' && (
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">معرض الصور</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {stage.photos.map((photo) => (
                                <div key={photo.id} className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow">
                                    <div className="relative overflow-hidden h-64">
                                        <img
                                            src={photo.image}
                                            alt={photo.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className={`bg-gradient-to-b ${stage.color} text-white p-6`}>
                                        <h3 className="text-lg font-bold mb-2">{photo.title}</h3>
                                        <p className="text-sm opacity-90">{photo.caption}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Testimonials Tab */}
                {activeTab === 'testimonials' && (
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">تجارب الأعضاء</h2>
                        <div className="grid md:grid-cols-2 gap-8">
                            {stage.testimonials.map((testimonial, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow"
                                >
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-3xl">
                                            {testimonial.avatar}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                                            <p className="text-sm text-gray-500">{testimonial.role}</p>
                                        </div>
                                    </div>
                                    <p className="text-gray-700 italic leading-relaxed">"{testimonial.message}"</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'leaders' && (
                    <section>
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">قادة {stage.name}</h2>
                        {stageLeaders.length ? (
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {stageLeaders.map((leader) => (
                                    <article key={leader.id} className="bg-white border border-gray-200 rounded-2xl p-6">
                                        <img src={leader.photo_url || '/images/leadership-placeholder.svg'} alt="" className="w-16 h-16 rounded-full object-cover mb-4" />
                                        <h3 className="font-extrabold text-gray-900">{leader.full_name}</h3>
                                        <p className="text-sm text-emerald-700 font-bold mt-1">{leader.role_title}</p>
                                        {leader.bio && <p className="text-sm text-gray-600 mt-3">{leader.bio}</p>}
                                        {leader.email && <a className="text-sm text-blue-700 underline mt-3 inline-block" href={`mailto:${leader.email}`}>تواصل بالبريد</a>}
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <p className="bg-white border border-gray-200 rounded-xl p-5 text-gray-600">لم تتم إضافة بيانات قادة هذا القسم بعد.</p>
                        )}
                    </section>
                )}

                {activeTab === 'events' && (
                    <section>
                        <h2 className="text-3xl font-extrabold text-gray-900 mb-8">فعاليات الكشافة</h2>
                        {publishedEvents.length ? (
                            <div className="space-y-4">
                                {publishedEvents.map((event) => (
                                    <article key={event.id} className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                                        <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-extrabold">{new Date(event.event_date).getDate()}</div>
                                        <div className="flex-1">
                                            <h3 className="font-extrabold text-gray-900">{event.title}</h3>
                                            {event.description && <p className="text-sm text-gray-600 mt-1">{event.description}</p>}
                                        </div>
                                        <p className="text-sm text-gray-500">{new Date(event.event_date).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' })}{event.event_time ? ` · ${event.event_time.slice(0, 5)}` : ''}</p>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <p className="bg-white border border-gray-200 rounded-xl p-5 text-gray-600">لا توجد فعاليات منشورة حاليًا.</p>
                        )}
                    </section>
                )}

                {activeTab === 'chat' && <SectorChat sectorId={stage.id} sectorName={stage.name} />}
            </div>

            {/* Call to Action */}
            {/* <div className={`bg-gradient-to-r ${stage.color} text-white py-16 px-6 mt-12`}>
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-extrabold mb-4">هل أنت مستعد للانضمام؟</h2>
                    <p className="text-lg opacity-90 mb-8">{stage.desc}</p>
                    <button className="bg-white text-gray-900 font-bold py-4 px-10 rounded-full hover:bg-gray-100 transition-colors text-lg">
                                 تسجيل الاهتمام
                        
                    </button>
                </div>
            </div> */}
        </div>
    );
}
