import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronRight,
  Compass,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  History,
  Home,
  LifeBuoy,
  Lightbulb,
  LogOut,
  Menu,
  Moon,
  Route,
  Search,
  Settings,
  Share2,
  ShieldCheck,
  Sun,
  Target,
  Trophy,
  User,
  UserCog,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { BrandLogo } from './BrandLogo';
import { Avatar } from './Avatar';

interface AppShellProps {
  children: React.ReactNode;
}

const GoldBellIcon: React.FC = () => (
  <svg viewBox="0 0 36 36" className="w-[26px] h-[26px]" aria-hidden="true">
    <defs>
      <linearGradient id="goldBellGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffe174" />
        <stop offset="45%" stopColor="#f2b228" />
        <stop offset="100%" stopColor="#c9860d" />
      </linearGradient>
    </defs>
    <circle cx="18" cy="6.5" r="2.5" fill="#d99a16" />
    <path
      d="M18 8 C12.5 8 9 12.2 9 17.5 V22.5 L6.2 25.8 C5.6 26.5 6.1 27.6 7 27.6 H29 C29.9 27.6 30.4 26.5 29.8 25.8 L27 22.5 V17.5 C27 12.2 23.5 8 18 8 Z"
      fill="url(#goldBellGrad)"
      stroke="#b07408"
      strokeWidth="0.9"
    />
    <path
      d="M14.2 28 C14.5 30.3 16.1 31.8 18 31.8 C19.9 31.8 21.5 30.3 21.8 28 Z"
      fill="#c9860d"
    />
    <path
      d="M12.5 16 C12.5 13.1 14.3 10.9 16.8 10.3"
      stroke="#fff3b0"
      strokeWidth="1.6"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const {
    user,
    darkMode,
    toggleDarkMode,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    switchRole,
    logout,
    searchQuery,
    setSearchQuery,
  } = useLMS();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [plansExpanded, setPlansExpanded] = useState(false);
  const [supportExpanded, setSupportExpanded] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const userInitials = user.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  useEffect(() => {
    setSidebarOpen(false);
    setNotifOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/coursecatalogue?q=${encodeURIComponent(q)}` : '/coursecatalogue');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const showAcademyLabel = ['/mydashboard', '/coursecatalogue', '/mycourses'].includes(
    location.pathname
  );

  const navItemClass = (isActive: boolean) =>
    `flex items-center transition-colors rounded-md ${
      sidebarOpen ? 'gap-3 px-3.5 py-2.5 mx-1.5 text-[13.5px] font-medium' : 'justify-center w-9 h-9 mx-auto'
    } ${
      isActive
        ? 'bg-[#29363d] text-white'
        : 'text-[#333333] dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#333333]'
    }`;

  return (
    <div className="min-h-screen bg-[#f1f2f5] dark:bg-[#121212] text-[#333333] dark:text-gray-100 transition-colors">
      {/* Fixed Top Header Bar (55px) */}
      <header className="fixed top-0 left-0 right-0 h-[55px] z-[1020] bg-[#fdfdfd] dark:bg-[#282828] border-b border-[#e5e8ec] dark:border-[#3a3a3a] shadow-[0_1px_4px_rgba(0,0,0,0.06)] flex items-center px-2.5 lg:px-3 gap-2.5 lg:gap-4">
        {/* Left: Hamburger + Brand Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setSidebarOpen((s) => !s)}
            className="w-[38px] h-[36px] rounded-[6px] bg-[#d8d8d8] hover:bg-[#c8c8c8] dark:bg-[#3a3a3a] dark:hover:bg-[#4a4a4a] flex items-center justify-center text-[#333333] dark:text-white transition-colors"
            aria-label="Toggle navigation menu"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link to="/mydashboard" className="flex items-center shrink-0">
            <BrandLogo size="md" />
          </Link>

          {showAcademyLabel && (
            <span className="hidden xl:inline-block pl-3 ml-1 border-l border-gray-300 dark:border-neutral-600 text-[15px] font-semibold text-black dark:text-white whitespace-nowrap">
              Learning Academy
            </span>
          )}
        </div>

        {/* Center: Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="flex-1 max-w-[460px] mx-auto hidden sm:flex items-center relative"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="What do you want to learn?"
            className="w-full h-[36px] pl-4 pr-10 rounded-full border border-[#333333] dark:border-gray-500 bg-white dark:bg-[#1c1c1c] text-[13px] text-[#333] dark:text-white placeholder:text-[#666] dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1a5799]/30"
          />
          <button
            type="submit"
            className="absolute right-3 text-[#444] dark:text-gray-300 hover:text-[#1a5799]"
            aria-label="Search courses"
          >
            <Search className="w-4 h-4 stroke-[2.5]" />
          </button>
        </form>

        {/* Right: Controls */}
        <div className="flex items-center gap-2 lg:gap-3 ml-auto shrink-0">
          <button
            type="button"
            onClick={toggleDarkMode}
            title={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 dark:hover:bg-[#3a3a3a] text-[#333] dark:text-yellow-300 transition-colors"
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {user.role === 'Administrator' && (
            <Link
              to="/admin"
              title="Administration"
              className="hidden lg:flex items-center justify-center w-8 h-8 rounded-full hover:bg-gray-100 dark:hover:bg-[#3a3a3a] text-[#333] dark:text-gray-200 transition-colors"
              aria-label="Administration"
            >
              <Settings className="w-[18px] h-[18px]" />
            </Link>
          )}

          <Link
            to="/mycourses"
            className="hidden lg:inline-flex items-center px-3.5 py-1 rounded-full border border-[#666666] dark:border-gray-400 text-[12.5px] font-semibold text-black dark:text-white hover:bg-[#666666] hover:text-white transition-colors whitespace-nowrap"
          >
            My Learning
          </Link>

          {/* Notifications Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              onClick={() => {
                setNotifOpen((o) => !o);
                setProfileOpen(false);
              }}
              className="relative p-1 rounded-full hover:bg-gray-100 dark:hover:bg-[#3a3a3a] transition-colors"
              aria-label="Notifications"
            >
              <GoldBellIcon />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#dc3545] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-[320px] max-w-[90vw] lxp-card overflow-hidden z-50">
                <div className="px-4 py-2.5 border-b border-gray-200 dark:border-neutral-700 flex items-center justify-between bg-gray-50 dark:bg-[#222]">
                  <span className="text-xs font-bold text-[#333] dark:text-white">
                    Notifications ({unreadCount} unread)
                  </span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-[11px] font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-gray-100 dark:divide-neutral-700">
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        markNotificationRead(n.id);
                        setNotifOpen(false);
                        if (n.courseId) navigate(`/myCourseModule/${n.courseId}`);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 flex gap-2.5 items-start hover:bg-gray-50 dark:hover:bg-[#333] transition-colors ${
                        !n.read ? 'bg-blue-50/60 dark:bg-blue-950/30' : ''
                      }`}
                    >
                      <div className="w-7 h-7 rounded-full bg-[#1a5799]/10 text-[#1a5799] dark:text-[#3ea6ff] flex items-center justify-center shrink-0 mt-0.5">
                        <BookOpen className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] text-[#333] dark:text-gray-100 leading-snug">
                          {n.message}
                        </p>
                        <span className="text-[10.5px] text-gray-400 mt-0.5 block">
                          {n.time}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Avatar Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((o) => !o);
                setNotifOpen(false);
              }}
              className="rounded-full focus:outline-none focus:ring-2 focus:ring-[#1a5799]/40"
              aria-label="User profile menu"
            >
              <Avatar
                initials={userInitials}
                color={user.avatarColor || '#12ccd8'}
                size="md"
                illustrated={user.userId === 'EMP10042'}
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-[250px] lxp-card overflow-hidden z-50">
                <div className="px-4 py-3 bg-[#f7f9fc] dark:bg-[#222] border-b border-gray-200 dark:border-neutral-700">
                  <div className="text-[13px] font-bold text-[#333] dark:text-white truncate">
                    Welcome, {user.name}
                  </div>
                  <div className="text-[11px] text-[#6c757d] dark:text-gray-400 mt-0.5">
                    Role: <span className="font-semibold text-[#1a5799] dark:text-[#3ea6ff]">{user.role}</span>
                  </div>
                </div>

                <div className="py-1.5 text-[13px]">
                  {user.role === 'Administrator' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setRoleMenuOpen((r) => !r)}
                        className="w-full px-4 py-2 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-[#333] transition-colors"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <UserCog className="w-4 h-4 text-[#1a5799] dark:text-[#3ea6ff]" />
                          Switch Role
                        </span>
                        <ChevronRight
                          className={`w-3.5 h-3.5 transition-transform ${
                            roleMenuOpen ? 'rotate-90' : ''
                          }`}
                        />
                      </button>
                      {roleMenuOpen && (
                        <div className="bg-gray-50 dark:bg-[#1e1e1e] py-1">
                          {(['Learner', 'Manager', 'Administrator'] as const).map((role) => (
                            <button
                              key={role}
                              type="button"
                              onClick={() => {
                                switchRole(role);
                                setRoleMenuOpen(false);
                              }}
                              className={`w-full text-left pl-10 pr-4 py-1.5 text-xs hover:bg-gray-100 dark:hover:bg-[#333] ${
                                user.role === role
                                  ? 'font-bold text-[#1a5799] dark:text-[#3ea6ff]'
                                  : ''
                              }`}
                            >
                              {role} {user.role === role ? '✓' : ''}
                            </button>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  <Link
                    to="/userprofile"
                    className="flex items-center gap-2.5 px-4 py-2 hover:bg-gray-100 dark:hover:bg-[#333]"
                  >
                    <User className="w-4 h-4 text-gray-500" />
                    Profile
                  </Link>
                  <Link
                    to="/myteam"
                    className="flex items-center gap-2.5 px-4 py-2 hover:bg-gray-100 dark:hover:bg-[#333]"
                  >
                    <Users className="w-4 h-4 text-gray-500" />
                    My Team
                  </Link>
                  <Link
                    to="/my-preference"
                    className="flex items-center gap-2.5 px-4 py-2 hover:bg-gray-100 dark:hover:bg-[#333]"
                  >
                    <Settings className="w-4 h-4 text-gray-500" />
                    My Preferences
                  </Link>
                  <Link
                    to="/my-reward-points"
                    className="flex items-center gap-2.5 px-4 py-2 hover:bg-gray-100 dark:hover:bg-[#333]"
                  >
                    <Trophy className="w-4 h-4 text-[#f5a623]" />
                    Reward Points
                  </Link>
                  <button
                    type="button"
                    onClick={toggleDarkMode}
                    className="lg:hidden w-full flex items-center gap-2.5 px-4 py-2 hover:bg-gray-100 dark:hover:bg-[#333]"
                  >
                    {darkMode ? (
                      <Sun className="w-4 h-4 text-yellow-400" />
                    ) : (
                      <Moon className="w-4 h-4 text-gray-500" />
                    )}
                    {darkMode ? 'Light Theme' : 'Dark Theme'}
                  </button>
                  <div className="my-1 border-t border-gray-200 dark:border-neutral-700" />
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-[#dc3545] hover:bg-red-50 dark:hover:bg-red-950/30 font-medium"
                  >
                    <LogOut className="w-4 h-4" />
                    Log Out
                  </button>
                </div>

                <div className="px-4 py-2 bg-gray-50 dark:bg-[#222] border-t border-gray-200 dark:border-neutral-700 text-[10.5px] text-gray-500 dark:text-gray-400">
                  Last Login: {user.lastLogin}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Backdrop overlay when sidebar drawer is expanded */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 top-[55px] bg-black/35 z-[1015]"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Left Sidebar Navigation */}
      <aside
        className={`fixed top-[55px] left-0 bottom-0 z-[1018] bg-white dark:bg-[#1c1c1c] border-r border-[#e4e7ec] dark:border-[#2a2a2a] overflow-y-auto overflow-x-hidden transition-all duration-200 lxp-scrollbar ${
          sidebarOpen
            ? 'w-[280px] sm:w-[300px] shadow-xl translate-x-0'
            : 'w-[50px] -translate-x-full lg:translate-x-0'
        }`}
      >
        <nav className="py-2.5 space-y-0.5" aria-label="Primary Navigation">
          <NavLink to="/mydashboard" className={({ isActive }) => navItemClass(isActive)} title="Dashboard">
            <Home className="w-[18px] h-[18px] shrink-0 text-[#8b0000] dark:text-red-400" />
            {sidebarOpen && <span className="truncate">Dashboard</span>}
          </NavLink>

          <NavLink to="/dashboard-categories" className={({ isActive }) => navItemClass(isActive)} title="Explore">
            <Compass className="w-[18px] h-[18px] shrink-0 text-[#28a745]" />
            {sidebarOpen && <span className="truncate">Explore</span>}
          </NavLink>

          <NavLink to="/socialv1" className={({ isActive }) => navItemClass(isActive)} title="Knowledge Cafe">
            <Share2 className="w-[18px] h-[18px] shrink-0 text-[#007bff]" />
            {sidebarOpen && <span className="truncate">Knowledge Cafe</span>}
          </NavLink>

          <NavLink to="/gamification/gamification" className={({ isActive }) => navItemClass(isActive)} title="Gamification">
            <Gamepad2 className="w-[18px] h-[18px] shrink-0 text-[#1a5799] dark:text-[#3ea6ff]" />
            {sidebarOpen && <span className="truncate">Gamification</span>}
          </NavLink>

          <NavLink to="/coursecatalogue" className={({ isActive }) => navItemClass(isActive)} title="Catalog">
            <BookOpen className="w-[18px] h-[18px] shrink-0 text-[#28a745]" />
            {sidebarOpen && <span className="truncate">Catalog</span>}
          </NavLink>

          <NavLink to="/my-competencies" className={({ isActive }) => navItemClass(isActive)} title="Competencies">
            <Target className="w-[18px] h-[18px] shrink-0 text-[#6f42c1]" />
            {sidebarOpen && <span className="truncate">Competencies</span>}
          </NavLink>

          <NavLink to="/my-calender" className={({ isActive }) => navItemClass(isActive)} title="My Calendar">
            <Calendar className="w-[18px] h-[18px] shrink-0 text-[#fd7e14]" />
            {sidebarOpen && <span className="truncate">My Calendar</span>}
          </NavLink>

          {/* Accordion: My Learning Plans */}
          <div>
            <button
              type="button"
              onClick={() => {
                if (!sidebarOpen) setSidebarOpen(true);
                setPlansExpanded((v) => !v);
              }}
              className={`flex items-center text-[13.5px] font-medium text-[#333] dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#333] rounded-md ${
                sidebarOpen ? 'w-[calc(100%-12px)] gap-3 px-3.5 py-2.5 mx-1.5' : 'justify-center w-9 h-9 mx-auto'
              }`}
              title="My Learning Plans"
            >
              <Route className="w-[18px] h-[18px] shrink-0 text-[#29363d] dark:text-gray-300" />
              {sidebarOpen && (
                <>
                  <span className="truncate flex-1 text-left">My Learning Plans</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      plansExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </>
              )}
            </button>
            {sidebarOpen && plansExpanded && (
              <NavLink
                to="/tna/my-enrollment-request"
                className={({ isActive }) =>
                  `flex items-center gap-2.5 pl-10 pr-3 py-2 mx-1.5 rounded-md text-[13px] ${
                    isActive
                      ? 'bg-[#29363d] text-white'
                      : 'text-[#555] dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#333]'
                  }`
                }
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span className="truncate">My Learning Need</span>
              </NavLink>
            )}
          </div>

          <NavLink to="/mylearning-history" className={({ isActive }) => navItemClass(isActive)} title="Learning History">
            <History className="w-[18px] h-[18px] shrink-0 text-[#9e0b0f] dark:text-red-400" />
            {sidebarOpen && <span className="truncate">Learning History</span>}
          </NavLink>

          {/* Accordion: My Support */}
          <div>
            <button
              type="button"
              onClick={() => {
                if (!sidebarOpen) setSidebarOpen(true);
                setSupportExpanded((v) => !v);
              }}
              className={`flex items-center text-[13.5px] font-medium text-[#333] dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#333] rounded-md ${
                sidebarOpen ? 'w-[calc(100%-12px)] gap-3 px-3.5 py-2.5 mx-1.5' : 'justify-center w-9 h-9 mx-auto'
              }`}
              title="My Support"
            >
              <LifeBuoy className="w-[18px] h-[18px] shrink-0 text-[#7cb342]" />
              {sidebarOpen && (
                <>
                  <span className="truncate flex-1 text-left">My Support</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      supportExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </>
              )}
            </button>
            {sidebarOpen && supportExpanded && (
              <div className="space-y-0.5">
                <NavLink
                  to="/mysupport-request/my-support-request"
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 pl-10 pr-3 py-2 mx-1.5 rounded-md text-[13px] ${
                      isActive
                        ? 'bg-[#29363d] text-white'
                        : 'text-[#555] dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#333]'
                    }`
                  }
                >
                  <UserPlus className="w-4 h-4 shrink-0" />
                  <span className="truncate">Support Requests</span>
                </NavLink>
                <NavLink
                  to="/mysuggestion"
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 pl-10 pr-3 py-2 mx-1.5 rounded-md text-[13px] ${
                      isActive
                        ? 'bg-[#29363d] text-white'
                        : 'text-[#555] dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#333]'
                    }`
                  }
                >
                  <Lightbulb className="w-4 h-4 shrink-0" />
                  <span className="truncate">Suggestions</span>
                </NavLink>
              </div>
            )}
          </div>

          <NavLink to="/mycourses" className={({ isActive }) => `lg:hidden ${navItemClass(isActive)}`} title="My Learning">
            <GraduationCap className="w-[18px] h-[18px] shrink-0 text-[#1a5799]" />
            {sidebarOpen && <span className="truncate">My Learning</span>}
          </NavLink>

          <NavLink to="/analytical-dashboard" className={({ isActive }) => navItemClass(isActive)} title="Analytical Dashboard">
            <BarChart3 className="w-[18px] h-[18px] shrink-0 text-[#29363d] dark:text-gray-300" />
            {sidebarOpen && <span className="truncate">Analytical Dashboard</span>}
          </NavLink>

          <NavLink to="/help" className={({ isActive }) => navItemClass(isActive)} title="Help">
            <HelpCircle className="w-[18px] h-[18px] shrink-0 text-[#007bff]" />
            {sidebarOpen && <span className="truncate">Help</span>}
          </NavLink>

          <NavLink to="/wallfeed" className={({ isActive }) => navItemClass(isActive)} title="Communication Wall">
            <Users className="w-[18px] h-[18px] shrink-0 text-[#29363d] dark:text-gray-300" />
            {sidebarOpen && <span className="truncate">Communication Wall</span>}
          </NavLink>

          {user.role === 'Administrator' && (
            <NavLink to="/admin" className={({ isActive }) => navItemClass(isActive)} title="Administration">
              <ShieldCheck className="w-[18px] h-[18px] shrink-0 text-[#e85c0f]" />
              {sidebarOpen && <span className="truncate">Administration</span>}
            </NavLink>
          )}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="pt-[55px] lg:pl-[50px] min-h-screen">
        <div className="p-3 sm:p-4 lg:p-5 max-w-[1440px] mx-auto">{children}</div>
      </main>
    </div>
  );
};
