import React, { useState } from 'react';
import { Filter } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { TEAM_MEMBERS } from '../data/mockData';
import { Avatar } from '../components/Avatar';

const WORKFLOW_BUTTONS = [
  'My Team',
  'My Supervisor',
  'My Organization',
  'Learning Progress',
  'Request for Courses',
  'Assignments Review',
  'External Training Requests',
  'External Declaration Requests',
  'Managerial Evaluation',
  'User Added Competencies',
];

export const MyTeamPage: React.FC = () => {
  const { user } = useLMS();
  const [activeBtn, setActiveBtn] = useState('My Team');
  const [officeFilter, setOfficeFilter] = useState('');

  const members = TEAM_MEMBERS.filter((m) =>
    officeFilter ? m.office.toLowerCase().includes(officeFilter.toLowerCase()) : true
  );

  return (
    <div className="space-y-4">
      <div className="lxp-card p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] font-bold text-[#333] dark:text-white">{user.name}</h1>
          <div className="text-xs text-[#6c757d] dark:text-gray-400">
            Supervisor: <strong className="text-[#333] dark:text-gray-200">{user.supervisor}</strong>
          </div>
        </div>
        <div className="relative">
          <Filter className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={officeFilter}
            onChange={(e) => setOfficeFilter(e.target.value)}
            placeholder="Filter by office"
            className="h-9 pl-8 pr-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          />
        </div>
      </div>

      {/* 10 workflow buttons */}
      <div className="flex flex-wrap gap-2">
        {WORKFLOW_BUTTONS.map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => setActiveBtn(label)}
            className={`px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors ${
              activeBtn === label
                ? 'bg-[#1a5799] text-white border-[#1a5799]'
                : 'bg-white dark:bg-[#242424] border-[#d0d5dd] dark:border-[#444] text-[#333] dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#333]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="lxp-card p-5">
        <h2 className="text-[15.5px] font-bold text-[#333] dark:text-white mb-4">{activeBtn}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {members.map((m) => (
            <div
              key={m.name}
              className="p-4 rounded-xl border border-[#e6e8ec] dark:border-[#3a3a3a] flex items-center gap-3.5"
            >
              <Avatar initials={m.initials} color={m.color} size="lg" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-[#333] dark:text-white truncate">{m.name}</div>
                <div className="text-xs text-[#6c757d] dark:text-gray-400">
                  {m.role} • {m.office}
                </div>
                <div className="mt-2">
                  <div className="flex justify-between text-[11px] mb-1">
                    <span>Completed: {m.completed}</span>
                    <span className="font-semibold text-[#28a745]">{m.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#28a745]"
                      style={{ width: `${m.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
