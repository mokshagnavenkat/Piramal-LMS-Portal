import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  ClipboardList,
  Clock,
  Compass,
  Eye,
  GraduationCap,
  Play,
  RefreshCw,
  Share2,
  Target,
  Users,
} from 'lucide-react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { useLMS } from '../context/LMSContext';
import { Course } from '../types';
import { CourseCard } from '../components/CourseCard';
import { Avatar } from '../components/Avatar';
import { ReviewModal } from '../components/ReviewModal';

ChartJS.register(ArcElement, Tooltip, Legend);

export const DashboardPage: React.FC = () => {
  const { courses, leaderboard, user, darkMode, myTasks, toggleTaskCompletion } = useLMS();
  const [activeTab, setActiveTab] = useState<'my' | 'plan'>('my');
  const [showNewOnly, setShowNewOnly] = useState(false);
  const [reviewCourse, setReviewCourse] = useState<Course | null>(null);
  const [refreshedAt, setRefreshedAt] = useState('Dec 21, 2026 11:44 AM');
  const [chartMode, setChartMode] = useState<'count' | 'hours'>('count');
  const carouselRef = useRef<HTMLDivElement>(null);

  const enrolledCourses = courses.filter((c) => c.enrollment === 'enrolled');
  const lastAccessedCourse =
    [...enrolledCourses].sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0))[0] ||
    enrolledCourses[0];

  const tabCourses =
    activeTab === 'my'
      ? enrolledCourses.filter((c) => (showNewOnly ? c.isNew : true))
      : enrolledCourses.filter((c) => c.tabGroup === 'development');

  const inProgressCount = enrolledCourses.filter((c) => c.status === 'In Progress').length;
  const completedCount = enrolledCourses.filter((c) => c.status === 'Completed').length;
  const notStartedCount = enrolledCourses.filter((c) => c.status === 'Not Started').length;

  const inProgressHours = Math.round(
    enrolledCourses
      .filter((c) => c.status === 'In Progress')
      .reduce((acc, c) => acc + c.durationMin / 60, 0) * 10
  ) / 10;
  const completedHours = Math.round(
    enrolledCourses
      .filter((c) => c.status === 'Completed')
      .reduce((acc, c) => acc + c.durationMin / 60, 0) * 10
  ) / 10;
  const notStartedHours = Math.round(
    enrolledCourses
      .filter((c) => c.status === 'Not Started')
      .reduce((acc, c) => acc + c.durationMin / 60, 0) * 10
  ) / 10;

  const doughnutData = {
    labels: ['In Progress', 'Completed', 'Not Started'],
    datasets: [
      {
        data:
          chartMode === 'count'
            ? [inProgressCount, completedCount, notStartedCount]
            : [inProgressHours, completedHours, notStartedHours],
        backgroundColor: ['#ffc107', '#28a745', '#dc3545'],
        hoverBackgroundColor: ['#e0a800', '#218838', '#c82333'],
        borderColor: darkMode ? '#292929' : '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '62%',
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: { label?: string; raw: unknown }) =>
            `${ctx.label}: ${ctx.raw} ${chartMode === 'hours' ? 'hrs' : 'courses'}`,
        },
      },
    },
  };

  const handleScrollRight = () => {
    carouselRef.current?.scrollBy({ left: 260, behavior: 'smooth' });
  };

  const handleRefresh = () => {
    const now = new Date();
    setRefreshedAt(
      now.toLocaleString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    );
  };

  const quickLinks = [
    {
      title: 'Explore',
      subtitle: 'Discover new courses',
      to: '/dashboard-categories',
      icon: Compass,
      iconBg: 'bg-emerald-50 dark:bg-emerald-950/40',
      iconColor: 'text-[#28a745]',
    },
    {
      title: 'Competencies',
      subtitle: 'View my competency skills',
      to: '/my-competencies',
      icon: Target,
      iconBg: 'bg-purple-50 dark:bg-purple-950/40',
      iconColor: 'text-[#6f42c1]',
    },
    {
      title: 'My Team',
      subtitle: 'View my team learnings',
      to: '/myteam',
      icon: Users,
      iconBg: 'bg-blue-50 dark:bg-blue-950/40',
      iconColor: 'text-[#1a5799] dark:text-[#3ea6ff]',
    },
    {
      title: 'Knowledge Cafe',
      subtitle: 'Get reference training library',
      to: '/socialv1',
      icon: Share2,
      iconBg: 'bg-sky-50 dark:bg-sky-950/40',
      iconColor: 'text-[#0d6efd]',
    },
    {
      title: 'Calendar',
      subtitle: 'View current and upcoming events',
      to: '/my-calender',
      icon: Calendar,
      iconBg: 'bg-orange-50 dark:bg-orange-950/40',
      iconColor: 'text-[#e85c0f]',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Row 1: Top Action Strip ("Continue with" ~70% + "Catalog" ~30%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        <div
          role="alert"
          className="lg:col-span-8 lxp-card px-4 py-3 flex items-center gap-3"
        >
          <span className="w-[34px] h-[34px] rounded-full bg-[#1a5799] text-white flex items-center justify-center shrink-0">
            <Play className="w-4 h-4 fill-white ml-0.5" />
          </span>
          <div className="text-[13.5px] min-w-0">
            <span className="text-[#808791] dark:text-gray-400 mr-1.5">Continue with</span>
            {lastAccessedCourse ? (
              <Link
                to={`/myCourseModule/${lastAccessedCourse.id}`}
                className="font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline break-words"
              >
                {lastAccessedCourse.title}
              </Link>
            ) : (
              <span className="font-medium">Browse Catalog to get started</span>
            )}
          </div>
        </div>

        <Link
          to="/coursecatalogue"
          className="lg:col-span-4 lxp-card px-4 py-3 flex items-center justify-between hover:border-[#1a5799]/50 transition-colors group"
        >
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#28a745]" />
            <span className="text-[14px] font-semibold text-[#333] dark:text-white">
              Catalog
            </span>
          </div>
          <span className="w-[32px] h-[32px] rounded-full bg-[#1a5799] text-white flex items-center justify-center group-hover:bg-[#134276] transition-colors">
            <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
          </span>
        </Link>
      </div>

      {/* Row 2: Full-width My Courses / My Development Plan Carousel Panel */}
      <section className="lxp-card overflow-hidden">
        <div className="px-4 pt-2 border-b border-[#e6e9ee] dark:border-[#3a3a3a] flex flex-wrap items-center justify-between gap-2">
          {/* Tabs */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveTab('my')}
              className={`inline-flex items-center gap-2 pb-2.5 pt-2 text-[14px] font-semibold border-b-[3px] transition-colors ${
                activeTab === 'my'
                  ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
                  : 'border-transparent text-[#6c757d] dark:text-gray-400 hover:text-[#333]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              My Courses
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('plan')}
              className={`inline-flex items-center gap-2 pb-2.5 pt-2 text-[14px] font-semibold border-b-[3px] transition-colors ${
                activeTab === 'plan'
                  ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
                  : 'border-transparent text-[#6c757d] dark:text-gray-400 hover:text-[#333]'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              My Development Plan
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3 pb-2">
            <button
              type="button"
              onClick={() => setShowNewOnly((v) => !v)}
              className={`hidden sm:inline-flex px-3 py-1 rounded-full text-[11.5px] font-semibold transition-colors ${
                showNewOnly
                  ? 'bg-[#1a5799] text-white'
                  : 'bg-[#236eb6] text-white hover:bg-[#1a5799]'
              }`}
            >
              New Additions
            </button>
            <Link
              to="/mycourses"
              className="text-[12.5px] font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline"
            >
              View All
            </Link>
            <button
              type="button"
              onClick={handleScrollRight}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-[#333] text-[#333] dark:text-gray-200"
              aria-label="Scroll courses right"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-4">
          {tabCourses.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#6c757d] dark:text-gray-400">
              {activeTab === 'plan'
                ? 'No development plan courses assigned yet.'
                : 'No matching courses found.'}
            </div>
          ) : (
            <div
              ref={carouselRef}
              className="flex flex-nowrap gap-4 overflow-x-auto pb-3 lxp-scrollbar"
            >
              {tabCourses.map((course) => (
                <div key={course.id} className="w-[235px] shrink-0">
                  <CourseCard
                    course={course}
                    variant="dashboard"
                    onOpenReviews={(c) => setReviewCourse(c)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Row 2.5: Assigned Tasks (To-Do) for current signed-in user */}
      {myTasks.length > 0 && (
        <section className="lxp-card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15.5px] font-semibold text-[#333] dark:text-white inline-flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-[#1a5799] dark:text-[#3ea6ff]" />
              My Assigned Tasks (To-Do)
            </h2>
            <span className="text-xs text-[#6c757d] dark:text-gray-400">
              {myTasks.filter((t) => t.completedByUserIds.includes(user.userId)).length} /{' '}
              {myTasks.length} completed
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {myTasks.map((task) => {
              const done = task.completedByUserIds.includes(user.userId);
              return (
                <div
                  key={task.id}
                  className={`p-3 rounded-lg border flex items-start gap-3 transition-colors ${
                    done
                      ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/40 dark:bg-emerald-950/20'
                      : 'border-[#e6e9ee] dark:border-[#3a3a3a] bg-[#fafbfc] dark:bg-[#242424]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleTaskCompletion(task.id)}
                    className="mt-0.5 shrink-0"
                    title={done ? 'Mark pending' : 'Mark completed'}
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-[#28a745]" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-400 hover:text-[#1a5799]" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      {task.courseId ? (
                        <Link
                          to={`/myCourseModule/${task.courseId}`}
                          className={`font-semibold hover:underline ${
                            done ? 'line-through text-gray-500' : 'text-[#1a5799] dark:text-[#3ea6ff]'
                          }`}
                        >
                          {task.title}
                        </Link>
                      ) : (
                        <span className={`font-semibold ${done ? 'line-through text-gray-500' : ''}`}>
                          {task.title}
                        </span>
                      )}
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                          task.priority === 'High'
                            ? 'bg-red-100 text-red-700'
                            : task.priority === 'Medium'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#6c757d] dark:text-gray-400 mt-0.5">
                      {task.taskType} • Due: {task.dueDate}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Row 3: Lower 3-Column Analytics & Quick-Links Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left (~33%): Leaderboard Card */}
        <section className="lg:col-span-4 lxp-card p-4 flex flex-col">
          <div className="flex items-center justify-between mb-1.5">
            <h2 className="text-[15.5px] font-semibold text-[#333] dark:text-white">
              Leaderboard
            </h2>
            <Link
              to="/leaderboard"
              className="text-[12.5px] font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[12.5px] font-bold text-[#2d3339] dark:text-gray-100 mb-1">
            <span>Your Rank: {user.rank}</span>
            <span>Points: {user.points}</span>
            <span>Club: {user.club}</span>
          </div>
          <div className="text-[11px] text-[#7c848d] dark:text-gray-400 mb-3">
            Last Update: {refreshedAt}
          </div>

          <div className="border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md overflow-hidden flex-1">
            <table className="w-full text-[12.5px]">
              <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
                <tr>
                  <th className="py-2 px-2.5 text-left lxp-table-header w-14">Rank</th>
                  <th className="py-2 px-2.5 text-left lxp-table-header">Name</th>
                  <th className="py-2 px-2.5 text-right lxp-table-header w-20">Points</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.slice(0, 5).map((entry, idx) => (
                  <tr
                    key={entry.rank}
                    className={`${
                      idx % 2 === 0
                        ? 'bg-white dark:bg-[#292929]'
                        : 'bg-[#f8f9fb] dark:bg-[#242424]'
                    } border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]`}
                  >
                    <td className="py-2 px-2.5 font-semibold text-[#333] dark:text-gray-200">
                      {entry.rank}
                    </td>
                    <td className="py-2 px-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <Avatar
                          initials={entry.initials}
                          color={entry.avatarColor}
                          size="xs"
                          illustrated={entry.isCurrentUser}
                        />
                        <span className="truncate font-medium text-[#333] dark:text-gray-100">
                          {entry.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-2 px-2.5 text-right font-semibold text-[#333] dark:text-gray-200">
                      {entry.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Center (~42%): Progress Doughnut Card */}
        <section className="lg:col-span-5 lxp-card p-4 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-3">
            <div>
              <h2 className="text-[15.5px] font-semibold text-[#333] dark:text-white">
                Progress
              </h2>
              <div className="text-[11px] text-[#7c848d] dark:text-gray-400">
                Last Update: {refreshedAt}
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[#5a626a] dark:text-gray-300">
              <button
                type="button"
                onClick={() => setChartMode('hours')}
                title="View by Learning Hours"
                className={`p-1.5 rounded hover:bg-gray-100 dark:hover:bg-[#333] ${
                  chartMode === 'hours' ? 'text-[#1a5799] bg-blue-50 dark:bg-blue-950/40' : ''
                }`}
              >
                <Clock className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setChartMode('count')}
                title="View by Course Count"
                className={`p-1.5 rounded hover:bg-gray-100 dark:hover:bg-[#333] ${
                  chartMode === 'count' ? 'text-[#1a5799] bg-blue-50 dark:bg-blue-950/40' : ''
                }`}
              >
                <Eye className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleRefresh}
                title="Refresh progress"
                className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-[#333]"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 3-item horizontal legend */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-[12px] font-medium mb-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#ffc107]" />
              In Progress:{' '}
              <strong>
                {chartMode === 'count' ? inProgressCount : `${inProgressHours}h`}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#28a745]" />
              Completed:{' '}
              <strong>
                {chartMode === 'count' ? completedCount : `${completedHours}h`}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-[#dc3545]" />
              Not Started:{' '}
              <strong>
                {chartMode === 'count' ? notStartedCount : `${notStartedHours}h`}
              </strong>
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center min-h-[210px] relative">
            <div className="w-[210px] h-[210px] relative">
              <Doughnut data={doughnutData} options={doughnutOptions} />
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-[#333] dark:text-white">
                  {chartMode === 'count'
                    ? enrolledCourses.length
                    : `${Math.round((inProgressHours + completedHours + notStartedHours) * 10) / 10}h`}
                </span>
                <span className="text-[11px] text-[#6c757d] dark:text-gray-400">
                  {chartMode === 'count' ? 'Total Courses' : 'Total Hours'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Right (~25%): Quick-Links Stack (5 cards) */}
        <section className="lg:col-span-3 flex flex-col justify-between gap-2.5">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="lxp-card px-3.5 py-3 flex items-center gap-3 hover:border-[#1a5799]/50 hover:shadow-md transition-all flex-1"
              >
                <div
                  className={`w-10 h-10 rounded-lg ${item.iconBg} flex items-center justify-center shrink-0`}
                >
                  <Icon className={`w-5 h-5 ${item.iconColor}`} />
                </div>
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold text-[#333] dark:text-white leading-tight">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-[#6c757d] dark:text-gray-400 mt-0.5 truncate">
                    {item.subtitle}
                  </div>
                </div>
              </Link>
            );
          })}
        </section>
      </div>

      <ReviewModal course={reviewCourse} onClose={() => setReviewCourse(null)} />
    </div>
  );
};
