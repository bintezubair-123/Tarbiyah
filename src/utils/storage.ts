import AsyncStorage from '@react-native-async-storage/async-storage';

import type {
  AgeGroupId,
  AppNotification,
  AppSettings,
  ChildProfile,
  CommunityPost,
  CompletedActivityRecord,
  ParentingTopicId,
  UserProfile,
} from '@/types';

export const STORAGE_KEYS = {
  appState: '@tarbiyah/app-state/v1',
} as const;

export interface PersistedAppState {
  version: 1;
  hasCompletedOnboarding: boolean;
  isAuthenticated: boolean;
  selectedAgeGroups: AgeGroupId[];
  selectedInterests: ParentingTopicId[];
  user: UserProfile;
  children: ChildProfile[];
  settings: AppSettings;
  bookmarkedArticleIds: string[];
  bookmarkedPostIds: string[];
  likedPostIds: string[];
  blockedAuthors: string[];
  completedActivities: CompletedActivityRecord[];
  customPosts: CommunityPost[];
  notifications: AppNotification[];
  articlesReadIds: string[];
}

export async function loadPersistedState(): Promise<Partial<PersistedAppState> | null> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.appState);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed as Partial<PersistedAppState>;
  } catch {
    return null;
  }
}

export async function savePersistedState(state: PersistedAppState): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.appState, JSON.stringify(state));
  } catch {
    // Non-fatal in offline/restricted environments; state remains usable in memory.
  }
}

export async function clearPersistedState(): Promise<void> {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.appState);
  } catch {
    // Ignore clear failures safely.
  }
}
