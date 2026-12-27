import type {
  AchievementBadge,
  AgeGroupId,
  AppNotification,
  AppSettings,
  Article,
  ChildProfile,
  CommunityCategory,
  CommunityPost,
  CompletedActivityRecord,
  DailyActivity,
  FaqItem,
  ParentingTopicId,
  UrduCategoryId,
  UserProfile,
  WeeklyMoment,
} from '@/types';

export interface AgeGroupOption {
  id: AgeGroupId;
  label: string;
  subtitle: string;
  icon: 'toys' | 'menu_book' | 'diversity_3';
  tone: 'gold' | 'lavender' | 'terracotta';
}

export interface ParentingTopicOption {
  id: ParentingTopicId;
  label: string;
  icon: 'psychology' | 'favorite_border' | 'auto_awesome' | 'forum' | 'family_restroom';
  tone: 'mint' | 'terracotta' | 'gold' | 'lavender';
}

export interface UrduCategoryOption {
  id: UrduCategoryId | 'all';
  labelUrdu: string;
}

export const AGE_GROUP_OPTIONS: AgeGroupOption[] = [
  {
    id: '3-5',
    label: '3–5 years',
    subtitle: 'Early curiosity & play',
    icon: 'toys',
    tone: 'gold',
  },
  {
    id: '6-8',
    label: '6–8 years',
    subtitle: 'School habits & confidence',
    icon: 'menu_book',
    tone: 'lavender',
  },
  {
    id: '9-12',
    label: '9–12 years',
    subtitle: 'Independence & emotions',
    icon: 'diversity_3',
    tone: 'terracotta',
  },
];

export const PARENTING_TOPICS: ParentingTopicOption[] = [
  {
    id: 'child-behaviour',
    label: 'Child Behaviour',
    icon: 'psychology',
    tone: 'mint',
  },
  {
    id: 'emotional-development',
    label: 'Emotional Development',
    icon: 'favorite_border',
    tone: 'terracotta',
  },
  {
    id: 'islamic-parenting',
    label: 'Islamic Parenting',
    icon: 'auto_awesome',
    tone: 'mint',
  },
  {
    id: 'parent-child-communication',
    label: 'Parent-Child Communication',
    icon: 'forum',
    tone: 'gold',
  },
  {
    id: 'family-relationships',
    label: 'Family Relationships',
    icon: 'family_restroom',
    tone: 'lavender',
  },
];

export const URDU_CATEGORIES: UrduCategoryOption[] = [
  { id: 'bachon-ki-tarbiyat', labelUrdu: 'بچوں کی تربیت' },
  { id: 'bachon-ki-nafsiyat', labelUrdu: 'بچوں کی نفسیات' },
  { id: 'islami-tarbiyat', labelUrdu: 'اسلامی تربیت' },
  { id: 'walidain-aur-bachay', labelUrdu: 'والدین اور بچے' },
  { id: 'khandani-taaluqat', labelUrdu: 'خاندانی تعلقات' },
];

export const COMMUNITY_CATEGORIES: CommunityCategory[] = [
  'Parenting Tips',
  'Behaviour',
  'School & Habits',
  'Bedtime',
  'Support',
];

export const DEFAULT_USER: UserProfile = {
  fullName: 'Ayesha Siddiqui',
  email: 'ayesha.siddiqui@example.com',
  joinedLabel: 'Joined October 2026',
  city: 'Lahore',
};

export const DEFAULT_SETTINGS: AppSettings = {
  hijriOffset: 0,
  dailyRemindersEnabled: true,
  communityNotificationsEnabled: true,
};

export const MOCK_CHILD_PROFILES: ChildProfile[] = [
  {
    id: 'child-1',
    ageGroup: '3-5',
    nickname: 'Little Star',
  },
  {
    id: 'child-2',
    ageGroup: '6-8',
  },
];

export const MOCK_ARTICLES: Article[] = [
  {
    id: 'article-listening',
    categoryId: 'islami-tarbiyat',
    categoryUrdu: 'اسلامی تربیت',
    titleUrdu: 'بچوں کی بات توجہ سے سنیں',
    summaryUrdu:
      'نبی کریم صلی اللہ علیہ وسلم کی سنت کے مطابق بچوں کی جذباتی ضروریات کو محبت سے سمجھنے کے آسان طریقے۔',
    bodyUrdu: [
      'گھر کے روزمرہ کاموں کے دوران جب بچہ آپ سے کوئی بات کہنے آئے تو چند لمحوں کے لیے رک جانا بہت بڑا فرق ڈال سکتا ہے۔ ہمارے پیارے نبی صلی اللہ علیہ وسلم کی سیرت ہمیں سکھاتی ہے کہ بچوں کی بات پوری شفقت اور توجہ سے سنی جائے۔',
      'جب آپ بچے کے قد کے برابر جھک کر اور مسکرا کر اس کی بات سنتی ہیں، تو بچہ خود کو محفوظ اور بااعتماد محسوس کرتا ہے۔ یہی چھوٹی عادت گھر میں سکون اور مضبوط رشتے کی بنیاد بنتی ہے۔',
    ],
    practicalTipUrdu:
      'آج کا عملی مشورہ: بچے کی بات مکمل ہونے سے پہلے نصیحت نہ کریں، بلکہ پہلے دعا اور صبر کے ساتھ اسے تسلی سے سنیں۔',
    readMinutes: 4,
    ageRangeLabel: 'Ages 3–12',
    illustration: 'articleListening',
    featured: true,
    badgeTone: 'mint',
    relatedArticleIds: ['article-anger', 'article-truthfulness'],
  },
  {
    id: 'article-anger',
    categoryId: 'bachon-ki-nafsiyat',
    categoryUrdu: 'بچوں کی نفسیات',
    titleUrdu: 'غصے کے وقت بچے کو کیسے سنبھالیں',
    summaryUrdu:
      'بچوں کے شدید جذبات کو پیار اور صبر کے ساتھ پرسکون کرنے کی عملی رہنمائی۔',
    bodyUrdu: [
      'چھوٹے بچے اکثر اپنے غصے یا مایوسی کو الفاظ میں بیان نہیں کر پاتے، اس لیے وہ رونے یا ضد کرنے کا سہارا لیتے ہیں۔ ایسے وقت میں اگر ماں خود پرسکون رہے تو بچہ بھی آہستہ آہستہ سنبھلنے لگتا ہے۔',
      'بچے کو پہلے محبت سے اپنے پاس بٹھائیں اور اس کے احساس کا نام لیں، مثلاً یہ کہ میں سمجھ سکتی ہوں تم اس وقت پریشان ہو۔ جب دل ٹھنڈا ہو جائے تو نرمی سے درست رویہ سکھائیں۔',
    ],
    practicalTipUrdu:
      'آج کا عملی مشورہ: غصے کے لمحے میں بچے کو فوراً ڈانٹنے کے بجائے ایک لمبا سانس لیں اور پانی پینے کا وقفہ دیں۔',
    readMinutes: 5,
    ageRangeLabel: 'Ages 3–8',
    badgeTone: 'terracotta',
    relatedArticleIds: ['article-listening', 'article-screen-habits'],
  },
  {
    id: 'article-truthfulness',
    categoryId: 'islami-tarbiyat',
    categoryUrdu: 'اسلامی تربیت',
    titleUrdu: 'بچوں میں سچ بولنے کی عادت ڈالنا',
    summaryUrdu:
      'خوف کے بجائے اعتماد اور محبت کے ذریعے بچوں کو سچائی سکھائیں۔',
    bodyUrdu: [
      'بچے زیادہ تر اس وقت جھوٹ بولتے ہیں جب انہیں ڈانٹ یا سخت ردِ عمل کا خوف ہو۔ اگر بچے کو یہ یقین ہو کہ سچ بولنے پر اس کی بات پیار سے سنی جائے گی تو اس میں اعتماد پیدا ہوتا ہے۔',
      'سچائی کی اہمیت سکھانے کے لیے روزمرہ زندگی میں خود بھی اس کا عملی نمونہ بنیں اور جب بچہ مشکل بات سچائی سے بتائے تو اس کی ہمت کی تعریف کریں۔',
    ],
    practicalTipUrdu:
      'آج کا عملی مشورہ: جب بچہ اپنی غلطی مان لے تو فوراً غصہ کرنے کے بجائے پہلے سچ بولنے پر اس کا شکریہ ادا کریں۔',
    readMinutes: 6,
    ageRangeLabel: 'Ages 6–12',
    badgeTone: 'lavender',
    relatedArticleIds: ['article-listening', 'article-anger'],
  },
  {
    id: 'article-screen-habits',
    categoryId: 'walidain-aur-bachay',
    categoryUrdu: 'والدین اور بچے',
    titleUrdu: 'سونے سے پہلے پرسکون ماحول بنانا',
    summaryUrdu:
      'رات کے وقت اسکرین کم کر کے کہانیوں اور دعا کے ساتھ بچوں کی اچھی نیند کا اہتمام۔',
    bodyUrdu: [
      'رات کو سونے سے پہلے کا آدھا گھنٹہ بچے کے دل اور دماغ کو سکون دینے کے لیے نہایت قیمتی ہے۔ تیز روشنی اور موبائل اسکرین بچے کی نیند کو متاثر کر سکتی ہیں۔',
      'اگر آپ ہر رات ہلکی روشنی میں ایک مختصر اردو کہانی سنائیں اور آخر میں سونے کی دعا مل کر پڑھیں تو یہ عادت بچے کے لیے محبت بھری یادگار بن جاتی ہے۔',
    ],
    practicalTipUrdu:
      'آج کا عملی مشورہ: آج رات سونے سے پہلے بچے سے دن کی تین اچھی باتیں پوچھیں جن پر وہ شکر گزار ہے۔',
    readMinutes: 4,
    ageRangeLabel: 'Ages 3–12',
    badgeTone: 'gold',
    relatedArticleIds: ['article-listening', 'article-anger'],
  },
];

export const MOCK_ACTIVITIES: DailyActivity[] = [
  {
    id: 'activity-ten-minutes',
    titleUrdu: 'آج اپنے بچے کے ساتھ دس منٹ گزاریں',
    previewUrdu:
      'موبائل فون الگ رکھ کر بچے کے پسندیدہ کھیل میں دلچسپی لیں اور آخر میں شکر کی چھوٹی سی دعا سکھائیں۔',
    stepsUrdu: [
      '۱۔ اپنا موبائل فون کسی دوسرے کمرے میں رکھ دیں تاکہ پورا دھیان بچے پر رہے۔',
      '۲۔ بچے سے پوچھیں کہ وہ اس وقت کون سا کھیل کھیلنا یا نبیوں کا کون سا قصہ سننا چاہتا ہے۔',
      '۳۔ کھیل کے دوران بچے کی تعریف کریں اور آخر میں شکر کی دعا سکھا کر پیار سے سر پر ہاتھ پھیریں۔',
    ],
    reflectionPromptUrdu: 'آج کے دس منٹ میں آپ کے بچے کو کون سی بات سب سے زیادہ پسند آئی؟',
    durationMinutes: 10,
    ageRangeLabel: 'Ages 3–5 years',
    carePoints: 20,
    illustration: 'dailyActivityPlay',
  },
  {
    id: 'activity-gratitude-jar',
    titleUrdu: 'آج مل کر شکرگزاری کی بات کریں',
    previewUrdu:
      'بچے سے آج کے دن کی دو خوبصورت نعمتیں پوچھیں اور ساتھ مل کر الحمدللہ کہنے کی عادت پختہ کریں۔',
    stepsUrdu: [
      '۱۔ شام کے وقت بچے کے ساتھ پرسکون جگہ پر پانچ منٹ کے لیے بیٹھیں۔',
      '۲۔ بچے سے پوچھیں کہ آج کون سی دو چیزوں نے اسے خوش کیا۔',
      '۳۔ دونوں مل کر اللہ تعالیٰ کا شکر ادا کریں اور ایک دوسرے کو پیار سے گلے لگائیں۔',
    ],
    reflectionPromptUrdu: 'بچے کی کون سی معصوم بات سن کر آپ کے دل کو خوشی ملی؟',
    durationMinutes: 5,
    ageRangeLabel: 'Ages 6–8 years',
    carePoints: 15,
    illustration: 'dailyActivityPlay',
  },
];

export const MOCK_COMPLETED_ACTIVITIES: CompletedActivityRecord[] = [
  {
    activityId: 'activity-gratitude-jar',
    completedAt: '2026-12-26T16:30:00.000Z',
    reflectionNote: 'میرا بیٹا آج اپنے دوست کے بارے میں بات کر کے بہت خوش ہوا۔',
    carePointsEarned: 15,
  },
];

export const MOCK_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-bedtime',
    authorName: 'Fatima Z.',
    isAnonymous: false,
    city: 'Lahore',
    timeAgo: '2 hours ago',
    category: 'Bedtime',
    body: 'Assalam-o-Alaikum mothers! Turning off screens 30 minutes before sleep and reading a short Urdu story has completely changed our evenings. What works for your 4-year-olds?',
    likesCount: 24,
    comments: [
      {
        id: 'comment-1',
        authorName: 'Sana K.',
        timeAgo: '1h ago',
        body: 'Walaikum Assalam! We dim the lights and say three things we are grateful for before sleeping.',
      },
      {
        id: 'comment-2',
        authorName: 'Hina M.',
        timeAgo: '40m ago',
        body: 'Warm milk and a short dua together works wonders for our 5-year-old too!',
      },
    ],
  },
  {
    id: 'post-homework',
    authorName: 'Anonymous Mother',
    isAnonymous: true,
    timeAgo: 'Yesterday',
    category: 'Behaviour',
    body: 'My 7-year-old gets frustrated quickly with homework. Taking a 5-minute water and stretch break together really helped us stay calm today.',
    likesCount: 15,
    comments: [
      {
        id: 'comment-3',
        authorName: 'Maryam A.',
        timeAgo: '12h ago',
        body: 'Such a gentle reminder. Breaks help us as mothers just as much!',
      },
    ],
  },
  {
    id: 'post-morning',
    authorName: 'Zainab R.',
    isAnonymous: false,
    city: 'Islamabad',
    timeAgo: '2 days ago',
    category: 'Parenting Tips',
    body: 'Putting out school clothes the night before and playing a soft greeting game in the morning turned our rush into calm smiles, Alhamdulillah.',
    likesCount: 31,
    comments: [],
  },
];

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    type: 'activity',
    title: 'Activity Reminder',
    body: 'Your 10-minute bonding activity for today is ready whenever you have a quiet moment.',
    timeAgo: '30 minutes ago',
    unread: true,
  },
  {
    id: 'notif-2',
    type: 'community',
    title: 'Community Reply',
    body: 'Sana K. replied to your bedtime routine discussion.',
    timeAgo: '1 hour ago',
    unread: true,
  },
  {
    id: 'notif-3',
    type: 'article',
    title: 'New Urdu Article',
    body: "Read today's Islamic parenting guide on attentive listening for ages 3–12.",
    timeAgo: 'Yesterday',
    unread: false,
  },
  {
    id: 'notif-4',
    type: 'reminder',
    title: 'Daily Parenting Reminder',
    body: 'A gentle pause: make a short dua and celebrate one small effort your child made today.',
    timeAgo: '2 days ago',
    unread: false,
  },
];

export const MOCK_WEEKLY_MOMENTS: WeeklyMoment[] = [
  { dayLabel: 'M', value: 0.72, accent: 'green' },
  { dayLabel: 'T', value: 0.92, accent: 'green' },
  { dayLabel: 'W', value: 0.24, accent: 'muted' },
  { dayLabel: 'T', value: 0.72, accent: 'green' },
  { dayLabel: 'F', value: 0.9, accent: 'green' },
  { dayLabel: 'S', value: 0.56, accent: 'gold' },
  { dayLabel: 'S', value: 0.14, accent: 'muted' },
];

export const MOCK_ACHIEVEMENT_BADGES: AchievementBadge[] = [
  { id: 'badge-listener', title: 'Warm Listener', icon: 'hearing', tone: 'gold' },
  { id: 'badge-story', title: 'Story Keeper', icon: 'menu_book', tone: 'mint' },
  { id: 'badge-kind', title: 'Kind Heart', icon: 'volunteer_activism', tone: 'terracotta' },
];

export const MOCK_FAQS: FaqItem[] = [
  {
    id: 'faq-privacy',
    question: "Are my children's details kept private?",
    answer:
      'Yes. Tarbiyah only asks for age groups (3–5, 6–8, 9–12) and never requires photos or full names.',
  },
  {
    id: 'faq-anonymous',
    question: 'Can I post anonymously in the community?',
    answer:
      'Yes. Toggle "Post Anonymously" on the Create Post screen and your post will appear as "Anonymous Mother".',
  },
  {
    id: 'faq-hijri',
    question: 'How do I adjust the Hijri date for local moon sighting?',
    answer:
      'Open Profile → Settings → Islamic Calendar and choose -1 Day, Default (0), or +1 Day to match your area.',
  },
];

export const INITIAL_BOOKMARKED_ARTICLE_IDS = ['article-listening', 'article-truthfulness'];
export const INITIAL_BOOKMARKED_POST_IDS = ['post-bedtime', 'post-homework'];
export const INITIAL_ARTICLES_READ_IDS = [
  'article-listening',
  'article-anger',
  'article-truthfulness',
  'article-screen-habits',
];
