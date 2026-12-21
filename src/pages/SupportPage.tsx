import React, { useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { useLMS } from '../context/LMSContext';

interface SupportPageProps {
  mode: 'tickets' | 'suggestions';
}

export const SupportPage: React.FC<SupportPageProps> = ({ mode }) => {
  const { tickets, suggestions, addTicket, addSuggestion } = useLMS();
  const [entries, setEntries] = useState(10);
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const [formA, setFormA] = useState('Course Access');
  const [formB, setFormB] = useState('Login / Password');
  const [formC, setFormC] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formC.trim()) return;
    if (mode === 'tickets') {
      addTicket(formA, formB, formC.trim());
    } else {
      addSuggestion(formA, formC.trim());
    }
    setFormC('');
    setModalOpen(false);
  };

  const isTickets = mode === 'tickets';
  const filteredTickets = tickets.filter(
    (t) =>
      t.query.toLowerCase().includes(query.toLowerCase()) ||
      t.ticketNumber.toLowerCase().includes(query.toLowerCase())
  );
  const filteredSuggestions = suggestions.filter(
    (s) =>
      s.area.toLowerCase().includes(query.toLowerCase()) ||
      s.description.toLowerCase().includes(query.toLowerCase())
  );

  const rows = (isTickets ? filteredTickets : filteredSuggestions).slice(0, entries);

  return (
    <div className="space-y-4">
      <div className="lxp-card px-5 py-4 flex items-center justify-between">
        <h1 className="text-[20px] font-bold text-[#333] dark:text-white">
          {isTickets ? 'Support Requests' : 'Suggestions'}
        </h1>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          title={isTickets ? 'Add New Support Request' : 'Add New Suggestion'}
          className="w-9 h-9 rounded-full bg-[#1a5799] hover:bg-[#134276] text-white flex items-center justify-center shadow"
          aria-label="Add new entry"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      <div className="lxp-card p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="text-xs text-[#555] dark:text-gray-300 flex items-center gap-2">
            Show Entries
            <select
              value={entries}
              onChange={(e) => setEntries(Number(e.target.value))}
              className="h-8 px-2 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            >
              {[5, 10, 25, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </label>

          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-full h-9 pl-3 pr-8 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
          </div>
        </div>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[12.5px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              {isTickets ? (
                <tr>
                  <th className="py-2.5 px-3 text-left lxp-table-header">Category</th>
                  <th className="py-2.5 px-3 text-left lxp-table-header">Subcategory</th>
                  <th className="py-2.5 px-3 text-left lxp-table-header">Query</th>
                  <th className="py-2.5 px-3 text-left lxp-table-header">Ticket Number</th>
                  <th className="py-2.5 px-3 text-left lxp-table-header">Status</th>
                  <th className="py-2.5 px-3 text-left lxp-table-header">View</th>
                </tr>
              ) : (
                <tr>
                  <th className="py-2.5 px-3 text-left lxp-table-header">
                    Contextual Area of Business
                  </th>
                  <th className="py-2.5 px-3 text-left lxp-table-header">Detailed Description</th>
                  <th className="py-2.5 px-3 text-left lxp-table-header">Status</th>
                </tr>
              )}
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={isTickets ? 6 : 3}
                    className="py-14 text-center text-sm text-[#6c757d] dark:text-gray-400"
                  >
                    No data to display
                  </td>
                </tr>
              ) : isTickets ? (
                filteredTickets.slice(0, entries).map((t) => (
                  <tr key={t.id} className="border-b border-[#edf0f3] dark:border-[#333]">
                    <td className="py-2.5 px-3">{t.category}</td>
                    <td className="py-2.5 px-3">{t.subcategory}</td>
                    <td className="py-2.5 px-3 max-w-xs truncate">{t.query}</td>
                    <td className="py-2.5 px-3 font-mono font-semibold">{t.ticketNumber}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[#1a5799] text-[11px] font-semibold">
                        {t.status}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#1a5799] font-semibold">{t.createdAt}</td>
                  </tr>
                ))
              ) : (
                filteredSuggestions.slice(0, entries).map((s) => (
                  <tr key={s.id} className="border-b border-[#edf0f3] dark:border-[#333]">
                    <td className="py-2.5 px-3 font-semibold">{s.area}</td>
                    <td className="py-2.5 px-3">{s.description}</td>
                    <td className="py-2.5 px-3">
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-semibold">
                        {s.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d] dark:text-gray-400">
          {isTickets ? filteredTickets.length : filteredSuggestions.length} total
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleSubmit} className="lxp-card w-full max-w-md p-5 space-y-3.5">
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-neutral-700 pb-2">
              <h2 className="text-base font-bold text-[#333] dark:text-white">
                {isTickets ? 'New Support Request' : 'New Suggestion'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded hover:bg-gray-100 dark:hover:bg-[#333]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">
                {isTickets ? 'Category' : 'Contextual Area of Business'}
              </label>
              <input
                value={formA}
                onChange={(e) => setFormA(e.target.value)}
                required
                className="w-full h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
              />
            </div>

            {isTickets && (
              <div>
                <label className="block text-xs font-semibold mb-1">Subcategory</label>
                <input
                  value={formB}
                  onChange={(e) => setFormB(e.target.value)}
                  required
                  className="w-full h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold mb-1">
                {isTickets ? 'Query' : 'Detailed Description'}
              </label>
              <textarea
                rows={3}
                value={formC}
                onChange={(e) => setFormC(e.target.value)}
                required
                className="w-full p-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-1.5 text-xs rounded border border-gray-300 dark:border-neutral-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 text-xs font-semibold rounded bg-[#1a5799] text-white hover:bg-[#134276]"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
