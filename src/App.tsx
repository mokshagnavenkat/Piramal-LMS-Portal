import React from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { LMSProvider, useLMS } from './context/LMSContext';
import { AdminProvider } from './context/AdminContext';
import { AppShell } from './components/AppShell';
import { LoginPage } from './pages/LoginPage';
import { PasswordAssistancePage } from './pages/PasswordAssistancePage';
import { DashboardPage } from './pages/DashboardPage';
import { MyCoursesPage } from './pages/MyCoursesPage';
import { CatalogPage } from './pages/CatalogPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { ExplorePage } from './pages/ExplorePage';
import { GamificationPage } from './pages/GamificationPage';
import { KnowledgeCafePage } from './pages/KnowledgeCafePage';
import { CompetenciesPage } from './pages/CompetenciesPage';
import { CalendarPage } from './pages/CalendarPage';
import { LearningPlansPage } from './pages/LearningPlansPage';
import { LearningHistoryPage } from './pages/LearningHistoryPage';
import { SupportPage } from './pages/SupportPage';
import { AnalyticalDashboardPage } from './pages/AnalyticalDashboardPage';
import { HelpPage } from './pages/HelpPage';
import { CommunicationWallPage } from './pages/CommunicationWallPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { MyTeamPage } from './pages/MyTeamPage';
import { UserProfilePage } from './pages/UserProfilePage';
import { PreferencesPage } from './pages/PreferencesPage';
import { RewardPointsPage } from './pages/RewardPointsPage';
import { AdminPage } from './pages/AdminPage';
import {
  AppConfigParamsPage,
  DashboardConfigPage,
  DataMigrationPage,
  EmailTemplatePage,
  LayoutConfigPage,
  OrgPreferencePage,
  SmtpConfigPage,
} from './pages/admin/AdminConfigPages';
import {
  AdminCourseCataloguePage,
  ApplicabilityRulesPage,
  AssessmentQuestionsPage,
  AssignTaskPage,
  CourseCategoryAdminPage,
  IltScheduleAdminPage,
  LcmsPage,
} from './pages/admin/AdminCoursePages';
import {
  AnnouncementsAdminPage,
  CompetenciesMasterPage,
  GamificationLevelAdminPage,
  GenericNotificationPage,
  PolicyDocumentPage,
  RewardPointsAdminPage,
  SurveyManagementPage,
} from './pages/admin/AdminGamificationPerfSocialPages';
import {
  AdminReportPage,
  GenericAdminModulePage,
  RolesManagementPage,
  UserMasterPage,
  UserPermissionsPage,
  UserSettingsPage,
} from './pages/admin/AdminReportsUsersPages';

const ProtectedLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useLMS();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <AppShell>{children}</AppShell>;
};

const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, user } = useLMS();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user.role !== 'Administrator') {
    return (
      <AppShell>
        <div className="lxp-card max-w-lg mx-auto mt-10 p-8 text-center space-y-3">
          <ShieldAlert className="w-10 h-10 text-[#e85c0f] mx-auto" />
          <h1 className="text-lg font-bold text-[#333] dark:text-white">Access Restricted</h1>
          <p className="text-xs text-[#6c757d] dark:text-gray-300 leading-relaxed">
            You are currently signed in as <strong>{user.name}</strong> ({user.role}). The
            Administration console requires the <strong>Administrator</strong> role.
          </p>
          <Link
            to="/mydashboard"
            className="inline-block px-5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold hover:bg-[#134276]"
          >
            Return to Dashboard
          </Link>
        </div>
      </AppShell>
    );
  }
  return <AppShell>{children}</AppShell>;
};

const RootRedirect: React.FC = () => {
  const { isAuthenticated } = useLMS();
  return <Navigate to={isAuthenticated ? '/mydashboard' : '/login'} replace />;
};

const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/" element={<RootRedirect />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/password-assistance" element={<PasswordAssistancePage />} />

    {/* Full-screen Gamification route without global shell */}
    <Route path="/gamification/gamification" element={<GamificationPage />} />

    {/* Learner routes */}
    <Route path="/mydashboard" element={<ProtectedLayout><DashboardPage /></ProtectedLayout>} />
    <Route path="/mycourses" element={<ProtectedLayout><MyCoursesPage /></ProtectedLayout>} />
    <Route path="/coursecatalogue" element={<ProtectedLayout><CatalogPage /></ProtectedLayout>} />
    <Route path="/myCourseModule/:id" element={<ProtectedLayout><CourseDetailPage /></ProtectedLayout>} />
    <Route path="/dashboard-categories" element={<ProtectedLayout><ExplorePage /></ProtectedLayout>} />
    <Route path="/socialv1" element={<ProtectedLayout><KnowledgeCafePage /></ProtectedLayout>} />
    <Route path="/my-competencies" element={<ProtectedLayout><CompetenciesPage /></ProtectedLayout>} />
    <Route path="/my-calender" element={<ProtectedLayout><CalendarPage /></ProtectedLayout>} />
    <Route path="/tna/my-enrollment-request" element={<ProtectedLayout><LearningPlansPage /></ProtectedLayout>} />
    <Route path="/mylearning-history" element={<ProtectedLayout><LearningHistoryPage /></ProtectedLayout>} />
    <Route path="/mysupport-request/my-support-request" element={<ProtectedLayout><SupportPage mode="tickets" /></ProtectedLayout>} />
    <Route path="/mysuggestion" element={<ProtectedLayout><SupportPage mode="suggestions" /></ProtectedLayout>} />
    <Route path="/analytical-dashboard" element={<ProtectedLayout><AnalyticalDashboardPage /></ProtectedLayout>} />
    <Route path="/help" element={<ProtectedLayout><HelpPage /></ProtectedLayout>} />
    <Route path="/wallfeed" element={<ProtectedLayout><CommunicationWallPage /></ProtectedLayout>} />
    <Route path="/leaderboard" element={<ProtectedLayout><LeaderboardPage /></ProtectedLayout>} />
    <Route path="/myteam" element={<ProtectedLayout><MyTeamPage /></ProtectedLayout>} />
    <Route path="/userprofile" element={<ProtectedLayout><UserProfilePage /></ProtectedLayout>} />
    <Route path="/my-preference" element={<ProtectedLayout><PreferencesPage /></ProtectedLayout>} />
    <Route path="/my-reward-points" element={<ProtectedLayout><RewardPointsPage /></ProtectedLayout>} />

    {/* Administration Console (/admin) & Sub-Routes (Administrator role only) */}
    <Route path="/admin" element={<AdminRoute><AdminPage /></AdminRoute>} />

    {/* Tab 1: Configuration */}
    <Route path="/system-configuration/dashboard-configuration" element={<AdminRoute><DashboardConfigPage /></AdminRoute>} />
    <Route path="/system-configuration/organization-preference" element={<AdminRoute><OrgPreferencePage /></AdminRoute>} />
    <Route path="/layout-configuration" element={<AdminRoute><LayoutConfigPage /></AdminRoute>} />
    <Route path="/alert-management/smtp-server-setup" element={<AdminRoute><SmtpConfigPage /></AdminRoute>} />
    <Route path="/alert-management/email-alert-template" element={<AdminRoute><EmailTemplatePage /></AdminRoute>} />
    <Route path="/system-configuration/configurable" element={<AdminRoute><AppConfigParamsPage /></AdminRoute>} />
    <Route path="/data-migrations/:kind" element={<AdminRoute><DataMigrationPage /></AdminRoute>} />

    {/* Tab 2: Course Management */}
    <Route path="/course-management/course" element={<AdminRoute><AdminCourseCataloguePage /></AdminRoute>} />
    <Route path="/lcms" element={<AdminRoute><LcmsPage /></AdminRoute>} />
    <Route path="/course-management" element={<AdminRoute><CourseCategoryAdminPage /></AdminRoute>} />
    <Route path="/accessibility-rule" element={<AdminRoute><ApplicabilityRulesPage /></AdminRoute>} />
    <Route path="/admin/module/course-management/assign-task-in-to-do" element={<AdminRoute><AssignTaskPage /></AdminRoute>} />
    <Route path="/course-management/ilt-schedule-management" element={<AdminRoute><IltScheduleAdminPage /></AdminRoute>} />
    <Route path="/assessment" element={<AdminRoute><AssessmentQuestionsPage /></AdminRoute>} />

    {/* Tab 3: Gamification */}
    <Route path="/system-configuration/reward-points" element={<AdminRoute><RewardPointsAdminPage /></AdminRoute>} />
    <Route path="/system-configuration/gamification-level" element={<AdminRoute><GamificationLevelAdminPage /></AdminRoute>} />

    {/* Tab 4: Performance */}
    <Route path="/competency-management/competencies-master" element={<AdminRoute><CompetenciesMasterPage /></AdminRoute>} />
    <Route path="/hr-management/policy-document" element={<AdminRoute><PolicyDocumentPage /></AdminRoute>} />
    <Route path="/generic-notification" element={<AdminRoute><GenericNotificationPage /></AdminRoute>} />

    {/* Tab 5: Reports */}
    <Route path="/report-data-analysis/:reportSlug" element={<AdminRoute><AdminReportPage /></AdminRoute>} />

    {/* Tab 6: Social */}
    <Route path="/gadget-management/announcement" element={<AdminRoute><AnnouncementsAdminPage /></AdminRoute>} />
    <Route path="/gadget-management/survey-management" element={<AdminRoute><SurveyManagementPage /></AdminRoute>} />

    {/* Tab 7: User Management */}
    <Route path="/user-management/user" element={<AdminRoute><UserMasterPage /></AdminRoute>} />
    <Route path="/user-management/user-setting" element={<AdminRoute><UserSettingsPage /></AdminRoute>} />
    <Route path="/role-permissions" element={<AdminRoute><RolesManagementPage /></AdminRoute>} />
    <Route path="/role-permissions/user-permission" element={<AdminRoute><UserPermissionsPage /></AdminRoute>} />

    {/* Generic CRUD route covering all remaining admin tiles */}
    <Route path="/admin/module/:tab/:slug" element={<AdminRoute><GenericAdminModulePage /></AdminRoute>} />

    <Route path="*" element={<RootRedirect />} />
  </Routes>
);

export default function App() {
  return (
    <AdminProvider>
      <LMSProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </LMSProvider>
    </AdminProvider>
  );
}
