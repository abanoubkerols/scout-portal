export type Role = 'admin' | 'leader' | 'member' | 'parent';

export interface Profile {
  id: string;
  full_name: string;
  role: Role;
  age_group: string | null;
  phone: string | null;
  avatar_url: string | null;
  bio: string | null;
  joined_at: string;
  created_at: string;
}

export interface Event {
  id: string;
  sector_id?: string | null;
  title: string;
  description: string | null;
  event_type: 'meeting' | 'camp' | 'trip' | 'service' | 'church' | 'other';
  event_date: string;
  event_time: string | null;
  location: string | null;
  max_participants: number | null;
  image_url: string | null;
  is_published: boolean;
  created_at: string;
}

export interface Attendance {
  id: string;
  event_id: string;
  member_id: string;
  status: 'present' | 'absent' | 'excused';
  notes: string | null;
  recorded_at: string;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  name_ar: string;
  description: string | null;
  description_ar: string | null;
  icon: string | null;
  category: string;
  points: number;
  requirements: string | null;
}

export interface MemberBadge {
  id: string;
  member_id: string;
  badge_id: string;
  awarded_at: string;
  badge_definitions?: BadgeDefinition;
}

export interface GalleryItem {
  id: string;
  title_ar: string | null;
  image_url: string;
  category: string;
  caption_ar: string | null;
  created_at: string;
}

export interface NewsPost {
  id: string;
  title: string;
  title_ar: string;
  excerpt_ar: string | null;
  cover_image: string | null;
  category: string;
  published_at: string;
}

export interface Resource {
  id: string;
  title: string;
  title_ar: string;
  description_ar: string | null;
  file_url: string;
  file_type: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role_label: string | null;
  content_ar: string;
  avatar_url: string | null;
}

export interface HallOfFameEntry {
  id: string;
  member_name: string;
  award_title: string;
  award_title_ar: string;
  description_ar: string | null;
  period: string | null;
  photo_url: string | null;
}

export interface Leader {
  id: string;
  full_name: string;
  role_title: string;
  section_title: string;
  bio: string | null;
  photo_url: string | null;
  phone: string | null;
  email: string | null;
  sort_order: number;
}

export interface StageLesson {
  id: string;
  title: string;
  description: string;
  duration: string;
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
  lessons: StageLesson[];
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
}
