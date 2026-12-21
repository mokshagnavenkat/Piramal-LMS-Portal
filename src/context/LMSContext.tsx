import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_COURSES,
  INITIAL_LEADERBOARD,
  INITIAL_NOTIFICATIONS,
  INITIAL_SUGGESTIONS,
  INITIAL_TICKETS,
  INITIAL_USER,
  INITIAL_WALL_POSTS,
} from '../data/mockData';
import {
  Course,
  LeaderboardEntry,
  NotificationItem,
  SuggestionItem,
  SupportTicket,
  UserProfile,
  WallPost,
} from '../types';

interface PersistedState {
  isAuthenticated: boolean;
  darkMode: boolean;
  user: UserProfile;
  courses: Course[];
  leaderboard: LeaderboardEntry[];
  notifications: NotificationItem[];
  tickets: SupportTicket[];
  suggestions: SuggestionItem[];
  wallPosts: WallPost[];
}

const STORAGE_KEY = 'plu_lxp_replica_state_v1';

const defaultState: PersistedState = {
  isAuthenticated: true, // Start on dashboard? Actually login is `/` -> we'll handle redirect properly!
  darkMode: false,
  user: INITIAL_USER,
  courses: INITIAL_COURSES,
  leaderboard: INITIAL_LEADERBOARD,
  notifications: INITIAL_NOTIFICATIONS,
  tickets: INITIAL_TICKETS,
  suggestions: INITIAL_SUGGESTIONS,
  wallPosts: INITIAL_WALL_POSTS,
};

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState, isAuthenticated: false };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...defaultState,
      ...parsed,
      user: { ...INITIAL_USER, ...(parsed.user || {}) },
    };
  } catch {
    return { ...defaultState, isAuthenticated: false };
  }
}

interface LMSContextValue extends PersistedState {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  login: (userId: string) => void;
  logout: () => void;
  toggleDarkMode: () => void;
  switchRole: (role: UserProfile['role']) => void;
  updateUser: (patch: Partial<UserProfile>) => void;
  requestCourse: (courseId: string) => void;
  completeModule: (courseId: string, moduleId: string) => void;
  addCourseReview: (courseId: string, rating: number, comment: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addTicket: (category: string, subcategory: string, query: string) => void;
  addSuggestion: (area: string, description: string) => void;
  addWallPost: (
    content: string,
    attachmentType?: WallPost['attachmentType'],
    attachmentName?: string
  ) => void;
  deleteWallPost: (postId: string) => void;
  toggleLikePost: (postId: string) => void;
  addCommentToPost: (postId: string, text: string) => void;
}

const LMSContext = createContext<LMSContextValue | null>(null);

export const LMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  const login = (userId: string) => {
    const now = new Date();
    const formatted = `${String(now.getDate()).padStart(2, '0')}-${String(
      now.getMonth() + 1
    ).padStart(2, '0')}-${now.getFullYear()} ${now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })}`;
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: {
        ...prev.user,
        userId: userId.trim() || prev.user.userId,
        lastLogin: formatted,
      },
    }));
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
  };

  const toggleDarkMode = () => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const switchRole = (role: UserProfile['role']) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, role } }));
  };

  const updateUser = (patch: Partial<UserProfile>) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, ...patch } }));
  };

  const requestCourse = (courseId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) =>
        c.id === courseId ? { ...c, enrollment: 'requested' } : c
      ),
      notifications: [
        {
          id: `n-${Date.now()}`,
          title: 'Enrollment Requested',
          message: `Your request for '${
            prev.courses.find((c) => c.id === courseId)?.title || 'course'
          }' has been submitted.`,
          time: 'Just now',
          read: false,
          courseId,
        },
        ...prev.notifications,
      ],
    }));
  };

  const completeModule = (courseId: string, moduleId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => {
        if (c.id !== courseId) return c;
        const modules = c.modules.map((m) =>
          m.id === moduleId ? { ...m, completed: !m.completed } : m
        );
        const done = modules.filter((m) => m.completed).length;
        const progress = modules.length ? Math.round((done / modules.length) * 100) : 0;
        const status =
          progress === 100 ? 'Completed' : progress > 0 ? 'In Progress' : 'Not Started';
        return {
          ...c,
          modules,
          progress,
          status,
          result: progress === 100 ? 'Pass' : progress > 0 ? 'Pending' : '-',
          lastAccessed: Date.now(),
        };
      }),
    }));
  };

  const addCourseReview = (courseId: string, rating: number, comment: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) => {
        if (c.id !== courseId) return c;
        const totalReviews = c.reviewCount + 1;
        const newAvg =
          Math.round(((c.rating * c.reviewCount + rating) / totalReviews) * 10) / 10;
        return {
          ...c,
          rating: newAvg,
          reviewCount: totalReviews,
          reviews: [
            {
              id: `r-${Date.now()}`,
              author: prev.user.name,
              rating,
              comment,
              date: new Date().toLocaleDateString('en-GB').replace(/\//g, '-'),
            },
            ...c.reviews,
          ],
        };
      }),
    }));
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const addTicket = (category: string, subcategory: string, query: string) => {
    const ticket: SupportTicket = {
      id: `t-${Date.now()}`,
      ticketNumber: `PLU-${Math.floor(10000 + Math.random() * 90000)}`,
      category,
      subcategory,
      query,
      status: 'Open',
      createdAt: new Date().toLocaleDateString('en-GB').replace(/\//g, '-'),
    };
    setState((prev) => ({ ...prev, tickets: [ticket, ...prev.tickets] }));
  };

  const addSuggestion = (area: string, description: string) => {
    const suggestion: SuggestionItem = {
      id: `s-${Date.now()}`,
      area,
      description,
      status: 'Submitted',
      createdAt: new Date().toLocaleDateString('en-GB').replace(/\//g, '-'),
    };
    setState((prev) => ({ ...prev, suggestions: [suggestion, ...prev.suggestions] }));
  };

  const addWallPost = (
    content: string,
    attachmentType?: WallPost['attachmentType'],
    attachmentName?: string
  ) => {
    const initials = state.user.name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    const post: WallPost = {
      id: `p-${Date.now()}`,
      author: state.user.name,
      initials,
      avatarColor: '#12ccd8',
      role: state.user.department,
      time: 'Just now',
      content,
      attachmentType,
      attachmentName,
      attachmentImage: attachmentType === 'Photo' ? '/images/thumb-induction.jpg' : undefined,
      likes: 0,
      likedByMe: false,
      comments: [],
      isOwn: true,
    };
    setState((prev) => ({ ...prev, wallPosts: [post, ...prev.wallPosts] }));
  };

  const deleteWallPost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      wallPosts: prev.wallPosts.filter((p) => p.id !== postId),
    }));
  };

  const toggleLikePost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      wallPosts: prev.wallPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
            }
          : p
      ),
    }));
  };

  const addCommentToPost = (postId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      wallPosts: prev.wallPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                { id: `c-${Date.now()}`, author: prev.user.name, text, time: 'Just now' },
              ],
            }
          : p
      ),
    }));
  };

  return (
    <LMSContext.Provider
      value={{
        ...state,
        searchQuery,
        setSearchQuery,
        login,
        logout,
        toggleDarkMode,
        switchRole,
        updateUser,
        requestCourse,
        completeModule,
        addCourseReview,
        markNotificationRead,
        markAllNotificationsRead,
        addTicket,
        addSuggestion,
        addWallPost,
        deleteWallPost,
        toggleLikePost,
        addCommentToPost,
      }}
    >
      {children}
    </LMSContext.Provider>
  );
};

export function useLMS() {
  const ctx = useContext(LMSContext);
  if (!ctx) throw new Error('useLMS must be used within LMSProvider');
  return ctx;
}
