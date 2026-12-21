import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { Avatar } from '../components/Avatar';

export const UserProfilePage: React.FC = () => {
  const { user, updateUser } = useLMS();
  const [tab, setTab] = useState<'personal' | 'basic'>('personal');
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    mobile: user.mobile,
    language: user.language,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="lxp-card overflow-hidden max-w-4xl">
      <div className="px-6 py-5 border-b border-[#e6e9ee] dark:border-[#3a3a3a] flex items-center gap-4">
        <Avatar initials={user.name} size="xl" illustrated />
        <div>
          <h1 className="text-[20px] font-bold text-[#333] dark:text-white">Profile</h1>
          <div className="text-sm font-semibold text-[#1a5799] dark:text-[#3ea6ff]">{user.name}</div>
          <div className="text-xs text-[#6c757d] dark:text-gray-400">
            BU : {user.businessUnit}
          </div>
        </div>
      </div>

      <div className="px-6 border-b border-[#e6e9ee] dark:border-[#3a3a3a] flex gap-6">
        <button
          type="button"
          onClick={() => setTab('personal')}
          className={`py-3 text-xs font-semibold border-b-[3px] ${
            tab === 'personal'
              ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
              : 'border-transparent text-gray-500'
          }`}
        >
          Personal Information
        </button>
        <button
          type="button"
          onClick={() => setTab('basic')}
          className={`py-3 text-xs font-semibold border-b-[3px] ${
            tab === 'basic'
              ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
              : 'border-transparent text-gray-500'
          }`}
        >
          Basic Information
        </button>
      </div>

      <form onSubmit={handleSave} className="p-6 space-y-5">
        <h2 className="text-[15px] font-bold text-[#333] dark:text-white">
          Account Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold mb-1 text-gray-600 dark:text-gray-300">
              User Id
            </label>
            <input
              value={user.userId}
              readOnly
              className="w-full h-9 px-3 rounded-md border border-gray-200 dark:border-[#444] bg-gray-100 dark:bg-[#1e1e1e]"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1 text-gray-600 dark:text-gray-300">
              User Name
            </label>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full h-9 px-3 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1 text-gray-600 dark:text-gray-300">
              Email Id
            </label>
            <input
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className="w-full h-9 px-3 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1 text-gray-600 dark:text-gray-300">
              Mobile Number
            </label>
            <input
              value={form.mobile}
              onChange={(e) => setForm((f) => ({ ...f, mobile: e.target.value }))}
              className="w-full h-9 px-3 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1 text-gray-600 dark:text-gray-300">
              User Role
            </label>
            <input
              value={user.role}
              readOnly
              className="w-full h-9 px-3 rounded-md border border-gray-200 dark:border-[#444] bg-gray-100 dark:bg-[#1e1e1e]"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1 text-gray-600 dark:text-gray-300">
              Language
            </label>
            <select
              value={form.language}
              onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))}
              className="w-full h-9 px-3 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Marathi</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="px-6 py-2 rounded-md bg-[#1a5799] hover:bg-[#134276] text-white text-xs font-semibold"
          >
            Save
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#28a745]">
              <CheckCircle2 className="w-4 h-4" /> Saved
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
