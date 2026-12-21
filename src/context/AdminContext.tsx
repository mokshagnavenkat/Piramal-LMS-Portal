import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEMO_DEFAULT_PASSWORD,
  UserRole,
  hashPassword,
  normalizeRole,
  pickAvatarColor,
} from '../utils/auth';
import { AssignedTask } from '../types';

export interface DashboardConfigRow {
  systemName: string;
  visible: boolean;
  changedName: string;
}

export interface LayoutConfigRow {
  id: string;
  name: string;
  displayName: string;
  visible: boolean;
}

export interface SmtpServerRow {
  id: string;
  hostName: string;
  userName: string;
  fromEmail: string;
  secureConnection: boolean;
  status: 'Active' | 'Inactive';
  portNumber: number;
}

export interface EmailTemplateRow {
  id: string;
  eventTitle: string;
  mailSubject: string;
  body: string;
  status: 'Active' | 'Inactive';
}

export interface AppParamItem {
  id: string;
  group: 'General' | 'ILT' | 'Email' | 'SMS' | 'Preference' | 'Teams' | 'Course';
  label: string;
  type: 'number' | 'text' | 'boolean' | 'select';
  value: string | boolean;
  options?: string[];
}

export interface IltScheduleRow {
  id: string;
  course: string;
  module: string;
  code: string;
  academy: string;
  startDate: string;
  endDate: string;
  regEndDate: string;
  scheduleType: 'Classroom' | 'VILT' | 'Blended';
  trainer: string;
  lastModified: string;
}

export interface QuestionRow {
  id: string;
  question: string;
  type: 'Single Choice' | 'Multiple Choice' | 'True/False';
  metadata: string;
  options: string[];
  marks: number;
  status: 'Active' | 'Inactive';
  lastModified: string;
}

export interface RewardRuleRow {
  id: string;
  functionName: string;
  category: string;
  condition: string;
  points: number;
  status: 'Active' | 'Inactive';
}

export interface GamificationLevelRow {
  id: string;
  description: string;
  minPoints: number;
  maxPoints: number;
}

export interface CompetencyMasterRow {
  id: string;
  category: string;
  subcategory: string;
  subset: string;
  name: string;
  description: string;
}

export interface PolicyDocRow {
  id: string;
  policyId: string;
  label: string;
  description: string;
  commonToAll: boolean;
  reviewFrequency: string;
  ruleId: string;
}

export interface GenericNotifRow {
  id: string;
  title: string;
  medium: 'Push Notification' | 'Email' | 'SMS';
  createdDate: string;
  applicability: string;
}

export interface AnnouncementRow {
  id: string;
  fromDate: string;
  toDate: string;
  announcement: string;
}

export interface SurveyRow {
  id: string;
  title: string;
  startDate: string;
  validityDate: string;
  applicableToAll: boolean;
  status: 'Active' | 'Draft' | 'Closed';
  lastModified: string;
}

export interface AdminUserRow {
  id: string;
  userId: string;
  userName: string;
  email: string;
  mobile: string;
  status: 'Active' | 'Inactive';
  locked: boolean;
  department: string;
  role: UserRole;
  passwordHash: string;
  avatarColor?: string;
}

export interface UserColumnSetting {
  id: string;
  systemColumn: string;
  useBlock: boolean;
  changedColumn: string;
  mandatory: boolean;
  showInReport: boolean;
  showInReportFilter: boolean;
  showInAnalytics: boolean;
  uniqueValue: boolean;
  confidential: boolean;
}

export interface RoleRow {
  id: string;
  name: string;
  roleCode: string;
  description: string;
}

export interface PermissionRow {
  id: string;
  name: string;
  group: string;
  module: string;
  enabled: boolean;
}

export interface CategoryRow {
  id: string;
  code: string;
  name: string;
  sequence: number;
}

export interface LcmsItem {
  id: string;
  title: string;
  contentType: string;
  version: string;
  duration: string;
  status: 'Published' | 'Draft';
  fileId?: string;
  fileName?: string;
  fileSize?: number;
  fileMime?: string;
  externalUrl?: string;
}

export interface AdminState {
  dashboardConfig: DashboardConfigRow[];
  orgLandingPage: string;
  orgLanguage: string;
  layoutConfig: LayoutConfigRow[];
  smtpServers: SmtpServerRow[];
  emailTemplates: EmailTemplateRow[];
  appParams: AppParamItem[];
  categories: CategoryRow[];
  lcmsItems: LcmsItem[];
  iltSchedules: IltScheduleRow[];
  questions: QuestionRow[];
  rewardRules: RewardRuleRow[];
  gamificationLevels: GamificationLevelRow[];
  competenciesMaster: CompetencyMasterRow[];
  policies: PolicyDocRow[];
  genericNotifications: GenericNotifRow[];
  announcements: AnnouncementRow[];
  surveys: SurveyRow[];
  adminUsers: AdminUserRow[];
  assignedTasks: AssignedTask[];
  userColumnSettings: UserColumnSetting[];
  roles: RoleRow[];
  permissions: PermissionRow[];
  genericRecords: Record<string, Array<{ id: string; name: string; details: string; status: string; updatedAt: string }>>;
}

const ADMIN_STORAGE_KEY = 'plu_lxp_admin_state_v1';

const DEFAULT_ADMIN_STATE: AdminState = {
  dashboardConfig: [
    { systemName: 'My Course', visible: true, changedName: 'My Courses' },
    { systemName: 'My Team', visible: false, changedName: 'My Team' },
    { systemName: 'Social', visible: false, changedName: 'Knowledge Cafe' },
    { systemName: 'Course Catalogue', visible: false, changedName: 'Catalog' },
    { systemName: 'Categories', visible: false, changedName: 'Explore' },
    { systemName: 'Types of courses', visible: false, changedName: 'Types of courses' },
    { systemName: 'Progress', visible: false, changedName: 'Progress' },
    { systemName: 'Learning Meter', visible: false, changedName: 'Learning Meter' },
    { systemName: 'Competency', visible: false, changedName: 'Competencies' },
    { systemName: 'Leaderboard', visible: false, changedName: 'Leaderboard' },
    { systemName: 'To Do', visible: true, changedName: 'To Do' },
    { systemName: 'Calendar', visible: true, changedName: 'Calendar' },
    { systemName: 'Gamification', visible: false, changedName: 'Gamification' },
    { systemName: 'Message From CEO', visible: false, changedName: 'Message From CEO' },
    { systemName: 'Mastery Course Message', visible: false, changedName: 'Mastery Course Message' },
    { systemName: 'Combination of Leaderboard + Progress + Social', visible: false, changedName: 'Combined Analytics' },
    { systemName: 'Combination of Leaderboard + To Do', visible: false, changedName: 'Leaderboard + To Do' },
  ],
  orgLandingPage: 'My Dashboard',
  orgLanguage: 'English',
  layoutConfig: [
    { id: 'l1', name: 'Show Explorer On Dashboard', displayName: 'Explore', visible: true },
    { id: 'l2', name: 'Switch Role', displayName: 'Switch Role', visible: true },
    { id: 'l3', name: 'Announcements', displayName: 'Announcements', visible: true },
    { id: 'l4', name: 'Show Survey QuestionWise Graph', displayName: 'Survey QuestionWise Graph', visible: true },
    { id: 'l5', name: 'Show Competencies on Dashboard', displayName: 'Competencies', visible: true },
    { id: 'l6', name: 'Dashboard', displayName: 'Dashboard', visible: true },
    { id: 'l7', name: 'Explorer', displayName: 'Explore', visible: true },
    { id: 'l8', name: 'Switch Theme', displayName: 'Switch Theme', visible: true },
    { id: 'l9', name: 'Social', displayName: 'Knowledge Cafe', visible: true },
    { id: 'l10', name: 'My Learning Plans', displayName: 'My Learning Plans', visible: true },
    { id: 'l11', name: 'Learning History', displayName: 'Learning History', visible: true },
    { id: 'l12', name: 'Communication Wall', displayName: 'Communication Wall', visible: true },
    { id: 'l13', name: 'Help Center', displayName: 'Help', visible: true },
    { id: 'l14', name: 'Analytical Dashboard', displayName: 'Analytical Dashboard', visible: true },
    { id: 'l15', name: 'Gamification Lounge', displayName: 'Gamification', visible: true },
  ],
  smtpServers: [
    { id: 'sm1', hostName: 'smtp.example-mail.internal', userName: 'lxp-noreply', fromEmail: 'noreply@example.com', secureConnection: true, status: 'Active', portNumber: 587 },
    { id: 'sm2', hostName: 'smtp-backup.example-mail.internal', userName: 'lxp-alerts', fromEmail: 'alerts@example.com', secureConnection: true, status: 'Inactive', portNumber: 465 },
    { id: 'sm3', hostName: 'relay.example-cloud.internal', userName: 'lxp-digest', fromEmail: 'digest@example.com', secureConnection: true, status: 'Active', portNumber: 587 },
    { id: 'sm4', hostName: 'sandbox.example-mail.internal', userName: 'qa-sender', fromEmail: 'qa@example.com', secureConnection: false, status: 'Inactive', portNumber: 25 },
  ],
  emailTemplates: [
    { id: 'et1', eventTitle: 'User Signup Welcome', mailSubject: 'Welcome to Empowered LXP', body: 'Hello {{UserName}}, your account has been created.', status: 'Active' },
    { id: 'et2', eventTitle: 'OTP Verification', mailSubject: 'Your One-Time Password', body: 'Use OTP {{OTP}} to verify your login request.', status: 'Active' },
    { id: 'et3', eventTitle: 'Password Assistance', mailSubject: 'Reset Your LXP Password', body: 'Click the secure link to reset your password.', status: 'Active' },
    { id: 'et4', eventTitle: 'Concurrency Alert', mailSubject: 'Multiple Active Sessions Detected', body: 'Another login session was detected for your account.', status: 'Active' },
    { id: 'et5', eventTitle: 'Document Updates', mailSubject: 'New Policy Document Published', body: 'A new policy document requires your review.', status: 'Active' },
    { id: 'et6', eventTitle: 'TLS Release Notification', mailSubject: 'New Learning Module Released', body: 'A new course has been assigned in My Learning.', status: 'Inactive' },
  ],
  appParams: [
    { id: 'p1', group: 'General', label: 'Login Gap Reminder to Users (Days)', type: 'number', value: '30' },
    { id: 'p2', group: 'General', label: 'Password Expiry Period (Days)', type: 'number', value: '90' },
    { id: 'p3', group: 'General', label: 'Reset Leaderboard in time (Minutes)', type: 'number', value: '10' },
    { id: 'p4', group: 'General', label: 'Organization Authentication Type', type: 'select', value: 'FormAuthentication', options: ['ADAuthentication', 'FormAuthentication', 'WindowsAuthentication'] },
    { id: 'p5', group: 'General', label: 'Select Application Date Format', type: 'select', value: '21-12-2026', options: ['21 Dec 2026', 'Dec 21 2026', '2026/12/21', '2026-12-21', '21-12-2026', '21/12/2026', '21 12 2026'] },
    { id: 'p6', group: 'General', label: 'Enable Password Complexity & History', type: 'boolean', value: true },
    { id: 'p7', group: 'General', label: 'Enable DarwinBox Sync', type: 'boolean', value: false },
    { id: 'p8', group: 'General', label: 'Rename HRBP Label', type: 'text', value: 'HR Partner' },
    { id: 'p9', group: 'General', label: 'Rename TODO List Label', type: 'text', value: 'TO DO' },
    { id: 'p10', group: 'General', label: 'Show House on Leaderboard', type: 'boolean', value: true },
    { id: 'p11', group: 'General', label: 'Enable Terms & Conditions Prompt', type: 'boolean', value: true },
    { id: 'p12', group: 'General', label: 'Enable Thought for the Day', type: 'boolean', value: true },
    { id: 'p13', group: 'ILT', label: 'Maximum training enrollment requests allow', type: 'number', value: '3' },
    { id: 'p14', group: 'ILT', label: 'Min Trainer Days', type: 'number', value: '13' },
    { id: 'p15', group: 'ILT', label: 'Time interval in minutes for capturing image', type: 'number', value: '1' },
    { id: 'p16', group: 'Email', label: 'Enable Email Notifications', type: 'boolean', value: true },
    { id: 'p17', group: 'SMS', label: 'Enable SMS Notifications', type: 'boolean', value: false },
    { id: 'p18', group: 'Preference', label: 'Allow Users to Change Landing Page', type: 'boolean', value: true },
    { id: 'p19', group: 'Preference', label: 'Show Star Ratings on Course Cards', type: 'boolean', value: true },
    { id: 'p20', group: 'Teams', label: 'Enable L1/L2/L3 TNA Request Flow', type: 'boolean', value: true },
    { id: 'p21', group: 'Teams', label: 'Performance Review Implementation Model', type: 'select', value: 'Self and Supervisor', options: ['Only Supervisor', 'Self and Supervisor', '180 Degree Feedback', '360 Degree Feedback'] },
    { id: 'p22', group: 'Course', label: 'Frequency of Self-Assessment', type: 'select', value: 'Quarterly', options: ['Monthly', 'Quarterly', 'Biannual', 'Annual'] },
    { id: 'p23', group: 'Course', label: 'Show Assessment Review Answers', type: 'boolean', value: true },
    { id: 'p24', group: 'Course', label: 'Enable Competency Subcategory/Subset', type: 'boolean', value: true },
    { id: 'p25', group: 'Course', label: 'Enable API Certificates', type: 'boolean', value: false },
  ],
  categories: [
    { id: 'cat1', code: 'CAT01', name: 'Induction', sequence: 1 },
    { id: 'cat2', code: 'CAT02', name: 'Focus / Power Brand Training', sequence: 2 },
    { id: 'cat3', code: 'CAT03', name: 'Process Training', sequence: 3 },
    { id: 'cat4', code: 'CAT04', name: 'One Day Refresher', sequence: 4 },
    { id: 'cat5', code: 'CAT05', name: 'Assessment Center', sequence: 5 },
    { id: 'cat6', code: 'CAT06', name: 'Development Center', sequence: 6 },
    { id: 'cat7', code: 'CAT07', name: 'Leadership & Management', sequence: 7 },
    { id: 'cat8', code: 'CAT08', name: 'Compliance & Safety', sequence: 8 },
  ],
  lcmsItems: [
    { id: 'lc1', title: 'Brand Positioning Deck Q4', contentType: 'Document', version: 'v2.1', duration: '15 min', status: 'Published', fileName: 'brand-positioning-q4.pdf' },
    { id: 'lc2', title: 'Core Product Knowledge Assessment', contentType: 'Assessment', version: 'v1.4', duration: '20 min', status: 'Published' },
    { id: 'lc3', title: 'Field Onboarding Interactive Tour', contentType: 'SCORM', version: 'v3.0', duration: '25 min', status: 'Published', fileName: 'onboarding-scorm-v3.zip' },
    { id: 'lc4', title: 'Joint Field Work Coaching Demo', contentType: 'Videos', version: 'v1.0', duration: '12 min', status: 'Published', fileName: 'jfw-coaching-demo.mp4' },
    { id: 'lc5', title: 'Quarterly Workshop Feedback Form', contentType: 'Feedback', version: 'v1.2', duration: '5 min', status: 'Published' },
    { id: 'lc6', title: 'Territory Planning Assignment', contentType: 'Assignment', version: 'v1.1', duration: '30 min', status: 'Draft' },
  ],
  iltSchedules: [
    { id: 'il1', course: 'East Region Pilot Workshop', module: 'JFW Coaching Lab', code: 'SCH-2026-101', academy: 'Learning Academy', startDate: '22-12-2026', endDate: '22-12-2026', regEndDate: '21-12-2026', scheduleType: 'VILT', trainer: 'Priya Nair', lastModified: '18-12-2026' },
    { id: 'il2', course: 'Coaching High-Performing Field Teams', module: 'Classroom Simulation', code: 'SCH-2026-104', academy: 'Leadership Faculty', startDate: '30-12-2026', endDate: '30-12-2026', regEndDate: '27-12-2026', scheduleType: 'Classroom', trainer: 'Dr. R. Subramanian', lastModified: '19-12-2026' },
  ],
  questions: [
    { id: 'q1', question: 'What is the recommended first step in Joint Field Work pre-call planning?', type: 'Single Choice', metadata: 'JFW / Coaching', options: ['Review past call notes', 'Pitch new SKU directly', 'Skip distributor visit', 'Close call early'], marks: 2, status: 'Active', lastModified: '15-12-2026' },
    { id: 'q2', question: 'Which of the following practices safeguard confidential customer records?', type: 'Multiple Choice', metadata: 'InfoSec / Privacy', options: ['Strong passwords', 'Locking devices', 'Sharing logins', 'Reporting phishing'], marks: 4, status: 'Active', lastModified: '12-12-2026' },
    { id: 'q3', question: 'Two-factor authentication adds a second verification layer during sign-in.', type: 'True/False', metadata: 'InfoSec / Basics', options: ['True', 'False'], marks: 1, status: 'Active', lastModified: '10-12-2026' },
  ],
  rewardRules: [
    { id: 'rr1', functionName: 'Mobile Daily Login', category: 'Engagement', condition: 'Login via mobile app once per day', points: 10, status: 'Active' },
    { id: 'rr2', functionName: 'Daily Login', category: 'Engagement', condition: 'Web portal daily login bonus', points: 5, status: 'Active' },
    { id: 'rr3', functionName: 'First Time Login', category: 'Onboarding', condition: 'Awarded once on initial login', points: 50, status: 'Active' },
    { id: 'rr4', functionName: 'Boss Mission', category: 'Gamification', condition: 'Complete mandatory track before due date', points: 250, status: 'Active' },
    { id: 'rr5', functionName: 'Mini Mission', category: 'Gamification', condition: 'Finish 2 optional modules in a week', points: 75, status: 'Active' },
    { id: 'rr6', functionName: 'Normal Mission', category: 'Gamification', condition: 'Pass any assessment above 80%', points: 100, status: 'Active' },
    { id: 'rr7', functionName: 'Course Revisit Points', category: 'Retention', condition: 'Revisit completed reference course', points: 15, status: 'Active' },
    { id: 'rr8', functionName: 'Submitted Assignment', category: 'Coursework', condition: 'Upload approved assignment artifact', points: 80, status: 'Active' },
    { id: 'rr9', functionName: 'Course Credit Points', category: 'Completion', condition: 'Complete assigned E-Learning course', points: 100, status: 'Active' },
  ],
  gamificationLevels: [
    { id: 'gl1', description: 'Knight', minPoints: 1, maxPoints: 50 },
    { id: 'gl2', description: 'King', minPoints: 51, maxPoints: 100 },
    { id: 'gl3', description: 'Queen', minPoints: 101, maxPoints: 200 },
    { id: 'gl4', description: 'Master', minPoints: 201, maxPoints: 500 },
    { id: 'gl5', description: 'Grand Master', minPoints: 501, maxPoints: 1000 },
  ],
  competenciesMaster: [],
  policies: [
    { id: 'pol1', policyId: 'POL-2026-01', label: 'Code of Conduct', description: 'Annual ethics and workplace compliance handbook', commonToAll: true, reviewFrequency: 'Annual', ruleId: 'RULE-101' },
  ],
  genericNotifications: [
    { id: 'gn1', title: 'Q4 Mandatory Compliance Reminder', medium: 'Push Notification', createdDate: '19-12-2026', applicability: 'All Active Learners' },
    { id: 'gn2', title: 'December Assessment Window Open', medium: 'Email', createdDate: '15-12-2026', applicability: 'Field Sales Excellence' },
    { id: 'gn3', title: 'Townhall Live Session Invite', medium: 'SMS', createdDate: '12-12-2026', applicability: 'East & West Zones' },
  ],
  announcements: [
    { id: 'an1', fromDate: '01-12-2026', toDate: '31-12-2026', announcement: 'Complete all Q4 mandatory assessments before December 31, 2026 to retain Grand Master club eligibility.' },
    { id: 'an2', fromDate: '15-12-2026', toDate: '28-12-2026', announcement: 'FY27 Capability Roadmap Townhall is scheduled for December 28 at 4:00 PM IST.' },
  ],
  surveys: [
    { id: 'sv1', title: 'Q4 Training Effectiveness Survey', startDate: '01-12-2026', validityDate: '31-12-2026', applicableToAll: true, status: 'Active', lastModified: '10-12-2026' },
    { id: 'sv2', title: 'Workshop Facilitator Feedback', startDate: '10-12-2026', validityDate: '15-01-2027', applicableToAll: false, status: 'Draft', lastModified: '18-12-2026' },
  ],
  adminUsers: [
    {
      id: 'u1',
      userId: 'EMP10042',
      userName: 'Aarav Sharma',
      email: 'aarav.sharma@example.com',
      mobile: '+91 98000 00142',
      status: 'Active',
      locked: false,
      department: 'Field Sales Excellence',
      role: 'Administrator',
      passwordHash: hashPassword('EMP10042', DEMO_DEFAULT_PASSWORD),
      avatarColor: '#12ccd8',
    },
    {
      id: 'u2',
      userId: 'EMP10085',
      userName: 'Ananya Verma',
      email: 'ananya.verma@example.com',
      mobile: '+91 98000 00185',
      status: 'Active',
      locked: false,
      department: 'Brand Marketing',
      role: 'Manager',
      passwordHash: hashPassword('EMP10085', DEMO_DEFAULT_PASSWORD),
      avatarColor: '#e45c44',
    },
    {
      id: 'u3',
      userId: 'EMP10112',
      userName: 'Rohan Mehta',
      email: 'rohan.mehta@example.com',
      mobile: '+91 98000 00212',
      status: 'Active',
      locked: false,
      department: 'Field Sales Excellence',
      role: 'Learner',
      passwordHash: hashPassword('EMP10112', DEMO_DEFAULT_PASSWORD),
      avatarColor: '#1a5799',
    },
    {
      id: 'u4',
      userId: 'EMP10147',
      userName: 'Sneha Kulkarni',
      email: 'sneha.kulkarni@example.com',
      mobile: '+91 98000 00247',
      status: 'Active',
      locked: false,
      department: 'Key Accounts',
      role: 'Learner',
      passwordHash: hashPassword('EMP10147', DEMO_DEFAULT_PASSWORD),
      avatarColor: '#28a745',
    },
    {
      id: 'u5',
      userId: 'EMP10193',
      userName: 'Vikram Joshi',
      email: 'vikram.joshi@example.com',
      mobile: '+91 98000 00293',
      status: 'Inactive',
      locked: true,
      department: 'Commercial Ops',
      role: 'Learner',
      passwordHash: hashPassword('EMP10193', DEMO_DEFAULT_PASSWORD),
      avatarColor: '#6f42c1',
    },
  ],
  assignedTasks: [
    {
      id: 'task-seed-1',
      taskType: 'Course',
      title: 'Complete Data Privacy & Information Security Fundamentals',
      courseId: '1189',
      description: 'Annual mandatory InfoSec module due before end of January.',
      dueDate: '2027-01-31',
      priority: 'High',
      assignedUserIds: ['EMP10042', 'EMP10085', 'EMP10112'],
      completedByUserIds: [],
      createdBy: 'Aarav Sharma',
      createdAt: '20-12-2026',
    },
    {
      id: 'task-seed-2',
      taskType: 'Survey',
      title: 'Submit Q4 Training Effectiveness Survey',
      description: 'Share feedback on Q4 workshops and assessments.',
      dueDate: '2026-12-31',
      priority: 'Medium',
      assignedUserIds: ['EMP10042', 'EMP10112', 'EMP10147'],
      completedByUserIds: ['EMP10147'],
      createdBy: 'Aarav Sharma',
      createdAt: '18-12-2026',
    },
  ],
  userColumnSettings: [
    { id: 'uc1', systemColumn: 'Business', useBlock: true, changedColumn: 'BU', mandatory: true, showInReport: true, showInReportFilter: true, showInAnalytics: true, uniqueValue: false, confidential: false },
    { id: 'uc2', systemColumn: 'Group', useBlock: true, changedColumn: 'ABM Name', mandatory: false, showInReport: true, showInReportFilter: true, showInAnalytics: true, uniqueValue: false, confidential: false },
    { id: 'uc3', systemColumn: 'Area', useBlock: true, changedColumn: 'Area Name', mandatory: true, showInReport: true, showInReportFilter: true, showInAnalytics: true, uniqueValue: false, confidential: false },
    { id: 'uc4', systemColumn: 'Location', useBlock: true, changedColumn: 'Location', mandatory: true, showInReport: true, showInReportFilter: true, showInAnalytics: true, uniqueValue: false, confidential: false },
    { id: 'uc5', systemColumn: 'ConfigurationColumn1', useBlock: true, changedColumn: 'Position Code', mandatory: false, showInReport: true, showInReportFilter: true, showInAnalytics: false, uniqueValue: false, confidential: false },
    { id: 'uc6', systemColumn: 'ConfigurationColumn2', useBlock: true, changedColumn: 'Employee Band', mandatory: false, showInReport: true, showInReportFilter: true, showInAnalytics: true, uniqueValue: false, confidential: false },
    { id: 'uc7', systemColumn: 'ConfigurationColumn3', useBlock: true, changedColumn: 'Manager Employee Code', mandatory: false, showInReport: true, showInReportFilter: false, showInAnalytics: false, uniqueValue: false, confidential: false },
    { id: 'uc8', systemColumn: 'ConfigurationColumn4', useBlock: true, changedColumn: 'Manager Name', mandatory: false, showInReport: true, showInReportFilter: false, showInAnalytics: false, uniqueValue: false, confidential: false },
    { id: 'uc9', systemColumn: 'ConfigurationColumn5', useBlock: true, changedColumn: 'Employee Designation', mandatory: false, showInReport: true, showInReportFilter: true, showInAnalytics: true, uniqueValue: false, confidential: false },
    { id: 'uc10', systemColumn: 'ConfigurationColumn6', useBlock: true, changedColumn: 'Zone Name', mandatory: false, showInReport: true, showInReportFilter: true, showInAnalytics: true, uniqueValue: false, confidential: false },
  ],
  roles: [
    { id: 'r1', name: 'Administrator', roleCode: 'ADMIN', description: 'Full access to configuration, users, courses, and reports' },
    { id: 'r2', name: 'Manager', roleCode: 'MANAGER', description: 'View team progress, reports, and course nominations' },
    { id: 'r3', name: 'Learner', roleCode: 'LEARNER', description: 'Access assigned courses, tasks, catalog, and gamification' },
  ],
  permissions: [
    { id: 'pm1', name: 'Configure Dashboard', group: 'Settings', module: 'Dashboard Config', enabled: true },
    { id: 'pm2', name: 'Manage SMTP Setup', group: 'Settings', module: 'Alerts', enabled: true },
    { id: 'pm3', name: 'Create & Edit Courses', group: 'Course Management', module: 'Course Catalogue', enabled: true },
    { id: 'pm4', name: 'Manage ILT Attendance', group: 'Course Management', module: 'ILT', enabled: true },
    { id: 'pm5', name: 'Manage Competencies Master', group: 'Performance/FRAC', module: 'Competencies', enabled: true },
    { id: 'pm6', name: 'Create & Import Users', group: 'User Management', module: 'User Master', enabled: true },
    { id: 'pm7', name: 'Manage Role Permissions', group: 'User Management', module: 'Roles', enabled: true },
    { id: 'pm8', name: 'Moderate Wallfeed Posts', group: 'Wallfeed Management', module: 'Wallfeed', enabled: true },
    { id: 'pm9', name: 'View Jury Evaluation', group: 'Jury Management/Social', module: 'Social', enabled: false },
    { id: 'pm10', name: 'Export Audit Reports', group: 'Audit Evaluation Reports', module: 'Reports', enabled: true },
  ],
  genericRecords: {},
};

function migrateUsers(users: Array<Partial<AdminUserRow>> | undefined): AdminUserRow[] {
  if (!users || users.length === 0) return DEFAULT_ADMIN_STATE.adminUsers;
  return users.map((u) => {
    const userId = u.userId || `EMP${Math.floor(10000 + Math.random() * 89999)}`;
    return {
      id: u.id || `u-${userId}`,
      userId,
      userName: u.userName || userId,
      email: u.email || `${userId.toLowerCase()}@example.com`,
      mobile: u.mobile || '',
      status: u.status === 'Inactive' ? 'Inactive' : 'Active',
      locked: Boolean(u.locked),
      department: u.department || 'General',
      role: normalizeRole(u.role),
      passwordHash: u.passwordHash || hashPassword(userId, DEMO_DEFAULT_PASSWORD),
      avatarColor: u.avatarColor || pickAvatarColor(userId),
    };
  });
}

function loadAdminState(): AdminState {
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) return DEFAULT_ADMIN_STATE;
    const parsed = JSON.parse(raw) as Partial<AdminState>;
    return {
      ...DEFAULT_ADMIN_STATE,
      ...parsed,
      adminUsers: migrateUsers(parsed.adminUsers),
      assignedTasks: parsed.assignedTasks ?? DEFAULT_ADMIN_STATE.assignedTasks,
    };
  } catch {
    return DEFAULT_ADMIN_STATE;
  }
}

interface AdminContextValue {
  admin: AdminState;
  setAdmin: React.Dispatch<React.SetStateAction<AdminState>>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [admin, setAdmin] = useState<AdminState>(loadAdminState);

  useEffect(() => {
    try {
      localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(admin));
    } catch {
      // ignore quota issues
    }
  }, [admin]);

  return <AdminContext.Provider value={{ admin, setAdmin }}>{children}</AdminContext.Provider>;
};

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
}
