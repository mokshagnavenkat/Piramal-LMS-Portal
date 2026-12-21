import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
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

    {/* Administration Console (/admin) & Exact Sub-Routes */}
    <Route path="/admin" element={<ProtectedLayout><AdminPage /></ProtectedLayout>} />

    {/* Tab 1: Configuration */}
    <Route path="/system-configuration/dashboard-configuration" element={<ProtectedLayout><DashboardConfigPage /></ProtectedLayout>} />
    <Route path="/system-configuration/organization-preference" element={<ProtectedLayout><OrgPreferencePage /></ProtectedLayout>} />
    <Route path="/layout-configuration" element={<ProtectedLayout><LayoutConfigPage /></ProtectedLayout>} />
    <Route path="/alert-management/smtp-server-setup" element={<ProtectedLayout><SmtpConfigPage /></ProtectedLayout>} />
    <Route path="/alert-management/email-alert-template" element={<ProtectedLayout><EmailTemplatePage /></ProtectedLayout>} />
    <Route path="/system-configuration/configurable" element={<ProtectedLayout><AppConfigParamsPage /></ProtectedLayout>} />
    <Route path="/data-migrations/:kind" element={<ProtectedLayout><DataMigrationPage /></ProtectedLayout>} />

    {/* Tab 2: Course Management */}
    <Route path="/course-management/course" element={<ProtectedLayout><AdminCourseCataloguePage /></ProtectedLayout>} />
    <Route path="/lcms" element={<ProtectedLayout><LcmsPage /></ProtectedLayout>} />
    <Route path="/course-management" element={<ProtectedLayout><CourseCategoryAdminPage /></ProtectedLayout>} />
    <Route path="/accessibility-rule" element={<ProtectedLayout><ApplicabilityRulesPage /></ProtectedLayout>} />
    <Route path="/course-management/ilt-schedule-management" element={<ProtectedLayout><IltScheduleAdminPage /></ProtectedLayout>} />
    <Route path="/assessment" element={<ProtectedLayout><AssessmentQuestionsPage /></ProtectedLayout>} />

    {/* Tab 3: Gamification */}
    <Route path="/system-configuration/reward-points" element={<ProtectedLayout><RewardPointsAdminPage /></ProtectedLayout>} />
    <Route path="/system-configuration/gamification-level" element={<ProtectedLayout><GamificationLevelAdminPage /></ProtectedLayout>} />

    {/* Tab 4: Performance */}
    <Route path="/competency-management/competencies-master" element={<ProtectedLayout><CompetenciesMasterPage /></ProtectedLayout>} />
    <Route path="/hr-management/policy-document" element={<ProtectedLayout><PolicyDocumentPage /></ProtectedLayout>} />
    <Route path="/generic-notification" element={<ProtectedLayout><GenericNotificationPage /></ProtectedLayout>} />

    {/* Tab 5: Reports */}
    <Route path="/report-data-analysis/:reportSlug" element={<ProtectedLayout><AdminReportPage /></ProtectedLayout>} />

    {/* Tab 6: Social */}
    <Route path="/gadget-management/announcement" element={<ProtectedLayout><AnnouncementsAdminPage /></ProtectedLayout>} />
    <Route path="/gadget-management/survey-management" element={<ProtectedLayout><SurveyManagementPage /></ProtectedLayout>} />

    {/* Tab 7: User Management */}
    <Route path="/user-management/user" element={<ProtectedLayout><UserMasterPage /></ProtectedLayout>} />
    <Route path="/user-management/user-setting" element={<ProtectedLayout><UserSettingsPage /></ProtectedLayout>} />
    <Route path="/role-permissions" element={<ProtectedLayout><RolesManagementPage /></ProtectedLayout>} />
    <Route path="/role-permissions/user-permission" element={<ProtectedLayout><UserPermissionsPage /></ProtectedLayout>} />

    {/* Generic CRUD route covering all remaining admin tiles */}
    <Route path="/admin/module/:tab/:slug" element={<ProtectedLayout><GenericAdminModulePage /></ProtectedLayout>} />

    <Route path="*" element={<RootRedirect />} />
  </Routes>
);

export default function App() {
  return (
    <LMSProvider>
      <AdminProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AdminProvider>
    </LMSProvider>
  );
}
