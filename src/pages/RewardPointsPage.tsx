import React, { useState } from 'react';
import { Award, Trophy } from 'lucide-react';
import { useLMS } from '../context/LMSContext';

export const RewardPointsPage: React.FC = () => {
  const { user } = useLMS();
  const [tab, setTab] = useState<'points' | 'rules' | 'campaign'>('points');

  const ledger = [
    { activity: 'Completed Consumer Brand Excellence Assessment Q4 2026', date: '05-12-2026', points: '+250' },
    { activity: 'Completed Retail Care Portfolio Assessment Dec 2026', date: '09-12-2026', points: '+250' },
    { activity: 'Daily Login Streak Bonus (7 days)', date: '14-12-2026', points: '+100' },
    { activity: 'Knowledge Cafe Article Contribution', date: '18-12-2026', points: '+75' },
  ];

  return (
    <div className="lxp-card overflow-hidden">
      <div className="px-6 pt-4 border-b border-[#e6e9ee] dark:border-[#3a3a3a]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <h1 className="text-[20px] font-bold text-[#333] dark:text-white">My Reward Points</h1>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 font-bold text-sm">
            <Trophy className="w-4 h-4" />
            {user.points.toLocaleString()} Points ({user.club})
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto">
          {(
            [
              { id: 'points', label: 'Reward Points' },
              { id: 'rules', label: 'View Rule Book' },
              { id: 'campaign', label: 'Campaign Reward Points' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`pb-2.5 text-[13px] font-semibold whitespace-nowrap border-b-[3px] ${
                tab === t.id
                  ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
                  : 'border-transparent text-gray-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6">
        {tab === 'points' && (
          <div className="border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md overflow-hidden">
            <table className="w-full text-[13px]">
              <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
                <tr>
                  <th className="py-2.5 px-4 text-left lxp-table-header">Activity</th>
                  <th className="py-2.5 px-4 text-left lxp-table-header">Date</th>
                  <th className="py-2.5 px-4 text-right lxp-table-header">Points</th>
                </tr>
              </thead>
              <tbody>
                {ledger.map((row) => (
                  <tr key={row.activity} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                    <td className="py-2.5 px-4">{row.activity}</td>
                    <td className="py-2.5 px-4 text-gray-500">{row.date}</td>
                    <td className="py-2.5 px-4 text-right font-bold text-[#28a745]">
                      {row.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'rules' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {[
              { rule: 'Complete an E-Learning Module', pts: '+100 pts' },
              { rule: 'Pass Mandatory Assessment', pts: '+250 pts' },
              { rule: 'Attend Live VILT / Classroom Session', pts: '+150 pts' },
              { rule: 'Rate & Review a Course', pts: '+25 pts' },
            ].map((r) => (
              <div
                key={r.rule}
                className="p-4 rounded-lg border border-gray-200 dark:border-neutral-700 flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2 font-semibold">
                  <Award className="w-4 h-4 text-[#f5a623]" />
                  {r.rule}
                </span>
                <span className="font-bold text-[#1a5799] dark:text-[#3ea6ff]">{r.pts}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'campaign' && (
          <div className="py-12 text-center text-sm text-gray-500">
            No active campaign reward points recorded for this quarter.
          </div>
        )}
      </div>
    </div>
  );
};
