import type { IllustrationKey } from '@/constants/assets';

export type AgeGroupId = '3-5' | '6-8' | '9-12';

export type AgeGroupLabel = '3–5 years' | '6–8 years' | '9–12 years';

export type ParentingTopicId =
  | 'child-behaviour'
  | 'emotional-development'
  | 'islamic-parenting'
  | 'parent-child-communication'
  | 'family-relationships';

export type UrduCategoryId =
  | 'bachon-ki-tarbiyat'
  | 'bachon-ki-nafsiyat'
  | 'islami-tarbiyat'
  | 'walidain-aur-bachay'
  | 'khandani-taaluqat';

export type CommunityCategory =
  | 'Parenting Tips'
  | 'Behaviour'
  | 'School & Habits'
  | 'Bedtime'
  | 'Support';

export type HijriOffset = -1 | 0 | 1;

export interface ChildProfile {
  id: string;
  ageGroup: AgeGroupId;
  nickname?: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  joinedLabel: string;
  city?: string;
}

export interface AppSettings {
  hijriOffset: HijriOffset;
  dailyRemindersEnabled: boolean;
  communityNotificationsEnabled: boolean;
}

export interface Article {
  id: string;
  categoryId: UrduCategoryId;
  categoryUrdu: string;
  titleUrdu: string;
  summaryUrdu: string;
  bodyUrdu: string[];
  practicalTipUrdu: string;
  readMinutes: number;
  ageRangeLabel: string;
  illustration?: IllustrationKey;
  featured?: boolean;
  badgeTone: 'mint' | 'gold' | 'terracotta' | 'lavender';
  relatedArticleIds?: string[];
}

export interface DailyActivity {
  id: string;
  titleUrdu: string;
  previewUrdu: string;
  stepsUrdu: string[];
  reflectionPromptUrdu: string;
  durationMinutes: number;
  ageRangeLabel: string;
  carePoints: number;
  illustration: IllustrationKey;
}

export interface CompletedActivityRecord {
  activityId: string;
  completedAt: string;
  reflectionNote?: string;
  carePointsEarned: number;
}

export interface CommunityComment {
  id: string;
  authorName: string;
  timeAgo: string;
  body: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  isAnonymous: boolean;
  city?: string;
  timeAgo: string;
  category: CommunityCategory;
  body: string;
  likesCount: number;
  comments: CommunityComment[];
}

export interface AppNotification {
  id: string;
  type: 'activity' | 'community' | 'article' | 'reminder';
  title: string;
  body: string;
  timeAgo: string;
  unread: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface WeeklyMoment {
  dayLabel: string;
  value: number; // 0 to 1
  accent: 'green' | 'gold' | 'muted';
}

export interface AchievementBadge {
  id: string;
  title: string;
  icon: 'hearing' | 'menu_book' | 'volunteer_activism';
  tone: 'gold' | 'mint' | 'terracotta';
}
