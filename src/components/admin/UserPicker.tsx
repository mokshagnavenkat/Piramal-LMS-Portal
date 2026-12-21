import React, { useMemo, useState } from 'react';
import { Check, Search } from 'lucide-react';
import { AdminUserRow } from '../../context/AdminContext';

interface UserPickerProps {
  users: AdminUserRow[];
  selectedUserIds: string[];
  onChange: (ids: string[]) => void;
  maxHeightClass?: string;
}

export const ROLE_BADGE_CLASS: Record<string, string> = {
  Administrator: 'bg-orange-100 text-[#c2410c] dark:bg-orange-950/50 dark:text-orange-300',
  Manager: 'bg-purple-100 text-[#6b21a8] dark:bg-purple-950/50 dark:text-purple-300',
  Learner: 'bg-blue-100 text-[#1a5799] dark:bg-blue-950/50 dark:text-[#3ea6ff]',
};

export const UserPicker: React.FC<UserPickerProps> = ({
  users,
  selectedUserIds,
  onChange,
  maxHeightClass = 'max-h-56',
}) => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [deptFilter, setDeptFilter] = useState('All');

  const departments = useMemo(
    () => Array.from(new Set(users.map((u) => u.department).filter(Boolean))),
    [users]
  );

  const filtered = useMemo(() => {
    return users.filter((u) => {
      if (roleFilter !== 'All' && u.role !== roleFilter) return false;
      if (deptFilter !== 'All' && u.department !== deptFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          u.userName.toLowerCase().includes(q) ||
          u.userId.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.department.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [users, roleFilter, deptFilter, search]);

  const toggleUser = (userId: string) => {
    if (selectedUserIds.includes(userId)) {
      onChange(selectedUserIds.filter((id) => id !== userId));
    } else {
      onChange([...selectedUserIds, userId]);
    }
  };

  const selectAllFiltered = () => {
    const next = new Set(selectedUserIds);
    filtered.forEach((u) => next.add(u.userId));
    onChange(Array.from(next));
  };

  const clearFiltered = () => {
    const filteredIds = new Set(filtered.map((u) => u.userId));
    onChange(selectedUserIds.filter((id) => !filteredIds.has(id)));
  };

  return (
    <div className="border border-[#d0d5dd] dark:border-[#444] rounded-lg overflow-hidden bg-white dark:bg-[#1e1e1e]">
      <div className="p-2.5 bg-[#f8f9fb] dark:bg-[#252525] border-b border-[#e5e8ec] dark:border-[#3a3a3a] space-y-2">
        <div className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[140px]">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, ID, email..."
              className="w-full h-8 pl-2.5 pr-7 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1a1a1a]"
            />
            <Search className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-2" />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="h-8 px-2 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1a1a1a]"
          >
            <option value="All">All Roles</option>
            <option value="Learner">Learner</option>
            <option value="Manager">Manager</option>
            <option value="Administrator">Administrator</option>
          </select>
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="h-8 px-2 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1a1a1a]"
          >
            <option value="All">All Departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#1a5799] dark:text-[#3ea6ff]">
            {selectedUserIds.length} user{selectedUserIds.length === 1 ? '' : 's'} selected
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={selectAllFiltered}
              className="font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline"
            >
              Select all ({filtered.length})
            </button>
            <button
              type="button"
              onClick={clearFiltered}
              className="text-gray-500 hover:underline"
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      <div className={`${maxHeightClass} overflow-y-auto divide-y divide-gray-100 dark:divide-neutral-700`}>
        {filtered.length === 0 ? (
          <div className="p-4 text-center text-xs text-gray-500">No users match this filter.</div>
        ) : (
          filtered.map((u) => {
            const checked = selectedUserIds.includes(u.userId);
            return (
              <label
                key={u.id}
                className={`flex items-center gap-2.5 px-3 py-2 cursor-pointer text-xs hover:bg-gray-50 dark:hover:bg-[#2c2c2c] ${
                  checked ? 'bg-blue-50/70 dark:bg-blue-950/30' : ''
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleUser(u.userId)}
                  className="sr-only"
                />
                <span
                  className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                    checked
                      ? 'bg-[#1a5799] border-[#1a5799] text-white'
                      : 'border-gray-300 dark:border-neutral-600'
                  }`}
                >
                  {checked && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#333] dark:text-white truncate">
                      {u.userName}
                    </span>
                    <span className="font-mono text-[10.5px] text-gray-500">{u.userId}</span>
                  </div>
                  <div className="text-[10.5px] text-gray-500 dark:text-gray-400 truncate">
                    {u.department} • {u.email}
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
                    ROLE_BADGE_CLASS[u.role] || ROLE_BADGE_CLASS.Learner
                  }`}
                >
                  {u.role}
                </span>
              </label>
            );
          })
        )}
      </div>
    </div>
  );
};
