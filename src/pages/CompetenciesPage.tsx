import React, { useState } from 'react';
import { BarChart3, PieChart, Table } from 'lucide-react';

export const CompetenciesPage: React.FC = () => {
  const [view, setView] = useState<'table' | 'graph' | 'wheel'>('table');
  const [filters, setFilters] = useState({
    category: '',
    subcategory: '',
    competency: '',
  });

  const headers = [
    'Category',
    'Subcategory',
    'Competency',
    'Required Level',
    'Self Rating',
    'Supervisor Rating',
    'Adaptive Test',
    'Actions',
  ];

  return (
    <div className="lxp-card overflow-hidden">
      <div className="px-5 py-4 border-b border-[#e6e9ee] dark:border-[#3a3a3a] flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[20px] font-bold text-[#333] dark:text-white">
          My Competencies
        </h1>
        <div className="flex flex-wrap items-center gap-4 text-[13px] font-semibold">
          <button
            type="button"
            onClick={() => setView('table')}
            className={`inline-flex items-center gap-1.5 ${
              view === 'table'
                ? 'text-[#1a5799] dark:text-[#3ea6ff] underline'
                : 'text-[#6c757d] hover:text-[#333]'
            }`}
          >
            <Table className="w-4 h-4" />
            Competencies
          </button>
          <button
            type="button"
            onClick={() => setView('graph')}
            className={`inline-flex items-center gap-1.5 ${
              view === 'graph'
                ? 'text-[#1a5799] dark:text-[#3ea6ff] underline'
                : 'text-[#6c757d] hover:text-[#333]'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Competencies Graph
          </button>
          <button
            type="button"
            onClick={() => setView('wheel')}
            className={`inline-flex items-center gap-1.5 ${
              view === 'wheel'
                ? 'text-[#1a5799] dark:text-[#3ea6ff] underline'
                : 'text-[#6c757d] hover:text-[#333]'
            }`}
          >
            <PieChart className="w-4 h-4" />
            Competency Wheel
          </button>
        </div>
      </div>

      {view === 'table' ? (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              value={filters.category}
              onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
              placeholder="Filter Category"
              className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
            <input
              value={filters.subcategory}
              onChange={(e) => setFilters((f) => ({ ...f, subcategory: e.target.value }))}
              placeholder="Filter Subcategory"
              className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
            <input
              value={filters.competency}
              onChange={(e) => setFilters((f) => ({ ...f, competency: e.target.value }))}
              placeholder="Filter Competency"
              className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
          </div>

          <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
            <table className="w-full text-[12.5px]">
              <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
                <tr>
                  {headers.map((h) => (
                    <th key={h} className="py-2.5 px-3 text-left lxp-table-header whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td
                    colSpan={headers.length}
                    className="py-14 text-center text-sm text-[#6c757d] dark:text-gray-400"
                  >
                    No data to display
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="text-xs text-[#6c757d] dark:text-gray-400 px-1">0 total</div>
        </div>
      ) : (
        <div className="p-14 text-center space-y-2">
          <div className="text-base font-semibold text-[#333] dark:text-white">
            {view === 'graph' ? 'Competencies Graph' : 'Competency Wheel'}
          </div>
          <p className="text-xs text-[#6c757d] dark:text-gray-400">
            No competency mappings are assigned yet for this learner profile.
          </p>
        </div>
      )}
    </div>
  );
};
