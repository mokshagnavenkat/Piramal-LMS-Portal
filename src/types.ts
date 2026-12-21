import { UserRole } from './utils/auth';

export type { UserRole };

export type CourseType =
  | 'Assessment'
  | 'E-Learning'
  | 'Blended'
  | 'VILT'
  | 'Classroom';

export type CourseStatus = 'Completed' | 'In Progress' | 'Not Started';

export type EnrollmentState = 'enrolled' | 'requested' | 'available';

export interface CourseModule {
  id: string;
  title: string;
  durationMin: number;
  type: 'Video' | 'SCORM' | 'Quiz' | 'Reading' | 'Live Session';
  completed: boolean;
}

export interface CourseReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CourseAttachment {
  fileId?: string;
  fileName: string;
  fileSize: number;
  fileMime: string;
  contentTypeLabel: string;
  externalUrl?: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  category: string;
  subcategory: string;
  subset: string;
  type: CourseType;
  mandatory: boolean;
  isNew?: boolean;
  trending?: boolean;
  tabGroup: 'assigned' | 'development' | 'recommended' | 'career';
  thumbnail: string;
  description: string;
  author: string;
  durationMin: number;
  expiryDate?: string;
  status: CourseStatus;
  progress: number;
  enrollment: EnrollmentState;
  rating: number;
  reviewCount: number;
  completedDate?: string;
  startDate?: string;
  result?: 'Pass' | 'Pending' | '-';
  lastAccessed?: number;
  assignedUserIds?: string[];
  attachment?: CourseAttachment;
  modules: CourseModule[];
  reviews: CourseReview[];
}

export interface AssignedTask {
  id: string;
  taskType: 'Course' | 'Survey' | 'Custom Task';
  title: string;
  courseId?: string;
  description: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  assignedUserIds: string[];
  completedByUserIds: string[];
  createdBy: string;
  createdAt: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
  club: 'Grand Master' | 'Master' | 'Champion' | 'Achiever';
  department: string;
  stateOffice: string;
  avatarColor: string;
  initials: string;
  isCurrentUser?: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  courseId?: string;
  userId?: string; // undefined => visible to default/all users
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  type: 'Learner Schedule' | 'Organization Session';
  mode: 'VILT' | 'Classroom' | 'Assessment' | 'Webinar';
  instructor: string;
}

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  category: string;
  subcategory: string;
  query: string;
  status: 'Open' | 'In Review' | 'Resolved';
  createdAt: string;
}

export interface SuggestionItem {
  id: string;
  area: string;
  description: string;
  status: 'Submitted' | 'Under Review' | 'Accepted';
  createdAt: string;
}

export interface WallComment {
  id: string;
  author: string;
  text: string;
  time: string;
}

export interface WallPost {
  id: string;
  author: string;
  initials: string;
  avatarColor: string;
  role: string;
  time: string;
  content: string;
  attachmentType?: 'Photo' | 'Video' | 'Document';
  attachmentName?: string;
  attachmentImage?: string;
  likes: number;
  likedByMe: boolean;
  comments: WallComment[];
  isOwn?: boolean;
}

export interface UserProfile {
  userId: string;
  name: string;
  email: string;
  mobile: string;
  role: UserRole;
  language: string;
  businessUnit: string;
  department: string;
  stateOffice: string;
  supervisor: string;
  house: string;
  club: string;
  rank: number;
  points: number;
  lastLogin: string;
  landingPage: string;
  leaderboardScope: string;
  avatarColor?: string;
}
