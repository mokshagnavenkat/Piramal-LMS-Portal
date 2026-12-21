import React, { useState } from 'react';
import { BookOpen, Search } from 'lucide-react';

const DOCS = [
  {
    section: 'Admin Workflow (Web)',
    items: [
      {
        title: 'User Management & Roles',
        body: 'Administrators can onboard learners, update organization attributes, and assign Learner, Manager, or Admin roles from the Administration console.',
      },
      {
        title: 'Course Creation & Assignment',
        body: 'Publish E-Learning, VILT, Classroom, Assessment, or Blended programs and map them as Mandatory or Optional per business unit.',
      },
      {
        title: 'Reports & Analytics',
        body: 'Monitor login adoption, course completion percentages, and assessment pass rates across state offices and departments.',
      },
    ],
  },
  {
    section: 'User Workflow (Web)',
    items: [
      {
        title: 'Accessing My Learning & Catalog',
        body: 'Use the Dashboard carousel, the top My Learning button, or the global search bar to find assigned and catalog courses.',
      },
      {
        title: 'Tracking Progress & Certificates',
        body: 'Open any enrolled course module to track completion percentage, review history under Learning History, and view earned reward points.',
      },
      {
        title: 'Raising Support Requests',
        body: 'Go to My Support → Support Requests and click the + button to log a new ticket. Track resolution status directly in the table.',
      },
    ],
  },
];

export const HelpPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const allItems = DOCS.flatMap((d) =>
    d.items.map((i) => ({ ...i, section: d.section }))
  );
  const matches = query.trim()
    ? allItems.filter(
        (i) =>
          i.title.toLowerCase().includes(query.toLowerCase()) ||
          i.body.toLowerCase().includes(query.toLowerCase())
      )
    : allItems;

  const [selected, setSelected] = useState(allItems[0]);

  return (
    <div className="lxp-card overflow-hidden">
      {/* Slate-blue header banner */}
      <div className="bg-[#345c84] text-white px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold">How can we help?</h1>
          <p className="text-xs text-white/80 mt-0.5">
            Browse learner and administrator workflow guides
          </p>
        </div>

        <div className="relative w-full sm:w-72 flex items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            className="w-full h-9 pl-3 pr-16 rounded-md text-xs text-[#333] bg-white focus:outline-none"
          />
          <span className="absolute right-8 px-1.5 py-0.5 rounded bg-gray-200 text-[#333] text-[10px] font-bold">
            {query.trim() ? matches.length : 0}
          </span>
          <Search className="w-4 h-4 text-gray-500 absolute right-2.5" />
        </div>
      </div>

      {/* 2-pane documentation viewer */}
      <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
        <aside className="md:col-span-4 border-r border-[#e6e9ee] dark:border-[#3a3a3a] p-4 space-y-4 overflow-y-auto bg-[#fafbfc] dark:bg-[#222]">
          {DOCS.map((group) => (
            <div key={group.section}>
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#6c757d] dark:text-gray-400 mb-2">
                {group.section}
              </div>
              <div className="space-y-1">
                {group.items
                  .filter((i) => !query.trim() || matches.some((m) => m.title === i.title))
                  .map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setSelected({ ...item, section: group.section })}
                      className={`w-full text-left px-3 py-2 rounded-md text-[13px] transition-colors ${
                        selected.title === item.title
                          ? 'bg-[#1a5799] text-white font-semibold'
                          : 'hover:bg-gray-200/70 dark:hover:bg-[#333] text-[#333] dark:text-gray-200'
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
              </div>
            </div>
          ))}
        </aside>

        <article className="md:col-span-8 p-6 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a5799] dark:text-[#3ea6ff]">
            <BookOpen className="w-4 h-4" />
            {selected.section}
          </div>
          <h2 className="text-[20px] font-bold text-[#333] dark:text-white">{selected.title}</h2>
          <p className="text-[13.5px] text-[#495057] dark:text-gray-300 leading-relaxed">
            {selected.body}
          </p>
        </article>
      </div>
    </div>
  );
};
