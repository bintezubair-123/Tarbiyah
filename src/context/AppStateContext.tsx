import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';

import {
  DEFAULT_SETTINGS,
  DEFAULT_USER,
  INITIAL_ARTICLES_READ_IDS,
  INITIAL_BOOKMARKED_ARTICLE_IDS,
  INITIAL_BOOKMARKED_POST_IDS,
  MOCK_CHILD_PROFILES,
  MOCK_COMMUNITY_POSTS,
  MOCK_COMPLETED_ACTIVITIES,
  MOCK_NOTIFICATIONS,
} from '@/data';
import type {
  AgeGroupId,
  AppNotification,
  AppSettings,
  ChildProfile,
  CommunityCategory,
  CommunityPost,
  CompletedActivityRecord,
  HijriOffset,
  ParentingTopicId,
  UserProfile,
} from '@/types';
import {
  clearPersistedState,
  loadPersistedState,
  savePersistedState,
  type PersistedAppState,
} from '@/utils/storage';

const DEFAULT_PERSISTED_STATE: PersistedAppState = {
  version: 1,
  hasCompletedOnboarding: false,
  isAuthenticated: false,
  selectedAgeGroups: ['3-5', '6-8'],
  selectedInterests: ['child-behaviour', 'islamic-parenting'],
  user: DEFAULT_USER,
  children: MOCK_CHILD_PROFILES,
  settings: DEFAULT_SETTINGS,
  bookmarkedArticleIds: INITIAL_BOOKMARKED_ARTICLE_IDS,
  bookmarkedPostIds: INITIAL_BOOKMARKED_POST_IDS,
  likedPostIds: [],
  blockedAuthors: [],
  completedActivities: MOCK_COMPLETED_ACTIVITIES,
  customPosts: MOCK_COMMUNITY_POSTS,
  notifications: MOCK_NOTIFICATIONS,
  articlesReadIds: INITIAL_ARTICLES_READ_IDS,
};

interface AddPostInput {
  category: CommunityCategory;
  body: string;
  isAnonymous: boolean;
}

interface AppStateContextValue {
  isHydrated: boolean;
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
  posts: CommunityPost[];
  notifications: AppNotification[];
  articlesReadIds: string[];
  unreadNotificationCount: number;
  carePointsTotal: number;
  totalSavedCount: number;

  // Onboarding & local profile
  setSelectedAgeGroups: (ageGroups: AgeGroupId[]) => void;
  setSelectedInterests: (topics: ParentingTopicId[]) => void;
  completeOnboarding: () => void;
  signInLocal: (userPatch?: Partial<UserProfile>) => void;
  signOutLocal: () => void;
  updateUser: (patch: Partial<UserProfile>) => void;

  // Child profiles
  addChild: (ageGroup: AgeGroupId, nickname?: string) => void;
  updateChild: (id: string, patch: Partial<Pick<ChildProfile, 'ageGroup' | 'nickname'>>) => void;
  removeChild: (id: string) => void;

  // Settings
  updateSettings: (patch: Partial<AppSettings>) => void;
  setHijriOffset: (offset: HijriOffset) => void;

  // Bookmarks & reading
  toggleArticleBookmark: (articleId: string) => void;
  isArticleBookmarked: (articleId: string) => boolean;
  togglePostBookmark: (postId: string) => void;
  isPostBookmarked: (postId: string) => boolean;
  markArticleRead: (articleId: string) => void;

  // Activities
  completeActivity: (activityId: string, carePoints: number, reflectionNote?: string) => void;
  isActivityCompleted: (activityId: string) => boolean;

  // Community
  togglePostLike: (postId: string) => void;
  addPost: (input: AddPostInput) => CommunityPost;
  addComment: (postId: string, body: string) => void;
  blockAuthor: (authorName: string) => void;

  // Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Reset
  resetAllData: () => Promise<void>;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children: providerChildren }: PropsWithChildren) {
  const [state, setState] = useState<PersistedAppState>(DEFAULT_PERSISTED_STATE);
  const [isHydrated, setIsHydrated] = useState(false);
  const hasHydratedRef = useRef(false);

  // Hydrate persisted state from AsyncStorage on mount
  useEffect(() => {
    let active = true;
    (async () => {
      const stored = await loadPersistedState();
      if (!active) return;
      if (stored) {
        setState((prev) => ({
          ...prev,
          ...stored,
          version: 1,
          user: { ...prev.user, ...(stored.user ?? {}) },
          settings: { ...prev.settings, ...(stored.settings ?? {}) },
          children: Array.isArray(stored.children) ? stored.children : prev.children,
          bookmarkedArticleIds: Array.isArray(stored.bookmarkedArticleIds)
            ? stored.bookmarkedArticleIds
            : prev.bookmarkedArticleIds,
          bookmarkedPostIds: Array.isArray(stored.bookmarkedPostIds)
            ? stored.bookmarkedPostIds
            : prev.bookmarkedPostIds,
          likedPostIds: Array.isArray(stored.likedPostIds) ? stored.likedPostIds : prev.likedPostIds,
          blockedAuthors: Array.isArray(stored.blockedAuthors)
            ? stored.blockedAuthors
            : prev.blockedAuthors,
          completedActivities: Array.isArray(stored.completedActivities)
            ? stored.completedActivities
            : prev.completedActivities,
          customPosts:
            Array.isArray(stored.customPosts) && stored.customPosts.length > 0
              ? stored.customPosts
              : prev.customPosts,
          notifications:
            Array.isArray(stored.notifications) && stored.notifications.length > 0
              ? stored.notifications
              : prev.notifications,
          articlesReadIds: Array.isArray(stored.articlesReadIds)
            ? stored.articlesReadIds
            : prev.articlesReadIds,
        }));
      }
      hasHydratedRef.current = true;
      setIsHydrated(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  // Persist updates once initial hydration completes
  useEffect(() => {
    if (!hasHydratedRef.current) return;
    void savePersistedState(state);
  }, [state]);

  const setSelectedAgeGroups = useCallback((selectedAgeGroups: AgeGroupId[]) => {
    setState((prev) => ({ ...prev, selectedAgeGroups }));
  }, []);

  const setSelectedInterests = useCallback((selectedInterests: ParentingTopicId[]) => {
    setState((prev) => ({ ...prev, selectedInterests }));
  }, []);

  const completeOnboarding = useCallback(() => {
    setState((prev) => ({ ...prev, hasCompletedOnboarding: true, isAuthenticated: true }));
  }, []);

  const signInLocal = useCallback((userPatch?: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: userPatch ? { ...prev.user, ...userPatch } : prev.user,
    }));
  }, []);

  const signOutLocal = useCallback(() => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
  }, []);

  const updateUser = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, ...patch } }));
  }, []);

  const addChild = useCallback((ageGroup: AgeGroupId, nickname?: string) => {
    const trimmed = nickname?.trim();
    const newChild: ChildProfile = {
      id: `child-${Date.now()}`,
      ageGroup,
      ...(trimmed ? { nickname: trimmed } : {}),
    };
    setState((prev) => ({ ...prev, children: [...prev.children, newChild] }));
  }, []);

  const updateChild = useCallback(
    (id: string, patch: Partial<Pick<ChildProfile, 'ageGroup' | 'nickname'>>) => {
      setState((prev) => ({
        ...prev,
        children: prev.children.map((child) => {
          if (child.id !== id) return child;
          const nextNickname =
            patch.nickname !== undefined ? patch.nickname.trim() || undefined : child.nickname;
          return {
            ...child,
            ageGroup: patch.ageGroup ?? child.ageGroup,
            nickname: nextNickname,
          };
        }),
      }));
    },
    []
  );

  const removeChild = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      children: prev.children.filter((child) => child.id !== id),
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  }, []);

  const setHijriOffset = useCallback((hijriOffset: HijriOffset) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, hijriOffset } }));
  }, []);

  const toggleArticleBookmark = useCallback((articleId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedArticleIds.includes(articleId);
      return {
        ...prev,
        bookmarkedArticleIds: exists
          ? prev.bookmarkedArticleIds.filter((id) => id !== articleId)
          : [articleId, ...prev.bookmarkedArticleIds],
      };
    });
  }, []);

  const togglePostBookmark = useCallback((postId: string) => {
    setState((prev) => {
      const exists = prev.bookmarkedPostIds.includes(postId);
      return {
        ...prev,
        bookmarkedPostIds: exists
          ? prev.bookmarkedPostIds.filter((id) => id !== postId)
          : [postId, ...prev.bookmarkedPostIds],
      };
    });
  }, []);

  const markArticleRead = useCallback((articleId: string) => {
    setState((prev) => {
      if (prev.articlesReadIds.includes(articleId)) return prev;
      return { ...prev, articlesReadIds: [...prev.articlesReadIds, articleId] };
    });
  }, []);

  const completeActivity = useCallback(
    (activityId: string, carePoints: number, reflectionNote?: string) => {
      const record: CompletedActivityRecord = {
        activityId,
        completedAt: new Date().toISOString(),
        carePointsEarned: carePoints,
        ...(reflectionNote?.trim() ? { reflectionNote: reflectionNote.trim() } : {}),
      };
      setState((prev) => ({
        ...prev,
        completedActivities: [record, ...prev.completedActivities],
      }));
    },
    []
  );

  const togglePostLike = useCallback((postId: string) => {
    setState((prev) => {
      const alreadyLiked = prev.likedPostIds.includes(postId);
      return {
        ...prev,
        likedPostIds: alreadyLiked
          ? prev.likedPostIds.filter((id) => id !== postId)
          : [...prev.likedPostIds, postId],
        customPosts: prev.customPosts.map((post) =>
          post.id === postId
            ? { ...post, likesCount: Math.max(0, post.likesCount + (alreadyLiked ? -1 : 1)) }
            : post
        ),
      };
    });
  }, []);

  const addPost = useCallback(
    (input: AddPostInput): CommunityPost => {
      const newPost: CommunityPost = {
        id: `post-${Date.now()}`,
        authorName: input.isAnonymous ? 'Anonymous Mother' : state.user.fullName,
        isAnonymous: input.isAnonymous,
        city: input.isAnonymous ? undefined : state.user.city,
        timeAgo: 'Just now',
        category: input.category,
        body: input.body.trim(),
        likesCount: 0,
        comments: [],
      };
      setState((prev) => ({
        ...prev,
        customPosts: [newPost, ...prev.customPosts],
      }));
      return newPost;
    },
    [state.user.city, state.user.fullName]
  );

  const addComment = useCallback(
    (postId: string, body: string) => {
      const trimmed = body.trim();
      if (!trimmed) return;
      setState((prev) => ({
        ...prev,
        customPosts: prev.customPosts.map((post) =>
          post.id === postId
            ? {
                ...post,
                comments: [
                  ...post.comments,
                  {
                    id: `comment-${Date.now()}`,
                    authorName: prev.user.fullName,
                    timeAgo: 'Just now',
                    body: trimmed,
                  },
                ],
              }
            : post
        ),
      }));
    },
    []
  );

  const blockAuthor = useCallback((authorName: string) => {
    setState((prev) => {
      if (prev.blockedAuthors.includes(authorName)) return prev;
      return {
        ...prev,
        blockedAuthors: [...prev.blockedAuthors, authorName],
      };
    });
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((item) =>
        item.id === id ? { ...item, unread: false } : item
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((item) => ({ ...item, unread: false })),
    }));
  }, []);

  const resetAllData = useCallback(async () => {
    await clearPersistedState();
    setState(DEFAULT_PERSISTED_STATE);
  }, []);

  const value = useMemo<AppStateContextValue>(() => {
    const visiblePosts = state.customPosts.filter(
      (post) => post.isAnonymous || !state.blockedAuthors.includes(post.authorName)
    );
    const unreadNotificationCount = state.notifications.filter((n) => n.unread).length;
    const carePointsTotal = state.completedActivities.reduce(
      (sum, record) => sum + record.carePointsEarned,
      0
    );

    return {
      isHydrated,
      hasCompletedOnboarding: state.hasCompletedOnboarding,
      isAuthenticated: state.isAuthenticated,
      selectedAgeGroups: state.selectedAgeGroups,
      selectedInterests: state.selectedInterests,
      user: state.user,
      children: state.children,
      settings: state.settings,
      bookmarkedArticleIds: state.bookmarkedArticleIds,
      bookmarkedPostIds: state.bookmarkedPostIds,
      likedPostIds: state.likedPostIds,
      blockedAuthors: state.blockedAuthors,
      completedActivities: state.completedActivities,
      posts: visiblePosts,
      notifications: state.notifications,
      articlesReadIds: state.articlesReadIds,
      unreadNotificationCount,
      carePointsTotal,
      totalSavedCount: state.bookmarkedArticleIds.length + state.bookmarkedPostIds.length,
      setSelectedAgeGroups,
      setSelectedInterests,
      completeOnboarding,
      signInLocal,
      signOutLocal,
      updateUser,
      addChild,
      updateChild,
      removeChild,
      updateSettings,
      setHijriOffset,
      toggleArticleBookmark,
      isArticleBookmarked: (id) => state.bookmarkedArticleIds.includes(id),
      togglePostBookmark,
      isPostBookmarked: (id) => state.bookmarkedPostIds.includes(id),
      markArticleRead,
      completeActivity,
      isActivityCompleted: (id) => state.completedActivities.some((a) => a.activityId === id),
      togglePostLike,
      addPost,
      addComment,
      blockAuthor,
      markNotificationRead,
      markAllNotificationsRead,
      resetAllData,
    };
  }, [
    addChild,
    addComment,
    addPost,
    blockAuthor,
    completeActivity,
    completeOnboarding,
    isHydrated,
    markAllNotificationsRead,
    markArticleRead,
    markNotificationRead,
    removeChild,
    resetAllData,
    setHijriOffset,
    setSelectedAgeGroups,
    setSelectedInterests,
    signInLocal,
    signOutLocal,
    state,
    toggleArticleBookmark,
    togglePostBookmark,
    togglePostLike,
    updateChild,
    updateSettings,
    updateUser,
  ]);

  return <AppStateContext.Provider value={value}>{providerChildren}</AppStateContext.Provider>;
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside <AppStateProvider>.');
  }
  return ctx;
}
