import React, { useState } from 'react';
import {
  BookOpen,
  ClipboardList,
  FileText,
  Film,
  HelpCircle,
  Library,
  Newspaper,
  ShieldAlert,
  Vote,
  X,
} from 'lucide-react';
import { KNOWLEDGE_CAFE_SECTIONS } from '../data/mockData';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  'News Updates': Newspaper,
  'Media library': Film,
  'Interesting Articles': BookOpen,
  'Quiz Corner': HelpCircle,
  'Survey Section': ClipboardList,
  'Opinion Poll': Vote,
  Publications: FileText,
  'Central Library': Library,
  'Policy Documents': ShieldAlert,
};

export const KnowledgeCafePage: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<{ title: string; subtitle: string; count: string } | null>(null);

  return (
    <div className="space-y-4">
      <div className="lxp-card px-5 py-4">
        <h1 className="text-[20px] font-bold text-[#333] dark:text-white">Knowledge Cafe</h1>
        <p className="text-xs text-[#6c757d] dark:text-gray-400 mt-0.5">
          Explore curated articles, polls, quizzes, reference libraries, and policy updates.
        </p>
      </div>

      {KNOWLEDGE_CAFE_SECTIONS.map((section) => (
        <section key={section.title} className="lxp-card p-5">
          <h2 className="text-[15.5px] font-bold text-[#333] dark:text-white mb-4 border-b border-gray-100 dark:border-neutral-700 pb-2">
            {section.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {section.items.map((item) => {
              const Icon = ICON_MAP[item.title] || BookOpen;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="text-left p-4 rounded-xl border border-gray-200 dark:border-neutral-700 hover:shadow-md hover:border-[#1a5799]/50 transition-all flex items-start gap-3.5 bg-white dark:bg-[#242424]"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: item.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-bold text-[#333] dark:text-white truncate">
                        {item.title}
                      </span>
                      <span className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 shrink-0">
                        {item.count}
                      </span>
                    </div>
                    <p className="text-xs text-[#6c757d] dark:text-gray-400 mt-1">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ))}

      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="lxp-card w-full max-w-md p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#333] dark:text-white">
                {selectedItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="p-1 rounded hover:bg-gray-100 dark:hover:bg-[#333]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#6c757d] dark:text-gray-300">{selectedItem.subtitle}</p>
            <div className="p-3 rounded-lg bg-gray-50 dark:bg-[#222] text-xs text-gray-500 dark:text-gray-300">
              Showing synthetic placeholder view ({selectedItem.count}). Connect your content repository to browse live library assets.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
