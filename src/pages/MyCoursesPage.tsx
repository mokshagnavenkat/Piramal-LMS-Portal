import React, { useMemo, useState } from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { CATEGORIES, SUBCATEGORIES } from '../data/mockData';
import { Course } from '../types';
import { CourseCard } from '../components/CourseCard';
import { ReviewModal } from '../components/ReviewModal';

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'assigned', label: 'Assigned' },
  { id: 'development', label: 'Development Plans' },
  { id: 'recommended', label: 'Recommended for Your Role' },
  { id: 'career', label: 'Career Advancement' },
] as const;

export const MyCoursesPage: React.FC = () => {
  const { courses } = useLMS();
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]['id']>('all');
  const [category, setCategory] = useState('All Categories');
  const [subcategory, setSubcategory] = useState('All Subcategories');
  const [subset, setSubset] = useState('All Subset of Subcategories');
  const [status, setStatus] = useState('All Status');
  const [type, setType] = useState('All Type');
  const [sortBy, setSortBy] = useState('Recently Accessed');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [reviewCourse, setReviewCourse] = useState<Course | null>(null);

  const subOptions =
    category !== 'All Categories' ? SUBCATEGORIES[category] || [] : Object.values(SUBCATEGORIES).flat();

  const filtered = useMemo(() => {
    let list = courses.filter((c) => c.enrollment === 'enrolled' || activeTab === 'recommended' || activeTab === 'career');
    if (activeTab !== 'all') {
      list = list.filter((c) => c.tabGroup === activeTab);
    }
    if (category !== 'All Categories') list = list.filter((c) => c.category === category);
    if (subcategory !== 'All Subcategories') list = list.filter((c) => c.subcategory === subcategory);
    if (subset !== 'All Subset of Subcategories') list = list.filter((c) => c.subset === subset);
    if (status !== 'All Status') list = list.filter((c) => c.status === status);
    if (type !== 'All Type') list = list.filter((c) => c.type === type);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      );
    }
    const sorted = [...list];
    switch (sortBy) {
      case 'Top Rated':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'New Additions':
        sorted.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
        break;
      case 'Title: A-to-Z':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'Title: Z-to-A':
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        sorted.sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0));
    }
    return sorted;
  }, [courses, activeTab, category, subcategory, subset, status, type, sortBy, query]);

  const subsetOptions = Array.from(new Set(courses.map((c) => c.subset)));

  const selectClass =
    'h-9 px-2.5 text-[12.5px] rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] text-[#333] dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-[#1a5799]';

  return (
    <div className="space-y-4">
      <div className="lxp-card overflow-hidden">
        <div className="px-5 pt-4 pb-0 border-b border-[#e6e9ee] dark:border-[#3a3a3a]">
          <h1 className="text-[20px] font-bold text-[#333] dark:text-white mb-3">
            My Learning
          </h1>
          <div className="flex items-center gap-5 overflow-x-auto lxp-scrollbar">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`pb-2.5 text-[13px] font-semibold whitespace-nowrap border-b-[3px] transition-colors ${
                  activeTab === t.id
                    ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
                    : 'border-transparent text-[#6c757d] dark:text-gray-400 hover:text-[#333]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="p-4 border-b border-[#edf0f3] dark:border-[#333] bg-[#fafbfc] dark:bg-[#222] flex flex-wrap gap-2.5 items-center">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSubcategory('All Subcategories');
            }}
            className={selectClass}
          >
            <option>All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <select
            value={subcategory}
            onChange={(e) => setSubcategory(e.target.value)}
            className={selectClass}
          >
            <option>All Subcategories</option>
            {subOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <select value={subset} onChange={(e) => setSubset(e.target.value)} className={selectClass}>
            <option>All Subset of Subcategories</option>
            {subsetOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <select value={status} onChange={(e) => setStatus(e.target.value)} className={selectClass}>
            <option>All Status</option>
            <option>In Progress</option>
            <option>Not Started</option>
            <option>Completed</option>
          </select>

          <select value={type} onChange={(e) => setType(e.target.value)} className={selectClass}>
            <option>All Type</option>
            <option>E-Learning</option>
            <option>VILT</option>
            <option>Classroom</option>
            <option>Assessment</option>
            <option>Blended</option>
          </select>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={selectClass}>
            <option>Recently Accessed</option>
            <option>Top Rated</option>
            <option>New Additions</option>
            <option>Title: A-to-Z</option>
            <option>Title: Z-to-A</option>
            <option>Expiring soon</option>
          </select>

          <div className="relative flex-1 min-w-[180px]">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-full h-9 pl-3 pr-8 text-[12.5px] rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] focus:outline-none focus:ring-1 focus:ring-[#1a5799]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
          </div>

          <button
            type="button"
            onClick={() => setViewMode((m) => (m === 'grid' ? 'list' : 'grid'))}
            className="h-9 w-9 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#333]"
            aria-label="Toggle grid or list view"
          >
            {viewMode === 'grid' ? (
              <List className="w-4 h-4" />
            ) : (
              <LayoutGrid className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Courses Content */}
        <div className="p-4">
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#6c757d] dark:text-gray-400">
              No courses match your current filters.
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filtered.map((c) => (
                <CourseCard
                  key={c.id}
                  course={c}
                  variant="dashboard"
                  viewMode="grid"
                  onOpenReviews={setReviewCourse}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {filtered.map((c) => (
                <CourseCard
                  key={c.id}
                  course={c}
                  variant="dashboard"
                  viewMode="list"
                  onOpenReviews={setReviewCourse}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ReviewModal course={reviewCourse} onClose={() => setReviewCourse(null)} />
    </div>
  );
};
