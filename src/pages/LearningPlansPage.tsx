import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { useLMS } from '../context/LMSContext';

export const LearningPlansPage: React.FC = () => {
  const { courses } = useLMS();
  const [year, setYear] = useState('2021-22');
  const requested = courses.filter((c) => c.enrollment === 'requested');

  return (
    <div className="space-y-4">
      <div className="lxp-card px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[20px] font-bold text-[#333] dark:text-white">
          My Learning Needs (TNA)
        </h1>
        <div className="flex items-center gap-3">
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            <option>2019-20</option>
            <option>2021-22</option>
          </select>
          <Link
            to="/coursecatalogue"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] hover:bg-[#14467c] text-white text-xs font-semibold"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Catalogue
          </Link>
        </div>
      </div>

      <section className="lxp-card p-5 space-y-3">
        <h2 className="text-[15.5px] font-bold text-[#333] dark:text-white">
          My Requested Trainings ({year})
        </h2>
        {requested.length === 0 ? (
          <div className="py-10 text-center text-sm text-[#6c757d] dark:text-gray-400">
            No requested trainings found for TNA Year {year}. Visit the Catalogue to request a course.
          </div>
        ) : (
          <div className="space-y-2.5">
            {requested.map((c) => (
              <div
                key={c.id}
                className="p-3.5 rounded-lg border border-[#e6e8ec] dark:border-[#3a3a3a] flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-semibold text-[#333] dark:text-white">{c.title}</div>
                  <div className="text-xs text-gray-500">
                    Code: {c.code} • {c.type}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#17a2b8] text-white text-[11px] font-semibold">
                  Pending Approval
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="lxp-card p-5 space-y-2">
        <h2 className="text-[15.5px] font-bold text-[#333] dark:text-white">Approval Status</h2>
        <div className="py-8 text-center text-sm text-[#6c757d] dark:text-gray-400">
          No completed approval records for {year}.
        </div>
      </section>
    </div>
  );
};
