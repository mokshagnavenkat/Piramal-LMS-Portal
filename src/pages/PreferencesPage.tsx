import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLMS } from '../context/LMSContext';

const LANDING_OPTIONS = [
  'Administration',
  'Admin Dashboard',
  'My Learning',
  'Personalized Dashboard',
  'My Dashboard',
  'Knowledge Cafe',
  'Explore',
  'Gamification',
];

export const PreferencesPage: React.FC = () => {
  const { user, updateUser } = useLMS();
  const [landingPage, setLandingPage] = useState(user.landingPage);
  const [language, setLanguage] = useState(user.language);
  const [leaderboardScope, setLeaderboardScope] = useState(user.leaderboardScope);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ landingPage, language, leaderboardScope });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="lxp-card max-w-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-[#e6e9ee] dark:border-[#3a3a3a]">
        <h1 className="text-[20px] font-bold text-[#333] dark:text-white">My Preferences</h1>
      </div>

      <form onSubmit={handleSave} className="p-6 space-y-5 text-xs">
        <div>
          <label className="block font-semibold mb-1.5 text-gray-700 dark:text-gray-200">
            My Landing Page
          </label>
          <select
            value={landingPage}
            onChange={(e) => setLandingPage(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            {LANDING_OPTIONS.map((opt) => (
              <option key={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-1.5 text-gray-700 dark:text-gray-200">
            Language
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Marathi</option>
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-1.5 text-gray-700 dark:text-gray-200">
            Show Leaderboard Data Based on
          </label>
          <select
            value={leaderboardScope}
            onChange={(e) => setLeaderboardScope(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            <option>Organization</option>
            <option>Department</option>
            <option>State Office</option>
            <option>Business Unit</option>
          </select>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <button
            type="submit"
            className="px-6 py-2 rounded-md bg-[#1a5799] hover:bg-[#134276] text-white font-semibold"
          >
            Save
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 font-semibold text-[#28a745]">
              <CheckCircle2 className="w-4 h-4" /> Preferences saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
