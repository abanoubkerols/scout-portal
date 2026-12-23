import type {
  Profile,
  Event,
  Attendance,
  BadgeDefinition,
  MemberBadge,
  GalleryItem,
  NewsPost,
  Resource,
  Testimonial,
  HallOfFameEntry,
  Leader,
} from '../types';

const isBrowser = typeof window !== 'undefined';

function loadFromStorage<T>(key: string, fallback: T): T {
  if (!isBrowser) return fallback;
  const raw = localStorage.getItem(key);
  return raw ? (JSON.parse(raw) as T) : fallback;
}

function saveToStorage(key: string, value: unknown) {
  if (!isBrowser) return;
  localStorage.setItem(key, JSON.stringify(value));
}

export const profiles: Profile[] = loadFromStorage('scoutAppProfiles', [
  {
    id: 'u-admin',
    full_name: 'محمد إبراهيم',
    role: 'admin',
    age_group: '20+',
    phone: '+201234567890',
    avatar_url: null,
    bio: 'مدير الفريق والمسؤول عن تنظيم الأنشطة.',
    joined_at: '2025-01-01T09:00:00.000Z',
    created_at: '2025-01-01T09:00:00.000Z',
  },
  {
    id: 'u-mohamed',
    full_name: 'محمد السيد',
    role: 'member',
    age_group: '12-15',
    phone: '+201112223334',
    avatar_url: null,
    bio: 'عضو نشط في فريق الكشافة، يحب المغامرات والرحلات.',
    joined_at: '2025-02-15T10:30:00.000Z',
    created_at: '2025-02-15T10:30:00.000Z',
  },
]);

export function persistProfiles() {
  saveToStorage('scoutAppProfiles', profiles);
}

export const newsletterSubscribers: Array<{ email: string; name: string | null; subscribed_at: string }> =
  loadFromStorage('scoutNewsletterSubscribers', []);

export function persistNewsletterSubscribers() {
  saveToStorage('scoutNewsletterSubscribers', newsletterSubscribers);
}

export const events: Event[] = [
  {
    id: 'e-1',
    title: 'مخيم الربيع الكشفي',
    description: 'مخيم ميداني لتطوير المهارات والعمل الجماعي.',
    event_type: 'camp',
    event_date: '2026-06-20',
    event_time: '08:00',
    location: 'القرية الكشفيّة',
    max_participants: 50,
    image_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    is_published: true,
    created_at: '2026-05-28T09:00:00.000Z',
  },
  {
    id: 'e-2',
    title: 'اجتماع التخطيط الشهري',
    description: 'اجتماع مهم مع الأعضاء والمشرفين لوضع الخطة الشهرية.',
    event_type: 'meeting',
    event_date: '2026-06-10',
    event_time: '17:00',
    location: 'قاعة الكنيسة الرئيسية',
    max_participants: 40,
    image_url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    is_published: true,
    created_at: '2026-05-12T12:00:00.000Z',
  },
  {
    id: 'e-3',
    title: 'رحلة الخدمة المجتمعية',
    description: 'زيارة إلى دار أيتام للمشاركة في الأنشطة الخيرية.',
    event_type: 'service',
    event_date: '2026-07-05',
    event_time: null,
    location: 'دار الأيتام بمنطقة الوسطى',
    max_participants: 30,
    image_url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80',
    is_published: true,
    created_at: '2026-05-20T14:00:00.000Z',
  },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g-1',
    title_ar: 'لحظة انطلاق المخيم',
    image_url: 'https://images.unsplash.com/photo-1498499826762-14591b7f2e6b?auto=format&fit=crop&w=1000&q=80',
    category: 'camps',
    caption_ar: 'فريق الكشافة في بداية رحلة التحدي.',
    created_at: '2026-05-15T08:00:00.000Z',
  },
  {
    id: 'g-2',
    title_ar: 'ورشة مهارات البقاء',
    image_url: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1000&q=80',
    category: 'service',
    caption_ar: 'تعلمنا طرق السلامة والبقاء في الطبيعة.',
    created_at: '2026-05-18T10:00:00.000Z',
  },
  {
    id: 'g-3',
    title_ar: 'فريق الممتازين',
    image_url: 'https://images.unsplash.com/photo-1540197227144-8e0c1cec30e4?auto=format&fit=crop&w=1000&q=80',
    category: 'competitions',
    caption_ar: 'فريقي بعد التحدي الرياضي.',
    created_at: '2026-05-22T15:00:00.000Z',
  },
];

export const badgeDefinitions: BadgeDefinition[] = [
  {
    id: 'b-1',
    name: 'Leadership',
    name_ar: 'القيادة',
    description: 'Awarded for organizing a group activity.',
    description_ar: 'تُمنح للشخص الذي نظم نشاطًا جماعيًا بنجاح.',
    icon: '🛡️',
    category: 'leadership',
    points: 30,
    requirements: 'تنظيم نشاط واحد على الأقل ودعم الفريق.',
  },
  {
    id: 'b-2',
    name: 'Outdoor Skills',
    name_ar: 'مهارات خارجية',
    description: 'For demonstrating camping and survival skills.',
    description_ar: 'لإظهار المهارات في التخييم والبقاء في الهواء الطلق.',
    icon: '🏕️',
    category: 'outdoor',
    points: 25,
    requirements: 'إكمال مخيم واحد وخطة طوارئ.',
  },
  {
    id: 'b-3',
    name: 'Service',
    name_ar: 'خدمة',
    description: 'Recognizes community service contributions.',
    description_ar: 'تُمنح لمساهمات الخدمة المجتمعية.',
    icon: '🤝',
    category: 'service',
    points: 20,
    requirements: 'تنفيذ مشروع خدمة 5 ساعات على الأقل.',
  },
];

export const attendanceRecords: Attendance[] = [
  {
    id: 'a-1',
    event_id: 'e-2',
    member_id: 'u-mohamed',
    status: 'present',
    notes: null,
    recorded_at: '2026-06-10T18:00:00.000Z',
  },
  {
    id: 'a-2',
    event_id: 'e-1',
    member_id: 'u-mohamed',
    status: 'absent',
    notes: 'مشروع عائلي',
    recorded_at: '2026-06-20T12:00:00.000Z',
  },
];

export const memberBadges: MemberBadge[] = [
  {
    id: 'mb-1',
    member_id: 'u-mohamed',
    badge_id: 'b-2',
    awarded_at: '2026-06-01T12:00:00.000Z',
  },
];

export const leaders: Leader[] = [
  {
    id: 'l-1',
    full_name: 'اسم الأب الكاهن',
    role_title: 'راعي الخدمة الكشفية',
    section_title: 'الأب الكاهن',
    bio: 'يسدد طريق الخدمة الكشفية ويرعاها روحياً.',
    photo_url: '/images/AbanoubKerols.png',
    phone: null,
    email: null,
    sort_order: 1,
  },
  {
    id: 'l-2',
    full_name: 'اسم مشرف الخدمة',
    role_title: 'مشرف الخدمة الكشفية',
    section_title: 'مشرف الخدمة الكشفية',
    bio: 'يشرف على خطط الأقسام والأنشطة الكشفية.',
    photo_url: '/images/AbanoubKerols.png',
    phone: null,
    email: null,
    sort_order: 2,
  },
  {
    id: 'l-3',
    full_name: 'اسم قائد البراعم',
    role_title: 'قائد البراعم',
    section_title: 'قادة البراعم',
    bio: 'يشرف على تنمية مهارات وفريق مرحلة البراعم.',
    photo_url: '/images/AbanoubKerols.png',
    phone: null,
    email: null,
    sort_order: 3,
  },
  {
    id: 'l-3-2',
    full_name: 'قائد البراعم - 2',
    role_title: 'قائد قسم البراعم',
    section_title: 'قادة البراعم',
    bio: 'قائد تجريبي من قطاع البراعم.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 3.2,
  },
  {
    id: 'l-3-3',
    full_name: 'قائد البراعم - 3',
    role_title: 'قائد قسم البراعم',
    section_title: 'قادة البراعم',
    bio: 'قائد تجريبي من قطاع البراعم.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 3.3,
  },
  {
    id: 'l-3-4',
    full_name: 'قائد البراعم - 4',
    role_title: 'قائد قسم البراعم',
    section_title: 'قادة البراعم',
    bio: 'قائد تجريبي من قطاع البراعم.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 3.4,
  },
  {
    id: 'l-4',
    full_name: 'اسم قائد الأشبال',
    role_title: 'قائد الأشبال',
    section_title: 'قادة الأشبال',
    bio: 'يقود نشاطات مرحلة الأشبال ويطوّر مهاراتها.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 4,
  },
  {
    id: 'l-4-2',
    full_name: 'قائد الأشبال - 2',
    role_title: 'قائد قسم الأشبال',
    section_title: 'قادة الأشبال',
    bio: 'قائد تجريبي من قطاع الأشبال.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 4.2,
  },
  {
    id: 'l-4-3',
    full_name: 'قائد الأشبال - 3',
    role_title: 'قائد قسم الأشبال',
    section_title: 'قادة الأشبال',
    bio: 'قائد تجريبي من قطاع الأشبال.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 4.3,
  },
  {
    id: 'l-5',
    full_name: 'اسم قائد المبتدأ',
    role_title: 'قائد المبتدأ',
    section_title: 'قادة المبتدأ',
    bio: 'يدير برنامج مرحلة المبتدأ ويشجع روح الفريق.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 5,
  },
  {
    id: 'l-5-2',
    full_name: 'قائد المبتدأ - 2',
    role_title: 'قائد قسم المبتدأ',
    section_title: 'قادة المبتدأ',
    bio: 'قائد تجريبي من قطاع المبتدأ.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 5.2,
  },
  {
    id: 'l-5-3',
    full_name: 'قائد المبتدأ - 3',
    role_title: 'قائد قسم المبتدأ',
    section_title: 'قادة المبتدأ',
    bio: 'قائد تجريبي من قطاع المبتدأ.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 5.3,
  },
  {
    id: 'l-6',
    full_name: 'اسم قائد المتقدم',
    role_title: 'قائد المتقدم',
    section_title: 'قادة المتقدم',
    bio: 'يرشد قادة وكشافة مرحلة المتقدم نحو التميز والخدمة.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 6,
  },
  {
    id: 'l-6-2',
    full_name: 'قائد المتقدم - 2',
    role_title: 'قائد قسم المتقدم',
    section_title: 'قادة المتقدم',
    bio: 'قائد تجريبي من قطاع المتقدم.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 6.2,
  },
  {
    id: 'l-6-3',
    full_name: 'قائد المتقدم - 3',
    role_title: 'قائد قسم المتقدم',
    section_title: 'قادة المتقدم',
    bio: 'قائد تجريبي من قطاع المتقدم.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 6.3,
  },
  {
    id: 'l-7',
    full_name: 'اسم قائد الجوالة',
    role_title: 'قائد الجوالة',
    section_title: 'قادة الجوالة',
    bio: 'يخدم مرحلة الجوالة ويطوّر روح القيادة والمبادرة.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 7,
  },
  {
    id: 'l-7-2',
    full_name: 'قائد الجوالة - 2',
    role_title: 'قائد قسم الجوالة',
    section_title: 'قادة الجوالة',
    bio: 'قائد تجريبي من قطاع الجوالة.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 7.2,
  },
  {
    id: 'l-7-3',
    full_name: 'قائد الجوالة - 3',
    role_title: 'قائد قسم الجوالة',
    section_title: 'قادة الجوالة',
    bio: 'قائد تجريبي من قطاع الجوالة.',
    photo_url: '/images/leadership-placeholder.svg',
    phone: null,
    email: null,
    sort_order: 7.3,
  },
];

export const hallOfFameEntries: HallOfFameEntry[] = [
  {
    id: 'h-1',
    member_name: 'بولا',
    award_title: 'Best Scout',
    award_title_ar: 'الكشاف المثالي',
    description_ar: 'لإلتزامه العالي ومشاركته في كل الأنشطة.',
    period: '2025',
    photo_url: null,
  },
  {
    id: 'h-2',
    member_name: 'ميرفت ',
    award_title: 'Community Hero',
    award_title_ar: 'بطل المجتمع',
    description_ar: 'ساهمت في أعمال الخدمة المجتمعية بنشاط.',
    period: '2025',
    photo_url: null,
  },
];

export const resources: Resource[] = [
  {
    id: 'r-1',
    title: 'Scout Handbook',
    title_ar: 'دليل الكشافة',
    description_ar: 'دليل شامل لأنشطة الكشافة وقواعدها.',
    file_url: 'https://example.com/scout-handbook.pdf',
    file_type: 'pdf',
    category: 'handbook',
  },
  {
    id: 'r-2',
    title: 'Safety Guide',
    title_ar: 'دليل السلامة',
    description_ar: 'نصائح وإرشادات للحفاظ على سلامتك أثناء الأنشطة.',
    file_url: 'https://example.com/safety-guide.pdf',
    file_type: 'pdf',
    category: 'safety',
  },
];

export const newsPosts: NewsPost[] = [
  {
    id: 'n-1',
    title: 'Spring Camp Success',
    title_ar: 'نجاح مخيم الربيع',
    excerpt_ar: 'انتهى المخيم بأجواء رائعة ومشاركة واسعة من الأعضاء.',
    cover_image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
    category: 'Events',
    published_at: '2026-06-01T08:00:00.000Z',
  },
  {
    id: 'n-2',
    title: 'New Training Workshop',
    title_ar: 'ورشة تدريب جديدة',
    excerpt_ar: 'ورشة تعلم المهارات القيادية للحضور في نهاية الشهر.',
    cover_image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
    category: 'Workshops',
    published_at: '2026-05-20T09:00:00.000Z',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 't-1',
    name: 'أميرة ',
    role_label: 'ولي أمر',
    content_ar: 'تجربة رائعة وشعرنا بالأمان أثناء مشاركة أطفالنا في الأنشطة.',
    avatar_url: null,
  },
  {
    id: 't-2',
    name: ' ميخائيل',
    role_label: 'عضو',
    content_ar: 'تعلمت الكثير من المهارات الجديدة وكان الجو ممتعًا جدًا.',
    avatar_url: null,
  },
];

export function getProfileByUserId(userId: string) {
  return profiles.find((profile) => profile.id === userId) ?? null;
}

export function subscribeNewsletter(email: string, name: string | null) {
  const exists = newsletterSubscribers.some((subscriber) => subscriber.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return { error: 'هذا البريد مسجّل بالفعل.' };
  }
  newsletterSubscribers.push({ email, name, subscribed_at: new Date().toISOString() });
  persistNewsletterSubscribers();
  return { error: null };
}

export function getPublishedEvents() {
  return events.filter((event) => event.is_published).sort((a, b) => a.event_date.localeCompare(b.event_date));
}

export function getPublishedGalleryItems() {
  return galleryItems.sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export function getPublishedResources() {
  return resources;
}

export function getPublishedNewsPosts() {
  return newsPosts.sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export function getPublishedTestimonials() {
  return testimonials;
}

export function getLeadershipTeam() {
  return leaders.slice().sort((a, b) => a.sort_order - b.sort_order);
}

export function getHallOfFameEntries() {
  return hallOfFameEntries;
}

export function getAttendanceByEvent(eventId: string) {
  return attendanceRecords.filter((attendance) => attendance.event_id === eventId);
}

export function upsertAttendance(
  upserts: Array<{ event_id: string; member_id: string; status: Attendance['status'] }>
) {
  upserts.forEach((next) => {
    const existing = attendanceRecords.find(
      (attendance) => attendance.event_id === next.event_id && attendance.member_id === next.member_id
    );
    if (existing) {
      existing.status = next.status;
      existing.recorded_at = new Date().toISOString();
    } else {
      attendanceRecords.push({
        id: `a-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        event_id: next.event_id,
        member_id: next.member_id,
        status: next.status,
        notes: null,
        recorded_at: new Date().toISOString(),
      });
    }
  });
}

export function getMemberAttendance(memberId: string) {
  return attendanceRecords
    .filter((attendance) => attendance.member_id === memberId)
    .map((attendance) => ({
      ...attendance,
      events: events.find((event) => event.id === attendance.event_id) ?? null,
    }));
}

export function getMemberBadgesForMember(memberId: string) {
  return memberBadges
    .filter((badge) => badge.member_id === memberId)
    .map((badge) => ({
      ...badge,
      badge_definitions: badgeDefinitions.find((definition) => definition.id === badge.badge_id),
    }));
}
