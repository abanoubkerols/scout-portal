export interface StageLesson {
  id: string;
  title: string;
  description: string;
  duration: string; // e.g., "45 دقيقة"
  icon: string;
  category: string;
}

export interface StageActivity {
  id: string;
  title: string;
  description: string;
  icon: string;
  benefits: string[];
}

export interface ScoutStage {
  id: string;
  icon: string;
  name: string;
  nameEn: string;
  age: string;
  color: string;
  bg: string;
  border: string;
  desc: string;
  features: string[];
  fullDescription: string;
//   lessons: StageLesson[];
  activities: StageActivity[];
  photos: {
    id: string;
    title: string;
    image: string;
    caption: string;
  }[];
  testimonials: {
    name: string;
    role: string;
    message: string;
    avatar: string;
  }[];
  objectives: string[];
  skillsDeveloped: string[];
  programDuration: string;
  meetingSchedule: string;
  driveLink: string;
}

export const scoutStages: ScoutStage[] = [
  {
    id: 'cubs',
    icon: '🌱',
    name: 'براعم',
    nameEn: 'Cub Scouts',
    age: '6 – 9 سنوات',
    color: 'from-green-400 to-emerald-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
    desc: 'مرحلة مخصصة للأطفال الصغار لتعليمهم الأساسيات بلعب ومغامرات ممتعة تناسب أعمارهم.',
    features: ['ألعاب تعليمية', 'قصص إيمانية', 'حرف يدوية', 'رحلات قصيرة'],
    fullDescription: `مرحلة البراعم هي المرحلة الأولى من مراحل الحركة الكشفية. تركز على تنمية الاهتمامات الطبيعية للأطفال الصغار من خلال الألعاب المنظمة والأنشطة الممتعة. يتعلم الأطفال القيم الأساسية مثل الصداقة والتعاون والانضباط من خلال أنشطة تناسب نمائهم.`,
    objectives: [
      'تطوير الشعور بالانتماء والعمل الجماعي',
      'غرس القيم الأخلاقية والدينية',
      'تنمية الحس المراقبة للبيئة',
      'تعلم الآداب والسلوك الحسن',
      'تطوير الثقة بالنفس والجرأة',
    ],
    skillsDeveloped: [
      'مهارات التواصل والاستماع',
      'الانضباط والالتزام',
      'حل النزاعات بين الأقران',
      'المسؤولية تجاه الآخرين',
      'مهارات الملاحظة والاستكشاف',
    ],
    programDuration: 'ثلاث سنوات ',
    meetingSchedule: 'اجتماع أسبوعي مدته ساعة',
    driveLink: 'https://drive.google.com/drive/folders/1CUBS_PLACEHOLDER',
    // lessons: [
    //   {
    //     id: 'lesson-cubs-1',
    //     title: 'تعلم الوعد الكشفي',
    //     description: 'يتعلم البراعم الوعد والقانون الكشفي ومعانيهما العميقة.',
    //     duration: '45 دقيقة',
    //     icon: '📜',
    //     category: 'أساسيات',
    //   },
    //   {
    //     id: 'lesson-cubs-2',
    //     title: 'مهارات الحبال الأساسية',
    //     description: 'تعلم الحبال الأساسية المستخدمة في الأنشطة الكشفية.',
    //     duration: '60 دقيقة',
    //     icon: '🪢',
    //     category: 'مهارات عملية',
    //   },
    //   {
    //     id: 'lesson-cubs-3',
    //     title: 'الملاحة والاتجاهات',
    //     description: 'تعريف الأطفال بالاتجاهات والملاحة البسيطة باستخدام البوصلة.',
    //     duration: '50 دقيقة',
    //     icon: '🧭',
    //     category: 'مهارات خارجية',
    //   },
    //   {
    //     id: 'lesson-cubs-4',
    //     title: 'قصص إيمانية وأخلاقية',
    //     description: 'حكايات قصيرة ومشوقة تركز على القيم الأخلاقية والدينية.',
    //     duration: '40 دقيقة',
    //     icon: '📖',
    //     category: 'قيم',
    //   },
    //   {
    //     id: 'lesson-cubs-5',
    //     title: 'حرف يدوية ممتعة',
    //     description: 'أنشطة يدوية إبداعية مثل الرسم والعقد والنحت البسيط.',
    //     duration: '60 دقيقة',
    //     icon: '🎨',
    //     category: 'إبداع',
    //   },
    // ],
    activities: [
      {
        id: 'activity-cubs-1',
        title: 'ألعاب جماعية',
        description: 'ألعاب مخصصة لتعزيز التعاون والتواصل بين الأطفال.',
        icon: '🎯',
        benefits: ['تعزيز الصداقة', 'تطوير المهارات الحركية', 'اكتساب الثقة'],
      },
      {
        id: 'activity-cubs-2',
        title: 'رحلات قصيرة آمنة',
        description: 'رحلات استكشافية قريبة تمكن الأطفال من الاقتراب من الطبيعة.',
        icon: '🥾',
        benefits: ['الاستكشاف الآمن', 'تقدير الطبيعة', 'بناء الشجاعة'],
      },
      {
        id: 'activity-cubs-3',
        title: 'حفلات وتجمعات',
        description: 'فعاليات اجتماعية ممتعة تعزز الروح المعنوية والعلاقات.',
        icon: '🎉',
        benefits: ['تقوية العلاقات', 'الفرح والمتعة', 'الذكريات الجميلة'],
      },
      {
        id: 'activity-cubs-4',
        title: 'برامج فنية وحرف يدوية',
        description: 'أنشطة إبداعية تشجع التعبير الذاتي والخيال.',
        icon: '✨',
        benefits: ['تطوير الإبداع', 'اكتشاف المواهب', 'الرضا الذاتي'],
      },
    ],
    photos: [
      {
        id: 'photo-cubs-1',
        title: 'الأطفال في نشاط جماعي',
        image: 'https://images.unsplash.com/photo-1503831671405-a8213fad6146?auto=format&fit=crop&w=1000&q=80',
        caption: 'الأطفال يشاركون في لعبة تعاونية ممتعة',
      },
      {
        id: 'photo-cubs-2',
        title: 'حرفة يدوية إبداعية',
        image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80',
        caption: 'الأطفال يعملون على مشاريع فنية مختلفة',
      },
      {
        id: 'photo-cubs-3',
        title: 'رحلة ميدانية قصيرة',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
        caption: 'استكشاف آمن وممتع للطبيعة القريبة',
      },
    ],
    testimonials: [
      {
        name: 'السيدة أم محمد',
        role: 'ولية أمر',
        message: 'لاحظت تحسنًا ملحوظًا في شخصية ابني. أصبح أكثر انفتاحًا وشجاعة وينصت بانتباه.',
        avatar: '👩',
      },
      {
        name: 'مدرسة الفن',
        role: 'مشرفة براعم',
        message: 'الأطفال يتفاعلون بحماس مع جميع الأنشطة. نرى فيهم حب التعلم والاستكشاف.',
        avatar: '👩‍🏫',
      },
    ],
  },
  {
    id: 'lions',
    icon: '🦁',
    name: 'الأشبال والزهرات',
    nameEn: 'Lions & Girls',
    age: '9 – 12 سنة',
    color: 'from-amber-400 to-orange-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    desc: 'مرحلة لبناء روح الفريق والمسؤولية من خلال التحديات والرحلات المثيرة.',
    features: ['روح الفريق', 'مسابقات', 'رحلات ميدانية', 'خدمة المجتمع'],
    fullDescription: `مرحلة الأشبال والزهرات تركز على تطوير روح الفريق والمسؤولية والاستقلالية. يشارك الأعضاء في أنشطة أكثر تحديًا وتنظيمًا، مع إعطائهم فرصًا لتحمل مسؤوليات محددة والمساهمة في القرارات.`,
    objectives: [
      'تطوير روح الفريق والقيادة الناشئة',
      'غرس حب الخدمة المجتمعية',
      'تطوير الاستقلالية والمسؤولية',
      'اكتساب مهارات جديدة وتطوير المواهب',
      'بناء الشخصية القوية والواثقة',
    ],
    skillsDeveloped: [
      'مهارات القيادة الأساسية',
      'الخدمة المجتمعية والعمل التطوعي',
      'مهارات حل المشاكل',
      'إدارة الأزمات والطوارئ',
      'مهارات التنظيم والتخطيط',
    ],
    programDuration: 'ثلاث سنوات',
    meetingSchedule: 'اجتماع أسبوعي مدته ساعة',
    driveLink: 'https://drive.google.com/drive/folders/1LIONS_PLACEHOLDER',
    // lessons: [
    //   {
    //     id: 'lesson-lions-1',
    //     title: 'الإسعافات الأولية الأساسية',
    //     description: 'تعلم مهارات الإسعافات الأولية والتعامل مع الحالات الطارئة.',
    //     duration: '90 دقيقة',
    //     icon: '🏥',
    //     category: 'سلامة',
    //   },
    //   {
    //     id: 'lesson-lions-2',
    //     title: 'الطهي الميداني',
    //     description: 'تعلم طهي الطعام وتحضيره في الحقل بطرق آمنة.',
    //     duration: '90 دقيقة',
    //     icon: '🍳',
    //     category: 'مهارات حقلية',
    //   },
    //   {
    //     id: 'lesson-lions-3',
    //     title: 'مهارات الخيمة والتخييم',
    //     description: 'إقامة الخيام والعيش في الطبيعة بكل أمان وراحة.',
    //     duration: '120 دقيقة',
    //     icon: '⛺',
    //     category: 'مهارات خارجية',
    //   },
    //   {
    //     id: 'lesson-lions-4',
    //     title: 'مهارات الملاحة المتقدمة',
    //     description: 'قراءة الخرائط واستخدام البوصلة وتحديد المسارات.',
    //     duration: '60 دقيقة',
    //     icon: '🗺️',
    //     category: 'مهارات',
    //   },
    //   {
    //     id: 'lesson-lions-5',
    //     title: 'الخدمة المجتمعية والتطوع',
    //     description: 'فهم أهمية العمل التطوعي والمشاركة في مشاريع مجتمعية.',
    //     duration: '60 دقيقة',
    //     icon: '🤲',
    //     category: 'مجتمع',
    //   },
    // ],
    activities: [
      {
        id: 'activity-lions-1',
        title: 'مخيمات ميدانية',
        description: 'مخيمات متعددة الأيام تعلم التخييم والاستقلالية.',
        icon: '🏕️',
        benefits: ['تطوير الاستقلالية', 'بناء الثقة', 'تعلم مهارات عملية'],
      },
      {
        id: 'activity-lions-2',
        title: 'مسابقات فريقية',
        description: 'مسابقات تركز على التعاون وروح الفريق.',
        icon: '🏆',
        benefits: ['روح المنافسة الصحية', 'تعزيز الفريق', 'اكتساب المهارات'],
      },
      {
        id: 'activity-lions-3',
        title: 'مشاريع خدمة المجتمع',
        description: 'مشاريع تطوعية تخدم المجتمع والبيئة.',
        icon: '♻️',
        benefits: ['الشعور بقيمة العطاء', 'فهم المسؤولية الاجتماعية', 'إحداث تأثير إيجابي'],
      },
      {
        id: 'activity-lions-4',
        title: 'ورش تدريبية متخصصة',
        description: 'ورش تدريبية في مجالات مختلفة حسب اهتمام الفريق.',
        icon: '🎓',
        benefits: ['اكتساب خبرات جديدة', 'اكتشاف المواهب', 'التطور المستمر'],
      },
    ],
    photos: [
      {
        id: 'photo-lions-1',
        title: 'مخيم ميداني',
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1000&q=80',
        caption: 'أعضاء الفريق يستمتعون بنشاط مخيم ميداني',
      },
      {
        id: 'photo-lions-2',
        title: 'مسابقة فريقية',
        image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80',
        caption: 'فريق يشارك في مسابقة مثيرة',
      },
      {
        id: 'photo-lions-3',
        title: 'خدمة مجتمعية',
        image: 'https://images.unsplash.com/photo-1532996122724-8f3c2cd83c5d?auto=format&fit=crop&w=1000&q=80',
        caption: 'الفريق يساهم في مشروع خدمة مجتمعي',
      },
    ],
    testimonials: [
      {
        name: 'محمد علي',
        role: 'عضو سابق',
        message: 'الأشبال علموني معنى الصداقة الحقيقية والعمل الفريقي. كانت أجمل سنوات حياتي!',
        avatar: '👦',
      },
      {
        name: 'القائد أحمد',
        role: 'قائد الفريق',
        message: 'يحب الأطفال في هذه المرحلة الاستكشاف والتحديات. نرى فيهم القادة المستقبليين.',
        avatar: '👨‍🏫',
      },
    ],
  },
  {
    id: 'beginners',
    icon: '🎒',
    name: 'المبتدأ والمرشدات',
    nameEn: 'Beginners & Guides',
    age: '12 – 15 سنة',
    color: 'from-blue-400 to-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    desc: 'المرحلة التي تركز على اكتساب المهارات القيادية والاجتماعية داخل المجتمع الكنسي.',
    features: ['مهارات القيادة', 'إسعافات أولية', 'مخيمات', 'تنمية الذات'],
    fullDescription: `مرحلة المبتدأ والمرشدات تركز على تطوير المهارات القيادية والاجتماعية المتقدمة. يأخذ الأعضاء مسؤوليات أكبر في تنظيم الأنشطة وإرشاد الفئات الأصغر سنًا.`,
    objectives: [
      'تطوير المهارات القيادية الفعلية',
      'تعميق الالتزام الروحي والأخلاقي',
      'غرس حب الخدمة والتضحية',
      'تطوير مهارات التواصل والإقناع',
      'بناء شخصية قيادية قوية',
    ],
    skillsDeveloped: [
      'القيادة والتنظيم',
      'مهارات التدريب والتعليم',
      'إدارة المشاريع',
      'الخطابة والتواصل العام',
      'صنع القرار المسؤول',
    ],
    programDuration: 'ثلاث سنوات ',
    meetingSchedule: 'اجتماع أسبوعي مدته ساعة ',
    driveLink: 'https://drive.google.com/drive/folders/1BEGINNERS_PLACEHOLDER',
    // lessons: [
    //   {
    //     id: 'lesson-beginners-1',
    //     title: 'أساسيات القيادة',
    //     description: 'تعلم مبادئ القيادة الفعالة وكيفية توجيه الفريق.',
    //     duration: '120 دقيقة',
    //     icon: '🎯',
    //     category: 'قيادة',
    //   },
    //   {
    //     id: 'lesson-beginners-2',
    //     title: 'الإسعافات الأولية المتقدمة',
    //     description: 'تعميق معرفة الإسعافات الأولية والتعامل مع حالات طوارئ معقدة.',
    //     duration: '150 دقيقة',
    //     icon: '🏥',
    //     category: 'سلامة',
    //   },
    //   {
    //     id: 'lesson-beginners-3',
    //     title: 'التنمية الذاتية والقيم',
    //     description: 'محاضرات عن تطوير الذات والقيم الأخلاقية والروحية.',
    //     duration: '90 دقيقة',
    //     icon: '🌟',
    //     category: 'تطوير الذات',
    //   },
    //   {
    //     id: 'lesson-beginners-4',
    //     title: 'الخطابة والتواصل الفعال',
    //     description: 'تطوير مهارات الكلام العام والتواصل مع الآخرين.',
    //     duration: '90 دقيقة',
    //     icon: '🎤',
    //     category: 'مهارات',
    //   },
    //   {
    //     id: 'lesson-beginners-5',
    //     title: 'إدارة المشاريع والفعاليات',
    //     description: 'تعلم كيفية تخطيط وتنفيذ الفعاليات بنجاح.',
    //     duration: '120 دقيقة',
    //     icon: '📋',
    //     category: 'إدارة',
    //   },
    // ],
    activities: [
      {
        id: 'activity-beginners-1',
        title: 'قيادة الفريق الأصغر',
        description: 'فرص لإرشاد وقيادة أعضاء الفريق الأصغر سنًا.',
        icon: '👥',
        benefits: ['اكتساب خبرة قيادية', 'تطوير الثقة', 'تعلم المسؤولية'],
      },
      {
        id: 'activity-beginners-2',
        title: 'مخيمات متقدمة',
        description: 'مخيمات معقدة وممتعة تطور المهارات المتقدمة.',
        icon: '⛰️',
        benefits: ['بناء الشخصية', 'تطوير المهارات', 'تعزيز الروح المعنوية'],
      },
      {
        id: 'activity-beginners-3',
        title: 'مشاريع خدمة متقدمة',
        description: 'مشاريع خدمة مجتمعية طويلة المدى وذات تأثير حقيقي.',
        icon: '💪',
        benefits: ['إحداث تأثير اجتماعي', 'غرس قيم العطاء', 'بناء الهوية'],
      },
      {
        id: 'activity-beginners-4',
        title: 'ندوات وحلقات نقاش',
        description: 'نقاشات معمقة حول قضايا اجتماعية وروحية.',
        icon: '💬',
        benefits: ['تطوير التفكير النقدي', 'فهم القضايا الاجتماعية', 'بناء الوعي'],
      },
    ],
    photos: [
      {
        id: 'photo-beginners-1',
        title: 'نشاط قيادي',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        caption: 'الفريق يقود نشاطًا جماعيًا',
      },
      {
        id: 'photo-beginners-2',
        title: 'مخيم متقدم',
        image: 'https://images.unsplash.com/photo-1511884642898-4c92249e20b6?auto=format&fit=crop&w=1000&q=80',
        caption: 'تجربة مخيم متقدمة وممتعة',
      },
      {
        id: 'photo-beginners-3',
        title: 'مشروع خدمة',
        image: 'https://images.unsplash.com/photo-1559027615-cd61628aa343?auto=format&fit=crop&w=1000&q=80',
        caption: 'الفريق ينفذ مشروع خدمة مجتمعي',
      },
    ],
    testimonials: [
      {
        name: 'سارة',
        role: 'عضو',
        message: 'هنا تعلمت أنني قادرة على قيادة وتنظيم. حصلت على ثقة بنفسي لم أتخيلها!',
        avatar: '👧',
      },
      {
        name: 'القائد يوسف',
        role: 'قائد مرحلة',
        message: 'في هذه المرحلة، نرى تحولًا حقيقيًا. من المراهقين إلى قادة مسؤولين.',
        avatar: '👨‍💼',
      },
    ],
  },
  {
    id: 'advanced',
    icon: '⭐',
    name: 'المتقدم والرائدات',
    nameEn: 'Advanced & Leaders',
    age: '15 – 18 سنة',
    color: 'from-purple-400 to-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    desc: 'المرحلة المتقدمة للقيادات المقبلة التي تخطط وتنظم الأنشطة وتدعم الأجيال الصغيرة.',
    features: ['تنظيم فعاليات', 'إرشاد صغار', 'تدريب قيادي', 'مشاريع مجتمعية'],
    fullDescription: `مرحلة المتقدم والرائدات هي مرحلة النضج الكشفي. يصبح الأعضاء قادة حقيقيين يساهمون في صنع القرارات ويدربون الأجيال الأصغر ويقودون مشاريع مجتمعية كبرى.`,
    objectives: [
      'تطوير القادة الحقيقيين للمستقبل',
      'غرس القيم العليا والقيادة الخادمة',
      'تطوير مهارات إدارة المشاريع المتقدمة',
      'تعميق المسؤولية الاجتماعية والبيئية',
      'بناء شخصية قيادية متوازنة ومسؤولة',
    ],
    skillsDeveloped: [
      'القيادة الاستراتيجية',
      'إدارة المشاريع المعقدة',
      'التدريب والتطوير الشخصي للآخرين',
      'اتخاذ القرارات الاستراتيجية',
      'التعامل مع الأزمات والمواقف المعقدة',
    ],
    programDuration: 'ثلاث سنوات',
    meetingSchedule: 'اجتماع أسبوعي مدته ',
    driveLink: 'https://drive.google.com/drive/folders/1ADVANCED_PLACEHOLDER',
    // lessons: [
    //   {
    //     id: 'lesson-advanced-1',
    //     title: 'القيادة الاستراتيجية',
    //     description: 'تطوير مهارات القيادة الاستراتيجية والرؤية المستقبلية.',
    //     duration: '150 دقيقة',
    //     icon: '🎯',
    //     category: 'قيادة',
    //   },
    //   {
    //     id: 'lesson-advanced-2',
    //     title: 'إدارة المشاريع الكبرى',
    //     description: 'تعلم إدارة المشاريع المعقدة والرؤية الشاملة.',
    //     duration: '150 دقيقة',
    //     icon: '📊',
    //     category: 'إدارة',
    //   },
    //   {
    //     id: 'lesson-advanced-3',
    //     title: 'التدريب والتطوير الشخصي',
    //     description: 'مهارات تطوير الآخرين والاستثمار في الشباب.',
    //     duration: '120 دقيقة',
    //     icon: '🌱',
    //     category: 'تطوير',
    //   },
    //   {
    //     id: 'lesson-advanced-4',
    //     title: 'الأخلاقيات والقيادة الخادمة',
    //     description: 'دراسة متعمقة للقيم الأخلاقية والقيادة بالتضحية.',
    //     duration: '120 دقيقة',
    //     icon: '💎',
    //     category: 'قيم',
    //   },
    //   {
    //     id: 'lesson-advanced-5',
    //     title: 'إدارة الأزمات والتحديات',
    //     description: 'كيفية التعامل مع الأزمات والحالات الاستثنائية بحكمة.',
    //     duration: '120 دقيقة',
    //     icon: '⚡',
    //     category: 'مهارات',
    //   },
    // ],
    activities: [
      {
        id: 'activity-advanced-1',
        title: 'قيادة البرامج الكاملة',
        description: 'تصميم وتنفيذ برامج كاملة للفريق.',
        icon: '🚀',
        benefits: ['اكتساب خبرة حقيقية', 'تطوير الرؤية', 'قيادة فعلية'],
      },
      {
        id: 'activity-advanced-2',
        title: 'مشاريع مجتمعية طويلة المدى',
        description: 'مشاريع تترك تأثيرًا حقيقيًا في المجتمع والبيئة.',
        icon: '🌍',
        benefits: ['إحداث تغيير حقيقي', 'غرس المسؤولية الاجتماعية', 'قيادة التغيير'],
      },
      {
        id: 'activity-advanced-3',
        title: 'تدريب الفئات الأصغر',
        description: 'مسؤولية تدريب وتطوير الأجيال الأصغر.',
        icon: '👨‍🏫',
        benefits: ['نقل المعرفة', 'تطوير مهارات التدريس', 'ترك إرث'],
      },
      {
        id: 'activity-advanced-4',
        title: 'الرحلات والمعسكرات المتقدمة',
        description: 'رحلات معقدة تطور المهارات والشخصية.',
        icon: '🏔️',
        benefits: ['اختبار الحدود', 'تطوير الصمود', 'خلق قادة حقيقيين'],
      },
    ],
    photos: [
      {
        id: 'photo-advanced-1',
        title: 'قيادة البرامج',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        caption: 'الفريق يقود برنامجًا متقدمًا',
      },
      {
        id: 'photo-advanced-2',
        title: 'مشروع مجتمعي',
        image: 'https://images.unsplash.com/photo-1552457072-5d440c86e603?auto=format&fit=crop&w=1000&q=80',
        caption: 'تنفيذ مشروع خدمة مجتمعي طموح',
      },
      {
        id: 'photo-advanced-3',
        title: 'تدريب الأصغر',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        caption: 'قادة يدربون جيل جديد',
      },
    ],
    testimonials: [
      {
        name: 'مريم',
        role: 'عضو متقدم',
        message: 'هنا تعلمت أن القيادة ليست سلطة بل مسؤولية وخدمة. غيرت هذه المرحلة حياتي!',
        avatar: '👩',
      },
      {
        name: 'د. أحمد',
        role: 'مسؤول المرحلة',
        message: 'نرى القادة المستقبليين يتشكلون هنا. إنهم سيصنعون فرقًا حقيقيًا في العالم.',
        avatar: '👨‍🎓',
      },
    ],
  },
  {
    id: 'rovers',
    icon: '🚩',
    name: 'الجوالة والجوالات',
    nameEn: 'Rovers',
    age: '18+ سنة',
    color: 'from-rose-400 to-red-600',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    desc: 'فريق الشباب الأكبر سنًا المجهز للرحلات والمسؤوليات المجتمعية والعمل الخدمي.',
    features: ['قيادة المجموعات', 'تطوير البرامج', 'رحلات متقدمة', 'تطوع مجتمعي'],
    fullDescription: `مرحلة الجوالة والجوالات هي مرحلة الشباب الناضج. يصبح الأعضاء قادة متمرسين يقودون رحلات معقدة، يطورون برامج الحركة، ويساهمون في صنع سياسات المنظمة.`,
    objectives: [
      'تطوير قادة متخصصين ومتمرسين',
      'غرس الالتزام الدائم بقيم الحركة',
      'تطوير المهارات المتقدمة والمتخصصة',
      'المساهمة الفعالة في صنع السياسات والرؤى',
      'بناء شخصية قيادية مكتملة ومسؤولة',
    ],
    skillsDeveloped: [
      'القيادة المتقدمة والتخصصية',
      'إدارة البرامج والمشاريع الكبرى',
      'التدريب والتطوير المتخصص',
      'الإدارة الاستراتيجية',
      'صنع السياسات والقرارات الكبرى',
    ],
    programDuration: 'مفتوح - حسب التزام الفرد',
    meetingSchedule: 'متغير - حسب المشاريع والرحلات',
    driveLink: 'https://drive.google.com/drive/folders/1ROVERS_PLACEHOLDER',
    // lessons: [
    //   {
    //     id: 'lesson-rovers-1',
    //     title: 'القيادة المتخصصة والمتقدمة',
    //     description: 'تطوير متخصص لمهارات القيادة حسب المجالات المختلفة.',
    //     duration: '180 دقيقة',
    //     icon: '🎯',
    //     category: 'قيادة',
    //   },
    //   {
    //     id: 'lesson-rovers-2',
    //     title: 'إدارة المشاريع المعقدة والضخمة',
    //     description: 'إدارة مشاريع كبرى ذات ميزانيات وفريق واسع.',
    //     duration: '180 دقيقة',
    //     icon: '💼',
    //     category: 'إدارة',
    //   },
    //   {
    //     id: 'lesson-rovers-3',
    //     title: 'صنع السياسات والاستراتيجية',
    //     description: 'المشاركة في صنع سياسات الحركة والمنظمة.',
    //     duration: '150 دقيقة',
    //     icon: '📜',
    //     category: 'استراتيجية',
    //   },
    //   {
    //     id: 'lesson-rovers-4',
    //     title: 'الخبرة المتقدمة والمتخصصة',
    //     description: 'تطوير خبرات متخصصة في مجالات مختلفة.',
    //     duration: '180 دقيقة',
    //     icon: '🔬',
    //     category: 'متخصص',
    //   },
    //   {
    //     id: 'lesson-rovers-5',
    //     title: 'المسؤولية الاجتماعية والعالمية',
    //     description: 'دراسة عميقة للمسؤولية الاجتماعية والبيئية العالمية.',
    //     duration: '150 دقيقة',
    //     icon: '🌐',
    //     category: 'عالمي',
    //   },
    // ],
    activities: [
      {
        id: 'activity-rovers-1',
        title: 'رحلات دولية وعالمية',
        description: 'رحلات خارج البلاد وفرص للعمل الدولي.',
        icon: '✈️',
        benefits: ['توسيع الآفاق', 'التبادل الثقافي', 'قيادة عالمية'],
      },
      {
        id: 'activity-rovers-2',
        title: 'مشاريع مجتمعية ضخمة',
        description: 'مشاريع تغيير حقيقي على مستوى المجتمع.',
        icon: '🏗️',
        benefits: ['إحداث تأثير كبير', 'قيادة التغيير الاجتماعي', 'بناء الإرث'],
      },
      {
        id: 'activity-rovers-3',
        title: 'التطوع والعمل الخيري المتقدم',
        description: 'عمل تطوعي متقدم وقيادة برامج خيرية.',
        icon: '🙌',
        benefits: ['الخدمة الحقيقية', 'غرس قيم التضحية', 'تأثير مباشر'],
      },
      {
        id: 'activity-rovers-4',
        title: 'تطوير وتحديث برامج الحركة',
        description: 'المشاركة الفعلية في تطوير برامج الحركة.',
        icon: '🚀',
        benefits: ['تأثير في المنظمة', 'قيادة التطوير', 'بناء المستقبل'],
      },
    ],
    photos: [
      {
        id: 'photo-rovers-1',
        title: 'رحلة دولية',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
        caption: 'فريق الجوالة في رحلة عالمية',
      },
      {
        id: 'photo-rovers-2',
        title: 'مشروع مجتمعي ضخم',
        image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80',
        caption: 'قيادة مشروع خدمة مجتمعي ضخم',
      },
      {
        id: 'photo-rovers-3',
        title: 'قيادة البرامج',
        image: 'https://images.unsplash.com/photo-1552457072-5d440c86e603?auto=format&fit=crop&w=1000&q=80',
        caption: 'الجوالة يطورون برامج جديدة',
      },
    ],
    testimonials: [
      {
        name: 'ياسين',
        role: 'جوال متقدم',
        message: 'هنا أدركت أن حياتي يمكن أن تترك تأثيرًا دائمًا. الجوالة ليست فقط نشاط، بل طريقة حياة!',
        avatar: '👨',
      },
      {
        name: 'الأب الراعي',
        role: 'مشرف عام',
        message: 'الجوالة هم عمود الحركة. نراهم يقودون بحكمة وتضحية ويلهمون الأجيال الصاعدة.',
        avatar: '👨‍⛪',
      },
    ],
  },
];
