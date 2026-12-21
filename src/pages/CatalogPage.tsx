import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, Search } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { CATEGORIES, SUBCATEGORIES } from '../data/mockData';
import { Course } from '../types';
import { CourseCard } from '../components/CourseCard';
import { ReviewModal } from '../components/ReviewModal';

export const CatalogPage: React.FC = () => {
  const { courses, requestCourse } = useLMS();
  const [searchParams] = useSearchParams();

  const [category, setCategory] = useState(searchParams.get('category') || 'All Categories');
  const [subcategory, setSubcategory] = useState('All Subcategories');
  const [subset, setSubset] = useState('All Subset of Subcategories');
  const [type, setType] = useState('All Type');
  const [sortBy, setSortBy] = useState('Title: A-to-Z');
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const [reviewCourse, setReviewCourse] = useState<Course | null>(null);

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('category');
    if (q !== null) setQuery(q);
    if (cat !== null) setCategory(cat);
  }, [searchParams]);

  const pageSize = 10;
  const subOptions =
    category !== 'All Categories'
      ? SUBCATEGORIES[category] || []
      : Object.values(SUBCATEGORIES).flat();
  const subsetOptions = Array.from(new Set(courses.map((c) => c.subset)));

  const filtered = useMemo(() => {
    let list = [...courses];
    if (category !== 'All Categories') list = list.filter((c) => c.category === category);
    if (subcategory !== 'All Subcategories') list = list.filter((c) => c.subcategory === subcategory);
    if (subset !== 'All Subset of Subcategories') list = list.filter((c) => c.subset === subset);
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
    switch (sortBy) {
      case 'Title: Z-to-A':
        list.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'Top Rated':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'New Additions':
        list.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
        break;
      case 'Trending':
        list.sort((a, b) => Number(!!b.trending) - Number(!!a.trending));
        break;
      default:
        list.sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [courses, category, subcategory, subset, type, sortBy, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentItems = filtered.slice((page - 1) * pageSize, page * pageSize);

  const selectClass =
    'h-9 px-2.5 text-[12.5px] rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] text-[#333] dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-[#1a5799]';

  return (
    <div className="lxp-card overflow-hidden">
      <div className="px-5 py-4 border-b border-[#e6e9ee] dark:border-[#3a3a3a] flex items-center justify-between">
        <h1 className="text-[20px] font-bold text-[#333] dark:text-white">Catalog</h1>
        <span className="text-xs text-[#6c757d] dark:text-gray-400">
          {filtered.length} Courses available
        </span>
      </div>

      {/* Filter Bar */}
      <div className="p-4 border-b border-[#edf0f3] dark:border-[#333] bg-[#fafbfc] dark:bg-[#222] flex flex-wrap gap-2.5 items-center">
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setSubcategory('All Subcategories');
            setPage(1);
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
          onChange={(e) => {
            setSubcategory(e.target.value);
            setPage(1);
          }}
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

        <select value={type} onChange={(e) => setType(e.target.value)} className={selectClass}>
          <option>All Type</option>
          <option>E-Learning</option>
          <option>VILT</option>
          <option>Classroom</option>
          <option>Assessment</option>
          <option>Blended</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={selectClass}>
          <option>Title: A-to-Z</option>
          <option>Title: Z-to-A</option>
          <option>Top Rated</option>
          <option>New Additions</option>
          <option>Trending</option>
        </select>

        <div className="relative flex-1 min-w-[180px]">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search"
            className="w-full h-9 pl-3 pr-8 text-[12.5px] rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] focus:outline-none focus:ring-1 focus:ring-[#1a5799]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
        </div>

        <button
          type="button"
          onClick={() => setViewMode((m) => (m === 'grid' ? 'list' : 'grid'))}
          className="h-9 w-9 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] flex items-center justify-center hover:bg-gray-100 dark:hover:bg-[#333]"
          aria-label="Toggle view mode"
        >
          {viewMode === 'grid' ? <List className="w-4 h-4" /> : <LayoutGrid className="w-4 h-4" />}
        </button>
      </div>

      {/* Cards */}
      <div className="p-4">
        {currentItems.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#6c757d] dark:text-gray-400">
            No catalog courses found matching your search.
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {currentItems.map((c) => (
              <CourseCard
                key={c.id}
                course={c}
                variant="catalog"
                viewMode="grid"
                onRequest={requestCourse}
                onOpenReviews={setReviewCourse}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {currentItems.map((c) => (
              <CourseCard
                key={c.id}
                course={c}
                variant="catalog"
                viewMode="list"
                onRequest={requestCourse}
                onOpenReviews={setReviewCourse}
              />
            ))}
          </div>
        )}
      </div>

      {/* Pagination Bar */}
      <div className="px-5 py-3 border-t border-[#e6e9ee] dark:border-[#3a3a3a] flex items-center justify-between text-xs text-[#495057] dark:text-gray-300">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-3 py-1.5 rounded border border-[#d0d5dd] dark:border-[#444] disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-[#333]"
        >
          Previous
        </button>
        <span className="font-medium">
          {filtered.length === 0
            ? '0 of 0 Courses'
            : `${(page - 1) * pageSize + 1}-${Math.min(page * pageSize, filtered.length)} of ${filtered.length} Courses`}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1.5 rounded border border-[#d0d5dd] dark:border-[#444] disabled:opacity-40 hover:bg-gray-100 dark:hover:bg-[#333]"
        >
          Next
        </button>
      </div>

      <ReviewModal course={reviewCourse} onClose={() => setReviewCourse(null)} />
    </div>
  );
};
