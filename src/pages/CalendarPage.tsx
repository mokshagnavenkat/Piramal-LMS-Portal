import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { INITIAL_EVENTS } from '../data/mockData';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CalendarPage: React.FC = () => {
  const [tab, setTab] = useState<'Learner Schedule' | 'Organization Session'>('Learner Schedule');
  const [view, setView] = useState<'Year' | 'Month' | 'Week' | 'Day'>('Month');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 11, 21));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthLabel = currentDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });

  const cells = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const result: Array<{ day: number | null; dateStr: string }> = [];
    for (let i = 0; i < firstDay; i++) result.push({ day: null, dateStr: '' });
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      result.push({ day: d, dateStr: ds });
    }
    return result;
  }, [year, month]);

  const tabEvents = INITIAL_EVENTS.filter((e) => e.type === tab);

  const exportCsv = () => {
    const rows = [
      ['Title', 'Date', 'Time', 'Mode', 'Instructor'],
      ...tabEvents.map((e) => [e.title, e.date, e.time, e.mode, e.instructor]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'calendar-schedule.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="lxp-card overflow-hidden">
      <div className="px-5 pt-4 border-b border-[#e6e9ee] dark:border-[#3a3a3a] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] font-bold text-[#333] dark:text-white mb-2">Calendar</h1>
          <div className="flex gap-5">
            {(['Learner Schedule', 'Organization Session'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`pb-2.5 text-[13px] font-semibold border-b-[3px] ${
                  tab === t
                    ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
                    : 'border-transparent text-[#6c757d]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff] text-xs font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/30 mb-2"
        >
          <Download className="w-3.5 h-3.5" />
          Learner Export
        </button>
      </div>

      {/* FullCalendar-style Toolbar */}
      <div className="px-5 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0f3] dark:border-[#333]">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
            className="w-8 h-8 rounded bg-[#007bff] hover:bg-[#0069d9] text-white flex items-center justify-center"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
            className="w-8 h-8 rounded bg-[#007bff] hover:bg-[#0069d9] text-white flex items-center justify-center"
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <h2 className="text-[18px] font-bold text-[#333] dark:text-white">{monthLabel}</h2>

        <div className="inline-flex rounded-md overflow-hidden border border-[#d0d5dd] dark:border-[#444]">
          {(['Year', 'Month', 'Week', 'Day'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`px-3 py-1.5 text-xs font-semibold ${
                view === v
                  ? 'bg-[#1a5799] text-white'
                  : 'bg-white dark:bg-[#1e1e1e] text-[#333] dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-[#333]'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="p-4">
        {view === 'Month' ? (
          <div className="border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md overflow-hidden">
            <div className="grid grid-cols-7 bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              {DAYS.map((d) => (
                <div
                  key={d}
                  className="py-2 text-center text-xs font-semibold text-[#555] dark:text-gray-300 border-r last:border-r-0 border-[#e6e8ec] dark:border-[#3a3a3a]"
                >
                  {d}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {cells.map((cell, idx) => {
                const dayEvents = cell.dateStr
                  ? tabEvents.filter((e) => e.date === cell.dateStr)
                  : [];
                const isToday = cell.dateStr === '2026-12-21';
                return (
                  <div
                    key={idx}
                    className={`min-h-[92px] p-1.5 border-r border-b border-[#edf0f3] dark:border-[#333] ${
                      isToday ? 'bg-blue-50/70 dark:bg-blue-950/30' : 'bg-white dark:bg-[#242424]'
                    }`}
                  >
                    {cell.day && (
                      <div
                        className={`text-[11.5px] font-semibold mb-1 ${
                          isToday
                            ? 'text-[#1a5799] dark:text-[#3ea6ff]'
                            : 'text-[#555] dark:text-gray-300'
                        }`}
                      >
                        {cell.day}
                      </div>
                    )}
                    <div className="space-y-1">
                      {dayEvents.map((ev) => (
                        <div
                          key={ev.id}
                          className="text-[10px] leading-tight px-1.5 py-1 rounded bg-[#1a5799] text-white font-medium truncate"
                          title={`${ev.title} (${ev.time})`}
                        >
                          {ev.title}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-2.5">
            {tabEvents.length === 0 ? (
              <p className="py-10 text-center text-sm text-gray-500">No events scheduled.</p>
            ) : (
              tabEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="p-3.5 rounded-lg border border-[#e6e8ec] dark:border-[#3a3a3a] flex flex-wrap items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#333] dark:text-white">
                      {ev.title}
                    </div>
                    <div className="text-xs text-[#6c757d] dark:text-gray-400">
                      {ev.date} • {ev.time} • {ev.instructor}
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#1a5799] text-white text-[11px] font-semibold">
                    {ev.mode}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
