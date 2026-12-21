export type AdminTabId =
  | 'configuration'
  | 'course-management'
  | 'gamification'
  | 'performance'
  | 'reports'
  | 'social'
  | 'user-management';

export interface AdminTile {
  id: string;
  title: string;
  description: string;
  route: string;
}

export interface AdminGroup {
  title: string;
  tiles: AdminTile[];
}

export interface AdminTabDefinition {
  id: AdminTabId;
  label: string;
  icon:
    | 'wrench'
    | 'book'
    | 'gamepad'
    | 'shield'
    | 'table'
    | 'users'
    | 'user';
  groups: AdminGroup[];
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const genericRoute = (tab: AdminTabId, title: string) => `/admin/module/${tab}/${slug(title)}`;

export const ADMIN_TABS: AdminTabDefinition[] = [
  {
    id: 'configuration',
    label: 'Configuration',
    icon: 'wrench',
    groups: [
      {
        title: 'Settings',
        tiles: [
          {
            id: 'dconf',
            title: 'Configure Dashboard',
            description: 'Configure settings for dashboard and menu names',
            route: '/system-configuration/dashboard-configuration',
          },
          {
            id: 'opr',
            title: 'Configure Organization Preferences',
            description: 'Admin can configure organization perferences',
            route: '/system-configuration/organization-preference',
          },
          {
            id: 'lyco',
            title: 'Layout Configuration',
            description: 'Layout menu configuration',
            route: '/layout-configuration',
          },
          {
            id: 'housemst',
            title: 'House Master',
            description: 'Manage House Master detail',
            route: genericRoute('configuration', 'House Master'),
          },
          {
            id: 'actcfg',
            title: 'Account Configuration',
            description: 'Configure Product Name',
            route: genericRoute('configuration', 'Account Configuration'),
          },
        ],
      },
      {
        title: 'Alerts Configuration',
        tiles: [
          {
            id: 'smc',
            title: 'Mail configuration',
            description: 'Set smtp configuration',
            route: '/alert-management/smtp-server-setup',
          },
          {
            id: 'etm',
            title: 'Email Template',
            description: 'Configure email templates',
            route: '/alert-management/email-alert-template',
          },
          {
            id: 'notre',
            title: 'SMS Template',
            description: 'Configure SMS templates',
            route: genericRoute('configuration', 'SMS Template'),
          },
        ],
      },
      {
        title: 'Configurable Parameter',
        tiles: [
          {
            id: 'cp',
            title: 'Application Configuration',
            description: 'Configure settings for application',
            route: '/system-configuration/configurable',
          },
          {
            id: 'ilt_con',
            title: 'ILT Configuration',
            description: 'Configure for ILT',
            route: '/system-configuration/configurable?group=ILT',
          },
          {
            id: 'e_cf',
            title: 'Email Notification configuration',
            description: 'Email Notification configuration',
            route: '/system-configuration/configurable?group=Email',
          },
          {
            id: 'sms_c',
            title: 'SMS Notification configuration',
            description: 'SMS Notification configuration',
            route: '/system-configuration/configurable?group=SMS',
          },
          {
            id: 'prefcon',
            title: 'My Preference Configuration',
            description: 'My Preference Configuration',
            route: '/system-configuration/configurable?group=Preference',
          },
          {
            id: 'tc',
            title: 'Teams Configuration',
            description: 'Teams Configuration',
            route: '/system-configuration/configurable?group=Teams',
          },
          {
            id: 'cc',
            title: 'Course Configuration',
            description: 'Course Configuration',
            route: '/system-configuration/configurable?group=Course',
          },
        ],
      },
      {
        title: 'Migration',
        tiles: [
          {
            id: 'mig-past',
            title: 'Past Course Completion',
            description: 'Import course completion data',
            route: '/data-migrations/past-course-completion',
          },
          {
            id: 'mig-sched',
            title: 'Schedule',
            description: 'Import schedule data',
            route: '/data-migrations/schedule',
          },
          {
            id: 'mig-course',
            title: 'Course/Module',
            description: 'Import course module data',
            route: '/data-migrations/course-module',
          },
          {
            id: 'mig-comp',
            title: 'Competency Data Migration',
            description: 'Competency Data Migration',
            route: '/data-migrations/competency-migration',
          },
        ],
      },
      {
        title: 'Discussion Forum',
        tiles: [
          {
            id: 'forum-rev',
            title: 'Review Discussion Forum Comments',
            description: 'Delete discussion forum comments which are posted by end users',
            route: genericRoute('configuration', 'Review Discussion Forum Comments'),
          },
        ],
      },
      {
        title: 'Email Reminders',
        tiles: [
          {
            id: 'email-rem',
            title: 'Course wise reminder mail',
            description: 'Course wise reminder mail to incomplete users',
            route: genericRoute('configuration', 'Course wise reminder mail'),
          },
        ],
      },
      {
        title: 'Third Party Integration',
        tiles: [
          {
            id: 'degreed',
            title: 'Degreed',
            description: 'Integrate with degreed',
            route: genericRoute('configuration', 'Degreed'),
          },
        ],
      },
    ],
  },
  {
    id: 'course-management',
    label: 'Course Management',
    icon: 'book',
    groups: [
      {
        title: 'Course',
        tiles: [
          {
            id: 'cm-cat-list',
            title: 'Course Catalogue',
            description: 'Create and manage courses',
            route: '/course-management/course',
          },
          {
            id: 'cm-module',
            title: 'Module',
            description: 'Create and manage modules',
            route: genericRoute('course-management', 'Module'),
          },
          {
            id: 'cm-lcms',
            title: 'LCMS',
            description: 'Create and manage content',
            route: '/lcms',
          },
          {
            id: 'cm-category',
            title: 'Course Category',
            description: 'Create and manage categories',
            route: '/course-management',
          },
          {
            id: 'cm-subcat',
            title: 'Course Subcategories',
            description: 'Create and manage subcategories',
            route: genericRoute('course-management', 'Course Subcategories'),
          },
          {
            id: 'cm-attempts',
            title: 'Assessment Attempt Management',
            description: 'Addtional Assessment Attempt Management',
            route: genericRoute('course-management', 'Assessment Attempt Management'),
          },
          {
            id: 'cm-topic-assoc',
            title: 'Module Topic Association',
            description: 'Module Topic Association',
            route: genericRoute('course-management', 'Module Topic Association'),
          },
          {
            id: 'cm-subset',
            title: 'Subset of Subcategories',
            description: 'Create and manage subset of subcategories',
            route: genericRoute('course-management', 'Subset of Subcategories'),
          },
          {
            id: 'cm-micro',
            title: 'Microlearning For Mobile',
            description: 'Microlearning for mobile.',
            route: genericRoute('course-management', 'Microlearning For Mobile'),
          },
        ],
      },
      {
        title: 'Course Applicability',
        tiles: [
          {
            id: 'ca-enroll',
            title: 'Enroll Users',
            description: 'Enroll courses to users.',
            route: '/accessibility-rule',
          },
          {
            id: 'ca-template',
            title: 'Applicability Template',
            description: 'Create applicability template',
            route: genericRoute('course-management', 'Applicability Template'),
          },
          {
            id: 'ca-import',
            title: 'Course Applicability Import',
            description: 'Import course applicability data',
            route: '/data-migrations/course-applicability-import',
          },
          {
            id: 'ca-req',
            title: 'User Requested Courses',
            description: 'Managing courses requests',
            route: genericRoute('course-management', 'User Requested Courses'),
          },
          {
            id: 'ca-todo',
            title: 'Assign task in To-Do',
            description: 'Assign task courses/survey in to-do list',
            route: genericRoute('course-management', 'Assign task in To-Do'),
          },
          {
            id: 'ca-remove',
            title: 'Remove Course Applicability',
            description: 'Remove Course Applicability',
            route: genericRoute('course-management', 'Remove Course Applicability'),
          },
        ],
      },
      {
        title: 'ILT',
        tiles: [
          {
            id: 'ilt-sched',
            title: 'Schedules',
            description: 'Manage schedules',
            route: '/course-management/ilt-schedule-management',
          },
          {
            id: 'ilt-nom',
            title: 'Nominate',
            description: 'Manage nominate',
            route: genericRoute('course-management', 'Nominate'),
          },
          {
            id: 'ilt-att',
            title: 'Attendance',
            description: 'Manage attendance',
            route: genericRoute('course-management', 'Attendance'),
          },
          {
            id: 'ilt-place',
            title: 'Training Place List',
            description: 'Manage training place list',
            route: genericRoute('course-management', 'Training Place List'),
          },
          {
            id: 'ilt-req',
            title: 'Schedule Request',
            description: 'Manage schedules requests',
            route: genericRoute('course-management', 'Schedule Request'),
          },
          {
            id: 'ilt-topics',
            title: 'Topics',
            description: 'Topics',
            route: genericRoute('course-management', 'Topics'),
          },
          {
            id: 'ilt-batches',
            title: 'Batches',
            description: 'Create and manage Batches',
            route: genericRoute('course-management', 'Batches'),
          },
          {
            id: 'ilt-batch-req',
            title: 'Batch Requests',
            description: 'Manage Users Batch Requests',
            route: genericRoute('course-management', 'Batch Requests'),
          },
        ],
      },
      {
        title: 'Question Repository',
        tiles: [
          {
            id: 'qr-assess',
            title: 'Assessment Question',
            description: 'Add question for assessment',
            route: '/assessment',
          },
          {
            id: 'qr-feedback',
            title: 'Feedback Question',
            description: 'Add question for feedback',
            route: genericRoute('course-management', 'Feedback Question'),
          },
        ],
      },
      {
        title: 'Assignment Management',
        tiles: [
          {
            id: 'am-details',
            title: 'Assignment Details',
            description: 'Assignment Details Management',
            route: genericRoute('course-management', 'Assignment Details'),
          },
        ],
      },
    ],
  },
  {
    id: 'gamification',
    label: 'Gamification',
    icon: 'gamepad',
    groups: [
      {
        title: 'Gamification',
        tiles: [
          {
            id: 'gam-rp',
            title: 'Reward Points Setting',
            description: 'Manage reward points setting',
            route: '/system-configuration/reward-points',
          },
          {
            id: 'gam-happy',
            title: 'Happy Learning Hours Settings',
            description: 'Manage happy learning hours settings',
            route: genericRoute('gamification', 'Happy Learning Hours Settings'),
          },
          {
            id: 'gam-levels',
            title: 'Gamification Levels',
            description: 'Manage gamification levels',
            route: '/system-configuration/gamification-level',
          },
          {
            id: 'gam-days',
            title: 'Number of days login settings',
            description: 'Manage number of days login settings',
            route: genericRoute('gamification', 'Number of days login settings'),
          },
          {
            id: 'gam-hours',
            title: 'Number of hours login settings',
            description: 'Manage number of hours login settings',
            route: genericRoute('gamification', 'Number of hours login settings'),
          },
        ],
      },
    ],
  },
  {
    id: 'performance',
    label: 'Performance',
    icon: 'shield',
    groups: [
      {
        title: 'Competencies Management',
        tiles: [
          {
            id: 'perf-cat',
            title: 'Competencies Categories',
            description: 'Manage competencies categories',
            route: genericRoute('performance', 'Competencies Categories'),
          },
          {
            id: 'perf-master',
            title: 'Competencies Master',
            description: 'Manage competencies master',
            route: '/competency-management/competencies-master',
          },
          {
            id: 'perf-level',
            title: 'Competencies level',
            description: 'Manage competencies level',
            route: genericRoute('performance', 'Competencies level'),
          },
          {
            id: 'perf-map',
            title: 'Competencies Mapping',
            description: 'Manage competencies mapping',
            route: genericRoute('performance', 'Competencies Mapping'),
          },
          {
            id: 'perf-role-comp',
            title: 'Role Competencies',
            description: 'Assign Competencies to Job Role',
            route: genericRoute('performance', 'Role Competencies'),
          },
          {
            id: 'perf-job-role',
            title: 'Job Role',
            description: 'Manage Job Role',
            route: genericRoute('performance', 'Job Role'),
          },
          {
            id: 'perf-role-course',
            title: 'Role Wise Courses',
            description: 'Role Wise Courses',
            route: genericRoute('performance', 'Role Wise Courses'),
          },
          {
            id: 'perf-jd',
            title: 'Job Description View',
            description: 'View Job Description Document',
            route: genericRoute('performance', 'Job Description View'),
          },
        ],
      },
      {
        title: 'HR Content Managment',
        tiles: [
          {
            id: 'hr-books',
            title: 'Central Book Library',
            description: 'Manage central book library',
            route: genericRoute('performance', 'Central Book Library'),
          },
          {
            id: 'hr-policy',
            title: 'Policy document',
            description: 'Manage policy document',
            route: '/hr-management/policy-document',
          },
        ],
      },
      {
        title: 'Notification',
        tiles: [
          {
            id: 'perf-notif',
            title: 'Generic Notification',
            description: 'Generic Notification',
            route: '/generic-notification',
          },
        ],
      },
    ],
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: 'table',
    groups: [
      {
        title: 'Course Completion',
        tiles: [
          {
            id: 'rep-cpr',
            title: 'Course Progress Report',
            description: 'Generate course progress report of users.',
            route: '/report-data-analysis/course-completion-report',
          },
          {
            id: 'rep-ccdr',
            title: 'Course Completion Details Report',
            description: 'Generate course completion details report of users.',
            route: '/report-data-analysis/course-completion-details-report',
          },
          {
            id: 'rep-ulr',
            title: 'User Learning Report',
            description: 'Generate user learning report',
            route: '/report-data-analysis/user-learning-report',
          },
          {
            id: 'rep-accr',
            title: 'All Courses Completion Report',
            description: 'All Courses Completion Report',
            route: '/report-data-analysis/all-courses-completion-report',
          },
        ],
      },
      {
        title: 'Assessment Report',
        tiles: [
          {
            id: 'rep-ars',
            title: 'Assessment Result Sheet',
            description: 'Generate assessment result sheet',
            route: '/report-data-analysis/assessment-resultsheet-report',
          },
          {
            id: 'rep-uars',
            title: 'User Assessment Result Sheet',
            description: 'Generate user assessment result sheet',
            route: '/report-data-analysis/user-assessment-resultsheet-report',
          },
        ],
      },
      {
        title: 'Quiz',
        tiles: [
          {
            id: 'rep-test',
            title: 'Test Result report',
            description: 'Generate test result report',
            route: '/report-data-analysis/test-result-report',
          },
          {
            id: 'rep-qqw',
            title: 'Quiz Question Wise Report',
            description: 'Generate quiz question wise report',
            route: '/report-data-analysis/quiz-question-wise-report',
          },
        ],
      },
      {
        title: 'Survey',
        tiles: [
          {
            id: 'rep-sqw',
            title: 'Survey Question Wise Report',
            description: 'Generate survey question wise report',
            route: '/report-data-analysis/survey-question-wise-report',
          },
          {
            id: 'rep-sfr',
            title: 'Survey Feedback report',
            description: 'Generate survey feedback report',
            route: '/report-data-analysis/survey-feedback-report',
          },
          {
            id: 'rep-uss',
            title: 'User Survey Sheet Report',
            description: 'Generate user survey sheet report',
            route: '/report-data-analysis/user-survey-sheet-report',
          },
          {
            id: 'rep-sar',
            title: 'Survey Applicability Report',
            description: 'Generate Survey Applicability Report',
            route: '/report-data-analysis/survey-applicability-report',
          },
        ],
      },
      {
        title: 'Feedback Report',
        tiles: [
          {
            id: 'rep-mer',
            title: 'Manager Evaluation Report',
            description: 'Manager Evaluation Report',
            route: '/report-data-analysis/manager-evaluation-report',
          },
          {
            id: 'rep-ufr',
            title: 'User Feedback Report',
            description: 'Generate user feeback report',
            route: '/report-data-analysis/user-feedback-report',
          },
          {
            id: 'rep-fsr',
            title: 'Feedback Status Report',
            description: 'Generate feedback status report',
            route: '/report-data-analysis/feedback-status-report',
          },
          {
            id: 'rep-crr',
            title: 'Course Rating Report',
            description: 'Generate migrated data status reprts',
            route: '/report-data-analysis/course-rating-report',
          },
          {
            id: 'rep-far',
            title: 'Feedback Aggregation Report',
            description: 'Feedback Aggregation Report',
            route: '/report-data-analysis/feedback-aggregation-report',
          },
          {
            id: 'rep-uwfar',
            title: 'User Wise Feedback Aggregation Report',
            description: 'User Wise Feedback Aggregation Report',
            route: '/report-data-analysis/user-wise-feedback-aggregation-report',
          },
        ],
      },
      {
        title: 'Login Reports',
        tiles: [
          {
            id: 'rep-dwls',
            title: 'Day wise User Login Statistics',
            description: 'Generate day wise user login statistics report',
            route: '/report-data-analysis/day-wise-user-login-statistics',
          },
          {
            id: 'rep-uwld',
            title: 'User Wise Login Details Report',
            description: 'Generate userwise login details report',
            route: '/report-data-analysis/user-wise-login-details-report',
          },
          {
            id: 'rep-lih',
            title: 'Logged in History Report',
            description: 'Generate logged in users data by date',
            route: '/report-data-analysis/logged-in-history-report',
          },
          {
            id: 'rep-uts',
            title: 'User Time Spent Report',
            description: 'Generate User Total Time Spent Report',
            route: '/report-data-analysis/user-time-spent-report',
          },
          {
            id: 'rep-ul',
            title: 'User Login Report',
            description: 'User Login Report',
            route: '/report-data-analysis/user-login-report',
          },
          {
            id: 'rep-unl',
            title: 'User Not Logged Report',
            description: 'User Not Logged Report',
            route: '/report-data-analysis/user-not-logged-report',
          },
        ],
      },
      {
        title: 'HRMS Report',
        tiles: [
          {
            id: 'rep-dmr',
            title: 'Data Migration Report',
            description: 'Generate Migrated Data Status Report',
            route: '/report-data-analysis/data-migration-report',
          },
        ],
      },
      {
        title: 'ILT Report',
        tiles: [
          {
            id: 'rep-tar',
            title: 'Training Attendance Report',
            description: 'Generate Training Attendance Report',
            route: '/report-data-analysis/training-attendance-report',
          },
          {
            id: 'rep-asr',
            title: 'Attendance Summary Report',
            description: 'Generate Attendance Summary Report',
            route: '/report-data-analysis/attendance-summary-report',
          },
          {
            id: 'rep-reg',
            title: 'Registration Report',
            description: 'Generate Registration Report',
            route: '/report-data-analysis/registration-report',
          },
          {
            id: 'rep-regstat',
            title: 'Registration status report',
            description: 'Generate Registration status report',
            route: '/report-data-analysis/registration-status-report',
          },
          {
            id: 'rep-its',
            title: 'Internal trainers schedule report',
            description: 'Generate Internal trainers schedule report',
            route: '/report-data-analysis/internal-trainers-schedule-report',
          },
          {
            id: 'rep-twcd',
            title: 'TrainerWise Course Details Report',
            description: 'TrainerWise Course Details Report',
            route: '/report-data-analysis/trainerwise-course-details-report',
          },
          {
            id: 'rep-twa',
            title: 'Topic Wise Attendance Report',
            description: 'Topic Wise Attendance Report',
            route: '/report-data-analysis/topic-wise-attendance-report',
          },
          {
            id: 'rep-tfr',
            title: 'Topic Feedback Report',
            description: 'Topic Feedback Report',
            route: '/report-data-analysis/topic-feedback-report',
          },
          {
            id: 'rep-adr',
            title: 'Attendance Details Report',
            description: 'Generate Attendance Details Report',
            route: '/report-data-analysis/attendance-details-report',
          },
          {
            id: 'rep-iltr',
            title: 'ILT Training Report',
            description: 'ILT Training Report',
            route: '/report-data-analysis/ilt-training-report',
          },
        ],
      },
      {
        title: 'Opinion Poll Report',
        tiles: [
          {
            id: 'rep-opr',
            title: 'Opinion Poll Report',
            description: 'Generate Opinion Poll Report',
            route: '/report-data-analysis/opinion-poll-report',
          },
        ],
      },
      {
        title: 'Reward Points Reports',
        tiles: [
          {
            id: 'rep-rpr',
            title: 'Reward Points Detail and Summary Report',
            description: 'Reward Points Detail and Summary Report',
            route: '/report-data-analysis/reward-points-detail-and-summary-report',
          },
        ],
      },
    ],
  },
  {
    id: 'social',
    label: 'Social',
    icon: 'users',
    groups: [
      {
        title: 'Wallfeed Management',
        tiles: [
          {
            id: 'soc-wall',
            title: 'Wallfeed Admin',
            description: 'Manage Wallfeed',
            route: '/wallfeed',
          },
        ],
      },
      {
        title: 'Product FAB Management',
        tiles: [
          {
            id: 'soc-profab-a',
            title: 'Profab Admin',
            description: 'Manage Product FAB',
            route: genericRoute('social', 'Profab Admin'),
          },
          {
            id: 'soc-profab-o',
            title: 'Profab Owner',
            description: 'Manage Product FAB',
            route: genericRoute('social', 'Profab Owner'),
          },
          {
            id: 'soc-profab-u',
            title: 'Profab User',
            description: 'View Product FAB',
            route: genericRoute('social', 'Profab User'),
          },
        ],
      },
      {
        title: 'Work Diary Management',
        tiles: [
          {
            id: 'soc-wd',
            title: 'Work Diary',
            description: 'Manage Work Diary',
            route: genericRoute('social', 'Work Diary'),
          },
        ],
      },
      {
        title: 'Notification',
        tiles: [
          {
            id: 'soc-notif',
            title: 'Generic Notification',
            description: 'Generic Notification',
            route: '/generic-notification',
          },
        ],
      },
      {
        title: 'Gadgets',
        tiles: [
          {
            id: 'gad-media',
            title: 'Media Library',
            description: 'Manage media library',
            route: genericRoute('social', 'Media Library'),
          },
          {
            id: 'gad-pub',
            title: 'Publications',
            description: 'Manage publications',
            route: genericRoute('social', 'Publications'),
          },
          {
            id: 'gad-art',
            title: 'Interesting Articles',
            description: 'Manage interesting articles',
            route: genericRoute('social', 'Interesting Articles'),
          },
          {
            id: 'gad-poll',
            title: 'Opinion Poll Management',
            description: 'Manage opinion poll management',
            route: genericRoute('social', 'Opinion Poll Management'),
          },
          {
            id: 'gad-orgmsg',
            title: 'Organization Messages',
            description: 'Manage Organization Messages',
            route: genericRoute('social', 'Organization Messages'),
          },
          {
            id: 'gad-ann',
            title: 'Announcements',
            description: 'Manage announcements',
            route: '/gadget-management/announcement',
          },
          {
            id: 'gad-thought',
            title: 'Thought for the day!',
            description: 'Manage thought for the day!',
            route: genericRoute('social', 'Thought for the day!'),
          },
          {
            id: 'gad-news',
            title: 'News Updates',
            description: 'Manage news updates',
            route: genericRoute('social', 'News Updates'),
          },
        ],
      },
      {
        title: 'Quiz',
        tiles: [
          {
            id: 'quiz-mgmt',
            title: 'Quiz Management',
            description: 'Manage quiz management',
            route: genericRoute('social', 'Quiz Management'),
          },
          {
            id: 'quiz-qmgmt',
            title: 'Quiz Questions Management',
            description: 'Manage quiz questions management',
            route: genericRoute('social', 'Quiz Questions Management'),
          },
        ],
      },
      {
        title: 'Survey',
        tiles: [
          {
            id: 'surv-mgmt',
            title: 'Survey Management',
            description: 'Manage survey management',
            route: '/gadget-management/survey-management',
          },
          {
            id: 'surv-qmgmt',
            title: 'Survey Question Management',
            description: 'Manage survey question management',
            route: '/gadget-management/survey-management?tab=questions',
          },
          {
            id: 'surv-app',
            title: 'Survey Applicability',
            description: 'Survey Applicability',
            route: '/gadget-management/survey-management?tab=mapping',
          },
        ],
      },
      {
        title: 'Suggestions Management',
        tiles: [
          {
            id: 'sug-mgmt',
            title: 'Suggestion',
            description: 'Suggestion',
            route: '/mysuggestion',
          },
        ],
      },
    ],
  },
  {
    id: 'user-management',
    label: 'User Management',
    icon: 'user',
    groups: [
      {
        title: 'User',
        tiles: [
          {
            id: 'um-col',
            title: 'Configuration Column Details',
            description: 'Add,Edit Configuration Column Details',
            route: genericRoute('user-management', 'Configuration Column Details'),
          },
          {
            id: 'um-ext',
            title: 'External User Registration',
            description: 'Registration for External users',
            route: genericRoute('user-management', 'External User Registration'),
          },
          {
            id: 'um-users',
            title: 'User Management',
            description: 'Create,import & manage users of organization',
            route: '/user-management/user',
          },
          {
            id: 'um-settings',
            title: 'User Configuration',
            description: 'Configure user organization columns',
            route: '/user-management/user-setting',
          },
          {
            id: 'um-deleted',
            title: 'Deleted Users',
            description: 'Deleted Users',
            route: genericRoute('user-management', 'Deleted Users'),
          },
        ],
      },
      {
        title: 'Role',
        tiles: [
          {
            id: 'um-roles',
            title: 'Roles',
            description: 'Manage roles and assign permissions',
            route: '/role-permissions',
          },
          {
            id: 'um-perms',
            title: 'User Permission',
            description: 'User Permission',
            route: '/role-permissions/user-permission',
          },
        ],
      },
    ],
  },
];

export const LCMS_CONTENT_COUNTS = [
  { label: 'SCORM', count: 23, color: '#1a5799' },
  { label: 'Non SCORM', count: 0, color: '#6c757d' },
  { label: 'H5P', count: 0, color: '#6f42c1' },
  { label: 'Document', count: 387, color: '#28a745' },
  { label: 'Videos', count: 12, color: '#dc3545' },
  { label: 'Podcast', count: 0, color: '#fd7e14' },
  { label: 'Youtube Videos', count: 8, color: '#e62117' },
  { label: 'External Content', count: 0, color: '#17a2b8' },
  { label: 'Images', count: 0, color: '#20c997' },
  { label: 'Microlearning', count: 0, color: '#0d6efd' },
  { label: 'Assessment', count: 720, color: '#8b0000' },
  { label: 'Competency Test', count: 0, color: '#525d69' },
  { label: 'Feedback', count: 13, color: '#f5a623' },
  { label: 'Emoji Feedback', count: 0, color: '#e83e8c' },
  { label: 'Checklist Survey', count: 0, color: '#6610f2' },
  { label: 'xAPI/CMI5', count: 0, color: '#29363d' },
  { label: 'Learning Mastery', count: 0, color: '#007bff' },
  { label: 'Assignment', count: 38, color: '#e85c0f' },
];

export const LANDING_PAGE_OPTIONS = [
  'Administration',
  'My Learning',
  'Personalized Dashboard',
  'My Dashboard',
  'Knowledge Cafe',
  'Explore',
  'Gamification',
  'Dashboard v2',
  'Development Programs',
];

export const LANGUAGE_OPTIONS = [
  'English',
  'Hindi',
  'Marathi',
  'Arabic',
  'Kannada',
  'Spanish',
  'Russian',
  'Bengali',
  'Odia',
  'Assamese',
  'French(Canadian)',
  'Telugu',
  'Malayalam',
];

export const REPORT_CATEGORIES = [
  'Select a Course Category',
  'Induction',
  'Focus / Power Brand Training',
  'Process Training',
  'One Day Refresher',
  'Assessment Center',
  'Development Center',
  'Skill Training',
  'Mandatory Modules',
];

export function findTileByRoute(pathname: string): { tab: AdminTabDefinition; tile: AdminTile } | null {
  for (const tab of ADMIN_TABS) {
    for (const group of tab.groups) {
      for (const tile of group.tiles) {
        if (tile.route.split('?')[0] === pathname) {
          return { tab, tile };
        }
      }
    }
  }
  return null;
}
