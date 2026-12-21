import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Gamepad2,
  Shield,
  Table,
  User,
  Users,
  Wrench,
} from 'lucide-react';
import { ADMIN_TABS, AdminTabId } from '../data/adminData';

const TAB_ICONS = {
  wrench: Wrench,
  book: BookOpen,
  gamepad: Gamepad2,
  shield: Shield,
  table: Table,
  users: Users,
  user: User,
};

export const AdminPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab') as AdminTabId | null;
  const activeTabId: AdminTabId =
    ADMIN_TABS.some((t) => t.id === rawTab) && rawTab ? rawTab : 'configuration';

  const activeTab = ADMIN_TABS.find((t) => t.id === activeTabId) || ADMIN_TABS[0];

  const handleSelectTab = (id: AdminTabId) => {
    setSearchParams({ tab: id }, { replace: true });
  };

  return (
    <div className="w-full">
      {/* 7-Tab Horizontal Pill Strip matching live <app-setting> */}
      <div className="overflow-x-auto lxp-scrollbar pb-0.5">
        <nav
          role="tablist"
          aria-label="Administration Sections"
          className="flex min-w-max border-b-0"
        >
          {ADMIN_TABS.map((tab, idx) => {
            const Icon = TAB_ICONS[tab.icon];
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                id={`pills-home-tab-${idx}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectTab(tab.id)}
                className={`flex-1 min-w-[140px] px-4 py-3 text-[13px] font-semibold inline-flex items-center justify-center gap-2 rounded-t-[10px] transition-colors whitespace-nowrap ${
                  idx < ADMIN_TABS.length - 1
                    ? 'border-r-2 border-[#cccccc] dark:border-[#3a3a3a]'
                    : ''
                } ${
                  isActive
                    ? 'bg-[#6c757d] text-white shadow-sm'
                    : 'bg-white dark:bg-[#242424] text-[#333333] dark:text-gray-200 hover:bg-[#eef1f5] dark:hover:bg-[#333333]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* White Bordered Tab Content Panel */}
      <div
        id="nav-tabContent"
        className="bg-white dark:bg-[#1e1e1e] border border-[#dce1e7] dark:border-[#3a3a3a] rounded-b-[10px] rounded-tr-[10px] shadow-[0_1px_4px_rgba(0,0,0,0.08)] p-5 sm:p-6 space-y-6"
      >
        {activeTab.groups.map((group, gIdx) => (
          <section key={group.title} className="space-y-3.5">
            <h3
              className={`text-[16px] font-semibold text-[#333333] dark:text-white pb-2 ${
                gIdx > 0 ? 'border-b border-[#e5e8ec] dark:border-[#3a3a3a]' : 'border-b border-[#edf0f3] dark:border-[#333]'
              }`}
            >
              {group.title}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {group.tiles.map((tile) => (
                <Link
                  key={tile.id}
                  id={tile.id}
                  to={tile.route}
                  className="group block bg-white dark:bg-[#292929] border border-[#e6e9ee] dark:border-[#3d3d3d] rounded-[8px] px-4 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.14)] hover:border-[#1a5799]/50 dark:hover:border-[#31A6FF] transition-all"
                >
                  <h5 className="text-[13.5px] font-bold text-[#2d3339] dark:text-white group-hover:text-[#1a5799] dark:group-hover:text-[#3ea6ff] leading-snug mb-1">
                    {tile.title}
                  </h5>
                  <p className="text-[12px] text-[#6c757d] dark:text-gray-400 leading-snug">
                    {tile.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
