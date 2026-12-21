import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Search, Star } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { Course } from '../types';
import { ReviewModal } from '../components/ReviewModal';

export const LearningHistoryPage: React.FC = () => {
  const { courses } = useLMS();
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [reviewCourse, setReviewCourse] = useState<Course | null>(null);

  const historyCourses = useMemo(() => {
    const enrolled = courses.filter((c) => c.enrollment === 'enrolled');
    if (!query.trim()) return enrolled;
    const q = query.toLowerCase();
    return enrolled.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.type.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q)
    );
  }, [courses, query]);

  const eLearningHours = Math.round(
    courses
      .filter((c) => c.status === 'Completed' && c.type !== 'Classroom' && c.type !== 'VILT')
      .reduce((a, b) => a + b.durationMin / 60, 0) * 10
  ) / 10;

  const trainingHours = Math.round(
    courses
      .filter((c) => c.status === 'Completed' && (c.type === 'Classroom' || c.type === 'VILT'))
      .reduce((a, b) => a + b.durationMin / 60, 0) * 10
  ) / 10;

  const targetHours = 24;

  return (
    <div className="space-y-4">
      <div className="lxp-card px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[20px] font-bold text-[#333] dark:text-white">Learning History</h1>
      </div>

      <div className="lxp-card overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#e6e9ee] dark:border-[#3a3a3a] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#333] dark:text-gray-100">
            <Info className="w-4 h-4 text-[#1a5799] dark:text-[#3ea6ff]" />
            <span>
              Total Learning Hours : E-Learning ({eLearningHours}) + Training Hours ({trainingHours}) /{' '}
              {targetHours} Hours
            </span>
          </div>

          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search course"
              className="w-full h-9 pl-3 pr-8 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[12.5px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">Course Details</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">Course Type</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">Start Date</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">Completion Date</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">Percentage</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">Result</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">Action</th>
              </tr>
            </thead>
            <tbody>
              {historyCourses.map((c, idx) => (
                <tr
                  key={c.id}
                  className={`${
                    idx % 2 === 0
                      ? 'bg-white dark:bg-[#292929]'
                      : 'bg-[#f8f9fb] dark:bg-[#242424]'
                  } border-b border-[#edf0f3] dark:border-[#333]`}
                >
                  <td className="py-2.5 px-4">
                    <Link
                      to={`/myCourseModule/${c.id}`}
                      className="text-[#1a5799] dark:text-[#3ea6ff] underline font-medium hover:text-[#134276]"
                    >
                      {c.title}
                    </Link>
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">{c.type}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap">{c.startDate || '-'}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap">{c.completedDate || '-'}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap font-semibold">{c.progress}%</td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        c.result === 'Pass'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300'
                      }`}
                    >
                      {c.result || '-'}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => setReviewCourse(c)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline"
                    >
                      <Star className="w-3.5 h-3.5 fill-[#f5a623] text-[#f5a623]" />
                      Rate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3 border-t border-[#e6e9ee] dark:border-[#3a3a3a] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6c757d] dark:text-gray-400">
          <span>{historyCourses.length} total</span>
          <div className="flex items-center gap-1">
            {[1].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={`w-7 h-7 rounded font-semibold ${
                  page === n ? 'bg-[#1a5799] text-white' : 'hover:bg-gray-100 dark:hover:bg-[#333]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ReviewModal course={reviewCourse} onClose={() => setReviewCourse(null)} />
    </div>
  );
};
