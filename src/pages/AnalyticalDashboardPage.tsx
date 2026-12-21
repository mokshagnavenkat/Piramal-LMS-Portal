import React, { useState } from 'react';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useLMS } from '../context/LMSContext';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export const AnalyticalDashboardPage: React.FC = () => {
  const { darkMode } = useLMS();
  const [tab, setTab] = useState<'login' | 'course'>('login');
  const [dept, setDept] = useState('All Departments');
  const [office, setOffice] = useState('All State Offices');
  const [category, setCategory] = useState('All User Categories');

  const offices = ['Maharashtra', 'Delhi NCR', 'Gujarat', 'Karnataka', 'West Bengal', 'Tamil Nadu'];
  const baseValues =
    tab === 'login' ? [88, 76, 82, 91, 69, 79] : [92, 81, 86, 94, 72, 84];
  const multiplier = office === 'All State Offices' ? 1 : 0.92;

  const data = {
    labels: offices,
    datasets: [
      {
        label: tab === 'login' ? 'Active Login %' : 'Course Completion %',
        data: baseValues.map((v) => Math.min(100, Math.round(v * multiplier))),
        backgroundColor: tab === 'login' ? '#1a5799' : '#28a745',
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: { color: darkMode ? '#cbd5e1' : '#555' },
        grid: { color: darkMode ? '#333' : '#eee' },
      },
      x: {
        ticks: { color: darkMode ? '#cbd5e1' : '#555' },
        grid: { display: false },
      },
    },
    plugins: {
      legend: { labels: { color: darkMode ? '#e2e8f0' : '#333' } },
    },
  };

  const selectClass =
    'h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]';

  return (
    <div className="lxp-card overflow-hidden">
      <div className="px-5 pt-4 border-b border-[#e6e9ee] dark:border-[#3a3a3a]">
        <h1 className="text-[20px] font-bold text-[#333] dark:text-white mb-2">
          Analytical Dashboard
        </h1>
        <div className="flex gap-6">
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`pb-2.5 text-[13px] font-semibold border-b-[3px] ${
              tab === 'login'
                ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
                : 'border-transparent text-[#6c757d]'
            }`}
          >
            Login Dashboard
          </button>
          <button
            type="button"
            onClick={() => setTab('course')}
            className={`pb-2.5 text-[13px] font-semibold border-b-[3px] ${
              tab === 'course'
                ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
                : 'border-transparent text-[#6c757d]'
            }`}
          >
            Course Wise Analysis
          </button>
        </div>
      </div>

      <div className="p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[16px] font-bold text-[#333] dark:text-white">
            {tab === 'login'
              ? 'State office wise login Analysis'
              : 'State office wise course completion Analysis'}
          </h2>

          <div className="flex flex-wrap gap-2.5">
            <select value={dept} onChange={(e) => setDept(e.target.value)} className={selectClass}>
              <option>All Departments</option>
              <option>Field Sales Excellence</option>
              <option>Brand Marketing</option>
              <option>Key Accounts</option>
            </select>
            <select value={office} onChange={(e) => setOffice(e.target.value)} className={selectClass}>
              <option>All State Offices</option>
              {offices.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={selectClass}
            >
              <option>All User Categories</option>
              <option>Field Force</option>
              <option>Managers</option>
              <option>Corporate</option>
            </select>
          </div>
        </div>

        <div className="h-[340px] w-full">
          <Bar data={data} options={options} />
        </div>
      </div>
    </div>
  );
};
