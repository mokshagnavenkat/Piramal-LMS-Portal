import React, { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { Avatar } from '../components/Avatar';

export const LeaderboardPage: React.FC = () => {
  const { leaderboard, user } = useLMS();
  const [mode, setMode] = useState<'Leaderboard' | 'Date-wise Leaderboard' | 'Campaign Leaderboard'>('Leaderboard');
  const [attrType, setAttrType] = useState('All');
  const [attrVal, setAttrVal] = useState('');
  const [limit, setLimit] = useState(10);

  const filtered = useMemo(() => {
    let list = [...leaderboard];
    if (attrVal.trim()) {
      const q = attrVal.toLowerCase();
      if (attrType === 'Department') {
        list = list.filter((e) => e.department.toLowerCase().includes(q));
      } else if (attrType === 'State Office') {
        list = list.filter((e) => e.stateOffice.toLowerCase().includes(q));
      } else {
        list = list.filter(
          (e) =>
            e.name.toLowerCase().includes(q) ||
            e.department.toLowerCase().includes(q) ||
            e.stateOffice.toLowerCase().includes(q)
        );
      }
    }
    return list.slice(0, limit);
  }, [leaderboard, attrType, attrVal, limit]);

  const exportCsv = () => {
    const rows = [
      ['Rank', 'Name', 'Club', 'Points', 'Department', 'State Office'],
      ...filtered.map((r) => [r.rank, r.name, r.club, r.points, r.department, r.stateOffice]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leaderboard.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="lxp-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e6e9ee] dark:border-[#3a3a3a] pb-3">
          <div className="flex flex-wrap items-center gap-2">
            {(['Leaderboard', 'Date-wise Leaderboard', 'Campaign Leaderboard'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  mode === m
                    ? 'bg-[#1a5799] text-white'
                    : 'bg-gray-100 dark:bg-[#333] text-[#333] dark:text-gray-200 hover:bg-gray-200'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#28a745] hover:bg-[#218838] text-white text-xs font-semibold"
          >
            <Download className="w-3.5 h-3.5" />
            XLS
          </button>
        </div>

        {/* Personal Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#f7f9fc] dark:bg-[#222] p-3.5 rounded-lg border border-[#e6e8ec] dark:border-[#3a3a3a]">
          <div>
            <div className="text-[11px] text-[#6c757d] dark:text-gray-400 uppercase font-semibold">
              My Rank
            </div>
            <div className="text-xl font-bold text-[#1a5799] dark:text-[#3ea6ff]">#{user.rank}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#6c757d] dark:text-gray-400 uppercase font-semibold">
              Club
            </div>
            <div className="text-xl font-bold text-[#e85c0f]">{user.club}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#6c757d] dark:text-gray-400 uppercase font-semibold">
              Points
            </div>
            <div className="text-xl font-bold text-[#28a745]">{user.points.toLocaleString()}</div>
          </div>
        </div>

        {/* Filter Row */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={attrType}
            onChange={(e) => setAttrType(e.target.value)}
            className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            <option value="All">Select Organization Attributes</option>
            <option value="Department">Department</option>
            <option value="State Office">State Office</option>
          </select>

          <input
            type="text"
            value={attrVal}
            onChange={(e) => setAttrVal(e.target.value)}
            placeholder="Enter Attribute Value"
            className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] flex-1 min-w-[180px]"
          />

          <select
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            {[5, 10, 25, 50, 100].map((n) => (
              <option key={n} value={n}>
                Top {n} Ranks
              </option>
            ))}
          </select>
        </div>

        <div className="text-[11px] text-[#7c848d] dark:text-gray-400">
          Last Update: Dec 21, 2026 11:44 AM
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header w-20">Rank</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Name</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Club</th>
                <th className="py-2.5 px-4 text-right lxp-table-header w-28">Points</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry, idx) => (
                <tr
                  key={entry.rank}
                  className={`${
                    idx % 2 === 0
                      ? 'bg-white dark:bg-[#292929]'
                      : 'bg-[#f8f9fb] dark:bg-[#242424]'
                  } border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]`}
                >
                  <td className="py-2.5 px-4 font-bold">{entry.rank}</td>
                  <td className="py-2.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <Avatar
                        initials={entry.initials}
                        color={entry.avatarColor}
                        size="sm"
                        illustrated={entry.isCurrentUser}
                      />
                      <div>
                        <div className="font-semibold text-[#333] dark:text-white">
                          {entry.name}
                        </div>
                        <div className="text-[11px] text-gray-400">
                          {entry.department} • {entry.stateOffice}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                      {entry.club}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-right font-bold">
                    {entry.points.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
