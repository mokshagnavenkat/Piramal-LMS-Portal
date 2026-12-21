import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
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
  AssignedTask,
  Course,
  CourseAttachment,
  CourseStatus,
  CourseType,
  EnrollmentState,
  LeaderboardEntry,
  NotificationItem,
  SuggestionItem,
  SupportTicket,
  UserProfile,
  UserRole,
  WallPost,
} from '../types';
import { useAdmin } from './AdminContext';
import {
  getInitials,
  normalizeRole,
  pickAvatarColor,
  verifyPassword,
} from '../utils/auth';

export interface UserCourseProgressEntry {
  enrollment: EnrollmentState;
  completedModuleIds: string[];
  progress: number;
  status: CourseStatus;
  result: 'Pass' | 'Pending' | '-';
  lastAccessed?: number;
  startDate?: string;
  completedDate?: string;
}

interface PersistedState {
  isAuthenticated: boolean;
  darkMode: boolean;
  user: UserProfile;
  courses: Course[];
  userCourseProgress: Record<string, Record<string, UserCourseProgressEntry>>;
  leaderboard: LeaderboardEntry[];
  notifications: NotificationItem[];
  tickets: SupportTicket[];
  suggestions: SuggestionItem[];
  wallPosts: WallPost[];
}

const STORAGE_KEY = 'plu_lxp_replica_state_v2';

function buildSeededCourses(): Course[] {
  return INITIAL_COURSES.map((c) => ({
    ...c,
    // Keep default demo user EMP10042 assigned to originally enrolled seeded courses
    assignedUserIds:
      c.assignedUserIds ??
      (c.enrollment === 'enrolled' ? ['EMP10042'] : []),
  }));
}

const defaultUserProfile: UserProfile = {
  ...INITIAL_USER,
  role: 'Administrator',
  avatarColor: '#12ccd8',
};

const defaultState: PersistedState = {
  isAuthenticated: false,
  darkMode: false,
  user: defaultUserProfile,
  courses: buildSeededCourses(),
  userCourseProgress: {},
  leaderboard: INITIAL_LEADERBOARD,
  notifications: INITIAL_NOTIFICATIONS.map((n) => ({
    ...n,
    userId: n.userId ?? 'EMP10042',
  })),
  tickets: INITIAL_TICKETS,
  suggestions: INITIAL_SUGGESTIONS,
  wallPosts: INITIAL_WALL_POSTS,
};

function loadInitialState(): PersistedState {
  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ||
      localStorage.getItem('plu_lxp_replica_state_v1');
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const rawCourses = parsed.courses || buildSeededCourses();
    const migratedCourses = rawCourses.map((c) => ({
      ...c,
      assignedUserIds:
        c.assignedUserIds ??
        (c.enrollment === 'enrolled' ? ['EMP10042'] : []),
    }));
    const rawUser = parsed.user || defaultUserProfile;
    return {
      ...defaultState,
      ...parsed,
      user: {
        ...defaultUserProfile,
        ...rawUser,
        role: normalizeRole(rawUser.role),
      },
      courses: migratedCourses,
      userCourseProgress: parsed.userCourseProgress || {},
      notifications: (parsed.notifications || defaultState.notifications).map((n) => ({
        ...n,
        userId: n.userId ?? 'EMP10042',
      })),
    };
  } catch {
    return defaultState;
  }
}

export interface CreateCourseInput {
  code: string;
  title: string;
  category: string;
  subcategory: string;
  subset?: string;
  type: CourseType;
  mandatory: boolean;
  durationMin: number;
  description: string;
  expiryDate?: string;
  attachment?: CourseAttachment;
  assignedUserIds?: string[];
}

export interface LoginResult {
  ok: boolean;
  error?: string;
  user?: UserProfile;
}

interface LMSContextValue extends PersistedState {
  /** Current signed-in user's personalized course list (assigned/enrolled/progress scoped to user) */
  courses: Course[];
  /** All notifications scoped to current signed-in user */
  notifications: NotificationItem[];
  /** All assigned tasks scoped to current signed-in user */
  myTasks: AssignedTask[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  login: (userId: string, password: string) => LoginResult;
  logout: () => void;
  toggleDarkMode: () => void;
  switchRole: (role: UserRole) => void;
  updateUser: (patch: Partial<UserProfile>) => void;
  requestCourse: (courseId: string) => void;
  addCourse: (input: CreateCourseInput) => Course;
  deleteCourse: (courseId: string) => void;
  assignCourseToUsers: (courseId: string, userIds: string[]) => void;
  completeModule: (courseId: string, moduleId: string) => void;
  addCourseReview: (courseId: string, rating: number, comment: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  pushNotification: (userId: string, title: string, message: string, courseId?: string) => void;
  toggleTaskCompletion: (taskId: string) => void;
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

const THUMB_BY_TYPE: Record<CourseType, string> = {
  Assessment: '/images/thumb-assessment.jpg',
  'E-Learning': '/images/thumb-induction.jpg',
  Blended: '/images/thumb-leadership.jpg',
  VILT: '/images/thumb-leadership.jpg',
  Classroom: '/images/thumb-compliance.jpg',
};

function todayDDMMYYYY(): string {
  return new Date().toLocaleDateString('en-GB').replace(/\//g, '-');
}

export const LMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { admin, setAdmin } = useAdmin();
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

  // Project courses through current signed-in user's assignments & independent progress
  const scopedCourses = useMemo<Course[]>(() => {
    const uid = state.user.userId;
    const progressMap = state.userCourseProgress[uid] || {};

    return state.courses.map((course) => {
      const assigned = (course.assignedUserIds || []).includes(uid);
      const userEntry = progressMap[course.id];

      if (userEntry) {
        const modules = course.modules.map((m) => ({
          ...m,
          completed: userEntry.completedModuleIds.includes(m.id),
        }));
        return {
          ...course,
          enrollment: assigned ? 'enrolled' : userEntry.enrollment,
          status: userEntry.status,
          progress: userEntry.progress,
          result: userEntry.result,
          lastAccessed: userEntry.lastAccessed ?? course.lastAccessed,
          startDate: userEntry.startDate ?? course.startDate,
          completedDate: userEntry.completedDate ?? course.completedDate,
          modules,
        };
      }

      if (uid === 'EMP10042') {
        // Default demo account keeps its seeded baseline progress
        return {
          ...course,
          enrollment: assigned ? 'enrolled' : course.enrollment,
        };
      }

      // Newly logged-in / created accounts start clean with only their assigned courses enrolled
      if (assigned) {
        return {
          ...course,
          enrollment: 'enrolled',
          status: 'Not Started',
          progress: 0,
          result: '-',
          modules: course.modules.map((m) => ({ ...m, completed: false })),
        };
      }

      return {
        ...course,
        enrollment: 'available',
        status: 'Not Started',
        progress: 0,
        result: '-',
        modules: course.modules.map((m) => ({ ...m, completed: false })),
      };
    });
  }, [state.courses, state.user.userId, state.userCourseProgress]);

  const scopedNotifications = useMemo(() => {
    const uid = state.user.userId;
    return state.notifications.filter((n) => !n.userId || n.userId === uid);
  }, [state.notifications, state.user.userId]);

  const myTasks = useMemo(() => {
    const uid = state.user.userId;
    return (admin.assignedTasks || []).filter((t) => t.assignedUserIds.includes(uid));
  }, [admin.assignedTasks, state.user.userId]);

  const login = (userIdInput: string, password: string): LoginResult => {
    const needle = userIdInput.trim().toLowerCase();
    const match = admin.adminUsers.find(
      (u) =>
        u.userId.trim().toLowerCase() === needle ||
        u.email.trim().toLowerCase() === needle
    );

    if (!match) {
      return { ok: false, error: 'Invalid User ID or password.' };
    }
    if (match.locked || match.status === 'Inactive') {
      return {
        ok: false,
        error: 'This account is locked or inactive. Contact your administrator.',
      };
    }
    if (!verifyPassword(match.userId, password, match.passwordHash)) {
      return { ok: false, error: 'Invalid User ID or password.' };
    }

    const now = new Date();
    const formatted = `${String(now.getDate()).padStart(2, '0')}-${String(
      now.getMonth() + 1
    ).padStart(2, '0')}-${now.getFullYear()} ${now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })}`;

    const leaderboardMatch = state.leaderboard.find(
      (e) => e.name.toLowerCase() === match.userName.toLowerCase()
    );

    const profile: UserProfile = {
      userId: match.userId,
      name: match.userName,
      email: match.email,
      mobile: match.mobile || '+91 98000 00000',
      role: normalizeRole(match.role),
      language: admin.orgLanguage || 'English',
      businessUnit: 'Consumer Products Division',
      department: match.department || 'General',
      stateOffice: leaderboardMatch?.stateOffice || 'Maharashtra - Mumbai',
      supervisor: match.role === 'Administrator' ? 'Executive Board' : 'Aarav Sharma',
      house: 'RED HOUSE',
      club: leaderboardMatch?.club || 'Achiever',
      rank: leaderboardMatch?.rank || state.leaderboard.length + 1,
      points: leaderboardMatch?.points || 0,
      lastLogin: formatted,
      landingPage: admin.orgLandingPage || 'My Dashboard',
      leaderboardScope: 'Organization',
      avatarColor: match.avatarColor || pickAvatarColor(match.userId),
    };

    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: profile,
    }));

    return { ok: true, user: profile };
  };

  const logout = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
  };

  const toggleDarkMode = () => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const switchRole = (role: UserRole) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, role } }));
  };

  const updateUser = (patch: Partial<UserProfile>) => {
    setState((prev) => ({ ...prev, user: { ...prev.user, ...patch } }));
    // Keep Admin User Master record synced when user edits name/email/mobile
    setAdmin((prev) => ({
      ...prev,
      adminUsers: prev.adminUsers.map((u) =>
        u.userId === state.user.userId
          ? {
              ...u,
              userName: patch.name ?? u.userName,
              email: patch.email ?? u.email,
              mobile: patch.mobile ?? u.mobile,
            }
          : u
      ),
    }));
  };

  const pushNotification = (
    userId: string,
    title: string,
    message: string,
    courseId?: string
  ) => {
    setState((prev) => ({
      ...prev,
      notifications: [
        {
          id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title,
          message,
          time: 'Just now',
          read: false,
          courseId,
          userId,
        },
        ...prev.notifications,
      ],
    }));
  };

  const requestCourse = (courseId: string) => {
    const uid = state.user.userId;
    const target = state.courses.find((c) => c.id === courseId);
    setState((prev) => {
      const userMap = prev.userCourseProgress[uid] || {};
      return {
        ...prev,
        userCourseProgress: {
          ...prev.userCourseProgress,
          [uid]: {
            ...userMap,
            [courseId]: {
              enrollment: 'requested',
              completedModuleIds: userMap[courseId]?.completedModuleIds || [],
              progress: userMap[courseId]?.progress || 0,
              status: userMap[courseId]?.status || 'Not Started',
              result: userMap[courseId]?.result || '-',
            },
          },
        },
        notifications: [
          {
            id: `n-${Date.now()}`,
            title: 'Enrollment Requested',
            message: `Your request for '${target?.title || 'course'}' has been submitted.`,
            time: 'Just now',
            read: false,
            courseId,
            userId: uid,
          },
          ...prev.notifications,
        ],
      };
    });
  };

  const addCourse = (input: CreateCourseInput): Course => {
    const id = input.code.trim() || `${Date.now()}`;
    const assignedUserIds = Array.from(new Set(input.assignedUserIds || []));
    const newCourse: Course = {
      id: state.courses.some((c) => c.id === id) ? `${id}-${Date.now().toString().slice(-4)}` : id,
      code: input.code.trim(),
      title: input.title.trim(),
      category: input.category,
      subcategory: input.subcategory || 'General',
      subset: input.subset || 'Standard',
      type: input.type,
      mandatory: input.mandatory,
      isNew: true,
      trending: false,
      tabGroup: 'assigned',
      thumbnail: THUMB_BY_TYPE[input.type] || '/images/thumb-assessment.jpg',
      description: input.description.trim() || 'No information provided.',
      author: state.user.name,
      durationMin: input.durationMin || 30,
      expiryDate: input.expiryDate,
      status: 'Not Started',
      progress: 0,
      enrollment: assignedUserIds.includes(state.user.userId) ? 'enrolled' : 'available',
      rating: 0,
      reviewCount: 0,
      result: '-',
      assignedUserIds,
      attachment: input.attachment,
      modules: [
        {
          id: `m-${Date.now()}`,
          title: input.attachment?.fileName || `${input.title.trim()} Module 1`,
          durationMin: input.durationMin || 30,
          type:
            input.type === 'Assessment'
              ? 'Quiz'
              : input.type === 'VILT' || input.type === 'Classroom'
              ? 'Live Session'
              : 'SCORM',
          completed: false,
        },
      ],
      reviews: [],
    };

    const newNotifications: NotificationItem[] = assignedUserIds.map((uid) => ({
      id: `n-${Date.now()}-${uid}`,
      title: 'New Course Assigned',
      message: `New Course '${newCourse.title}' has been assigned to you.`,
      time: 'Just now',
      read: false,
      courseId: newCourse.id,
      userId: uid,
    }));

    setState((prev) => ({
      ...prev,
      courses: [newCourse, ...prev.courses],
      notifications: [...newNotifications, ...prev.notifications],
    }));

    return newCourse;
  };

  const deleteCourse = (courseId: string) => {
    setState((prev) => ({
      ...prev,
      courses: prev.courses.filter((c) => c.id !== courseId),
    }));
  };

  const assignCourseToUsers = (courseId: string, userIds: string[]) => {
    const target = state.courses.find((c) => c.id === courseId);
    if (!target) return;

    const prevAssigned = new Set(target.assignedUserIds || []);
    const uniqueNext = Array.from(new Set(userIds));
    const newlyAdded = uniqueNext.filter((id) => !prevAssigned.has(id));

    const newNotifs: NotificationItem[] = newlyAdded.map((uid) => ({
      id: `n-${Date.now()}-${uid}-${Math.random().toString(36).slice(2, 5)}`,
      title: 'Course Assigned',
      message: `You have been assigned the course '${target.title}'.`,
      time: 'Just now',
      read: false,
      courseId,
      userId: uid,
    }));

    setState((prev) => ({
      ...prev,
      courses: prev.courses.map((c) =>
        c.id === courseId ? { ...c, assignedUserIds: uniqueNext } : c
      ),
      notifications: [...newNotifs, ...prev.notifications],
    }));
  };

  const completeModule = (courseId: string, moduleId: string) => {
    const uid = state.user.userId;
    const current = scopedCourses.find((c) => c.id === courseId);
    if (!current) return;

    const currentDone = new Set(
      current.modules.filter((m) => m.completed).map((m) => m.id)
    );
    if (currentDone.has(moduleId)) {
      currentDone.delete(moduleId);
    } else {
      currentDone.add(moduleId);
    }
    const completedModuleIds = Array.from(currentDone);
    const total = current.modules.length || 1;
    const progress = Math.round((completedModuleIds.length / total) * 100);
    const status: CourseStatus =
      progress === 100 ? 'Completed' : progress > 0 ? 'In Progress' : 'Not Started';
    const today = todayDDMMYYYY();

    setState((prev) => {
      const userMap = prev.userCourseProgress[uid] || {};
      return {
        ...prev,
        userCourseProgress: {
          ...prev.userCourseProgress,
          [uid]: {
            ...userMap,
            [courseId]: {
              enrollment: 'enrolled',
              completedModuleIds,
              progress,
              status,
              result: progress === 100 ? 'Pass' : progress > 0 ? 'Pending' : '-',
              lastAccessed: Date.now(),
              startDate: userMap[courseId]?.startDate || today,
              completedDate: progress === 100 ? today : undefined,
            },
          },
        },
        courses:
          uid === 'EMP10042'
            ? prev.courses.map((c) =>
                c.id === courseId
                  ? {
                      ...c,
                      modules: c.modules.map((m) => ({
                        ...m,
                        completed: completedModuleIds.includes(m.id),
                      })),
                      progress,
                      status,
                      result: progress === 100 ? 'Pass' : progress > 0 ? 'Pending' : '-',
                      lastAccessed: Date.now(),
                    }
                  : c
              )
            : prev.courses,
      };
    });
  };

  const toggleTaskCompletion = (taskId: string) => {
    const uid = state.user.userId;
    setAdmin((prev) => ({
      ...prev,
      assignedTasks: prev.assignedTasks.map((t) => {
        if (t.id !== taskId) return t;
        const done = t.completedByUserIds.includes(uid);
        return {
          ...t,
          completedByUserIds: done
            ? t.completedByUserIds.filter((id) => id !== uid)
            : [...t.completedByUserIds, uid],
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
              date: todayDDMMYYYY(),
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
    const uid = state.user.userId;
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        !n.userId || n.userId === uid ? { ...n, read: true } : n
      ),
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
      createdAt: todayDDMMYYYY(),
    };
    setState((prev) => ({ ...prev, tickets: [ticket, ...prev.tickets] }));
  };

  const addSuggestion = (area: string, description: string) => {
    const suggestion: SuggestionItem = {
      id: `s-${Date.now()}`,
      area,
      description,
      status: 'Submitted',
      createdAt: todayDDMMYYYY(),
    };
    setState((prev) => ({ ...prev, suggestions: [suggestion, ...prev.suggestions] }));
  };

  const addWallPost = (
    content: string,
    attachmentType?: WallPost['attachmentType'],
    attachmentName?: string
  ) => {
    const post: WallPost = {
      id: `p-${Date.now()}`,
      author: state.user.name,
      initials: getInitials(state.user.name),
      avatarColor: state.user.avatarColor || pickAvatarColor(state.user.userId),
      role: `${state.user.role} • ${state.user.department}`,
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
        courses: scopedCourses,
        notifications: scopedNotifications,
        myTasks,
        searchQuery,
        setSearchQuery,
        login,
        logout,
        toggleDarkMode,
        switchRole,
        updateUser,
        requestCourse,
        addCourse,
        deleteCourse,
        assignCourseToUsers,
        completeModule,
        addCourseReview,
        markNotificationRead,
        markAllNotificationsRead,
        pushNotification,
        toggleTaskCompletion,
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
