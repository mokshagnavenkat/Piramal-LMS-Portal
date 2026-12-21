import React, { useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  Edit2,
  Plus,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { AdminSubHeader, downloadCsv } from '../../components/admin/AdminSubHeader';
import { useAdmin, SmtpServerRow, EmailTemplateRow } from '../../context/AdminContext';
import { LANDING_PAGE_OPTIONS, LANGUAGE_OPTIONS } from '../../data/adminData';

/* 1. Configure Dashboard (/system-configuration/dashboard-configuration) */
export const DashboardConfigPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [rows, setRows] = useState(admin.dashboardConfig);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setAdmin((prev) => ({ ...prev, dashboardConfig: rows }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Dashboard Configuration"
        subtitle="Configure settings for dashboard widgets and menu names"
        tabId="configuration"
        tabLabel="Configuration"
      />
      <div className="lxp-card p-5 space-y-4">
        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">System Name</th>
                <th className="py-2.5 px-4 text-center lxp-table-header w-36">Display Name</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Changed Name</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr
                  key={r.systemName}
                  className={`${
                    idx % 2 === 0 ? 'bg-white dark:bg-[#292929]' : 'bg-[#f8f9fb] dark:bg-[#242424]'
                  } border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]`}
                >
                  <td className="py-2.5 px-4 font-medium">{r.systemName}</td>
                  <td className="py-2.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setRows((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, visible: !item.visible } : item
                          )
                        )
                      }
                      className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                        r.visible
                          ? 'bg-[#28a745] text-white'
                          : 'bg-gray-200 dark:bg-neutral-700 text-[#555] dark:text-gray-300'
                      }`}
                    >
                      {r.visible ? 'Yes' : 'No'}
                    </button>
                  </td>
                  <td className="py-2 px-4">
                    <input
                      value={r.changedName}
                      onChange={(e) =>
                        setRows((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, changedName: e.target.value } : item
                          )
                        )
                      }
                      className="w-full max-w-md h-8 px-3 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2 rounded-md bg-[#1a5799] hover:bg-[#134276] text-white text-xs font-semibold"
          >
            Save
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#28a745]">
              <CheckCircle2 className="w-4 h-4" /> Saved locally
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

/* 2. Configure Organization Preferences (/system-configuration/organization-preference) */
export const OrgPreferencePage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [landing, setLanding] = useState(admin.orgLandingPage);
  const [lang, setLang] = useState(admin.orgLanguage);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({ ...prev, orgLandingPage: landing, orgLanguage: lang }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Organization Preferences"
        subtitle="Configure default organization landing page and language"
        tabId="configuration"
        tabLabel="Configuration"
      />
      <form onSubmit={handleSave} className="lxp-card max-w-2xl p-6 space-y-5 text-xs">
        <div>
          <label className="block font-semibold mb-1.5 text-gray-700 dark:text-gray-200">
            Organization Landing Page
          </label>
          <select
            value={landing}
            onChange={(e) => setLanding(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            {LANDING_PAGE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold mb-1.5 text-gray-700 dark:text-gray-200">
            Language
          </label>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="w-full h-10 px-3 rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            {LANGUAGE_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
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

/* 3. Layout Configuration (/layout-configuration) */
export const LayoutConfigPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<{ id: string; displayName: string } | null>(null);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filtered = admin.layoutConfig.filter(
    (l) =>
      l.name.toLowerCase().includes(query.toLowerCase()) ||
      l.displayName.toLowerCase().includes(query.toLowerCase())
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const slice = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleVis = (id: string) => {
    setAdmin((prev) => ({
      ...prev,
      layoutConfig: prev.layoutConfig.map((r) =>
        r.id === id ? { ...r, visible: !r.visible } : r
      ),
    }));
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setAdmin((prev) => ({
      ...prev,
      layoutConfig: prev.layoutConfig.map((r) =>
        r.id === editing.id ? { ...r, displayName: editing.displayName } : r
      ),
    }));
    setEditing(null);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Layout Configuration"
        subtitle="Layout menu labels and visibility settings"
        tabId="configuration"
        tabLabel="Configuration"
      />
      <div className="lxp-card p-4 space-y-4">
        <div className="relative max-w-xs">
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search layout item"
            className="w-full h-9 pl-3 pr-8 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          />
          <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
        </div>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">Name</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Display Name</th>
                <th className="py-2.5 px-4 text-center lxp-table-header w-28">Visibility</th>
                <th className="py-2.5 px-4 text-center lxp-table-header w-24">Action</th>
              </tr>
            </thead>
            <tbody>
              {slice.map((r, idx) => (
                <tr
                  key={r.id}
                  className={`${
                    idx % 2 === 0 ? 'bg-white dark:bg-[#292929]' : 'bg-[#f8f9fb] dark:bg-[#242424]'
                  } border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]`}
                >
                  <td className="py-2.5 px-4 font-medium">{r.name}</td>
                  <td className="py-2.5 px-4">{r.displayName}</td>
                  <td className="py-2.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => toggleVis(r.id)}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        r.visible ? 'bg-[#28a745] text-white' : 'bg-gray-200 text-gray-600'
                      }`}
                    >
                      {r.visible ? 'Visible' : 'Hidden'}
                    </button>
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => setEditing({ id: r.id, displayName: r.displayName })}
                      className="p-1.5 rounded hover:bg-blue-50 dark:hover:bg-blue-950/40 text-[#1a5799] dark:text-[#3ea6ff]"
                      title="Edit Display Name"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between text-xs text-[#6c757d]">
          <span>{filtered.length} total</span>
          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className={`w-7 h-7 rounded font-semibold ${
                  page === n ? 'bg-[#1a5799] text-white' : 'hover:bg-gray-100 dark:hover:bg-[#333]'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={saveEdit} className="lxp-card w-full max-w-sm p-5 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold">Edit Display Name</h3>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              value={editing.displayName}
              onChange={(e) => setEditing({ ...editing, displayName: e.target.value })}
              required
              className="w-full h-9 px-3 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="px-3 py-1.5 text-xs border rounded">
                Cancel
              </button>
              <button type="submit" className="px-4 py-1.5 text-xs font-semibold rounded bg-[#1a5799] text-white">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 4. SMTP Server Setup Configuration (/alert-management/smtp-server-setup) */
export const SmtpConfigPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [entries, setEntries] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<Omit<SmtpServerRow, 'id'>>({
    hostName: '',
    userName: '',
    fromEmail: '',
    secureConnection: true,
    status: 'Active',
    portNumber: 587,
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({
      ...prev,
      smtpServers: [{ id: `sm-${Date.now()}`, ...form }, ...prev.smtpServers],
    }));
    setForm({ hostName: '', userName: '', fromEmail: '', secureConnection: true, status: 'Active', portNumber: 587 });
    setModalOpen(false);
  };

  const toggleStatus = (id: string) => {
    setAdmin((prev) => ({
      ...prev,
      smtpServers: prev.smtpServers.map((s) =>
        s.id === id ? { ...s, status: s.status === 'Active' ? 'Inactive' : 'Active' } : s
      ),
    }));
  };

  const remove = (id: string) => {
    setAdmin((prev) => ({ ...prev, smtpServers: prev.smtpServers.filter((s) => s.id !== id) }));
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="SMTP Server Setup Configuration"
        subtitle="Configure mail servers for system notifications"
        tabId="configuration"
        tabLabel="Configuration"
        actions={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold hover:bg-[#134276]"
          >
            <Plus className="w-4 h-4" /> Add SMTP
          </button>
        }
      />
      <div className="lxp-card p-4 space-y-4">
        <label className="text-xs flex items-center gap-2">
          Show Entries
          <select
            value={entries}
            onChange={(e) => setEntries(Number(e.target.value))}
            className="h-8 px-2 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            {[5, 10, 25, 50, 100].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[12.5px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-3 text-left lxp-table-header">Host Name</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">User Name</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">From Email Address</th>
                <th className="py-2.5 px-3 text-center lxp-table-header">Secure Connection</th>
                <th className="py-2.5 px-3 text-center lxp-table-header">Status</th>
                <th className="py-2.5 px-3 text-center lxp-table-header">Port Number</th>
                <th className="py-2.5 px-3 text-center lxp-table-header">Action</th>
              </tr>
            </thead>
            <tbody>
              {admin.smtpServers.slice(0, entries).map((s) => (
                <tr key={s.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-3 font-medium">{s.hostName}</td>
                  <td className="py-2.5 px-3">{s.userName}</td>
                  <td className="py-2.5 px-3">{s.fromEmail}</td>
                  <td className="py-2.5 px-3 text-center">{s.secureConnection ? 'Yes' : 'No'}</td>
                  <td className="py-2.5 px-3 text-center">
                    <button
                      type="button"
                      onClick={() => toggleStatus(s.id)}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        s.status === 'Active' ? 'bg-[#28a745] text-white' : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {s.status}
                    </button>
                  </td>
                  <td className="py-2.5 px-3 text-center">{s.portNumber}</td>
                  <td className="py-2.5 px-3 text-center">
                    <button type="button" onClick={() => remove(s.id)} className="p-1 text-[#dc3545] hover:bg-red-50 rounded">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{admin.smtpServers.length} total</div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Add SMTP Server</h3>
              <button type="button" onClick={() => setModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Host Name" value={form.hostName} onChange={(e) => setForm({ ...form, hostName: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input required placeholder="User Name" value={form.userName} onChange={(e) => setForm({ ...form, userName: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input required type="email" placeholder="From Email Address" value={form.fromEmail} onChange={(e) => setForm({ ...form, fromEmail: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <div className="flex gap-3">
              <input required type="number" placeholder="Port" value={form.portNumber} onChange={(e) => setForm({ ...form, portNumber: Number(e.target.value) })} className="w-28 h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={form.secureConnection} onChange={(e) => setForm({ ...form, secureConnection: e.target.checked })} />
                Secure Connection (TLS)
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 5. Email Alert Template (/alert-management/email-alert-template) */
export const EmailTemplatePage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [entries, setEntries] = useState(10);
  const [editing, setEditing] = useState<EmailTemplateRow | null>(null);

  const saveTemplate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setAdmin((prev) => ({
      ...prev,
      emailTemplates: prev.emailTemplates.map((t) => (t.id === editing.id ? editing : t)),
    }));
    setEditing(null);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Email Alert Template"
        subtitle="Configure automated email templates for platform events"
        tabId="configuration"
        tabLabel="Configuration"
      />
      <div className="lxp-card p-4 space-y-4">
        <label className="text-xs flex items-center gap-2">
          Show entries
          <select
            value={entries}
            onChange={(e) => setEntries(Number(e.target.value))}
            className="h-8 px-2 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            {[5, 10, 25, 50, 100].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </label>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">Event Title</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Mail Subject</th>
                <th className="py-2.5 px-4 text-center lxp-table-header w-28">Status</th>
                <th className="py-2.5 px-4 text-center lxp-table-header w-24">Action</th>
              </tr>
            </thead>
            <tbody>
              {admin.emailTemplates.slice(0, entries).map((t) => (
                <tr key={t.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-4 font-semibold">{t.eventTitle}</td>
                  <td className="py-2.5 px-4">{t.mailSubject}</td>
                  <td className="py-2.5 px-4 text-center">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        t.status === 'Active' ? 'bg-[#28a745] text-white' : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {t.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => setEditing(t)}
                      className="p-1.5 rounded text-[#1a5799] dark:text-[#3ea6ff] hover:bg-blue-50 dark:hover:bg-blue-950/40"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={saveTemplate} className="lxp-card w-full max-w-lg p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Edit Template — {editing.eventTitle}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="w-4 h-4" /></button>
            </div>
            <div>
              <label className="block font-semibold mb-1">Mail Subject</label>
              <input value={editing.mailSubject} onChange={(e) => setEditing({ ...editing, mailSubject: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            </div>
            <div>
              <label className="block font-semibold mb-1">Body</label>
              <textarea rows={4} value={editing.body} onChange={(e) => setEditing({ ...editing, body: e.target.value })} className="w-full p-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            </div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={editing.status === 'Active'}
                onChange={(e) => setEditing({ ...editing, status: e.target.checked ? 'Active' : 'Inactive' })}
              />
              Active
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="px-3 py-1.5 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 6. Application Configurable Parameters (/system-configuration/configurable) */
export const AppConfigParamsPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [searchParams] = useSearchParams();
  const initialGroup = searchParams.get('group') || 'All';
  const [groupFilter, setGroupFilter] = useState(initialGroup);
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState(admin.appParams);
  const [saved, setSaved] = useState(false);

  const visible = useMemo(
    () =>
      draft.filter((p) => {
        if (groupFilter !== 'All' && p.group !== groupFilter) return false;
        if (search.trim() && !p.label.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
      }),
    [draft, groupFilter, search]
  );

  const updateVal = (id: string, value: string | boolean) => {
    setDraft((prev) => prev.map((p) => (p.id === id ? { ...p, value } : p)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({ ...prev, appParams: draft }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Application Configurable Parameters"
        subtitle="System parameters covering authentication, dates, labels, notifications, ILT, and courses"
        tabId="configuration"
        tabLabel="Configuration"
      />
      <form onSubmit={handleSubmit} className="lxp-card p-5 space-y-4">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[220px]">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search parameters..."
              className="w-full h-9 pl-3 pr-8 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
          </div>
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            {['All', 'General', 'ILT', 'Email', 'SMS', 'Preference', 'Teams', 'Course'].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {visible.map((p) => (
            <div
              key={p.id}
              className="p-3.5 rounded-lg border border-[#e6e9ee] dark:border-[#3a3a3a] bg-[#fafbfc] dark:bg-[#242424] flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <label className="text-[12.5px] font-semibold text-[#333] dark:text-gray-100">
                  {p.label}
                </label>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#1a5799] dark:text-[#3ea6ff] shrink-0">
                  {p.group}
                </span>
              </div>

              {p.type === 'boolean' ? (
                <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(p.value)}
                    onChange={(e) => updateVal(p.id, e.target.checked)}
                    className="w-4 h-4 accent-[#1a5799]"
                  />
                  <span>{p.value ? 'Yes (Enabled)' : 'No (Disabled)'}</span>
                </label>
              ) : p.type === 'select' ? (
                <select
                  value={String(p.value)}
                  onChange={(e) => updateVal(p.id, e.target.value)}
                  className="h-9 px-3 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                >
                  {p.options?.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={p.type === 'number' ? 'number' : 'text'}
                  value={String(p.value)}
                  onChange={(e) => updateVal(p.id, e.target.value)}
                  className="h-9 px-3 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 pt-2 border-t border-gray-100 dark:border-neutral-700">
          <button
            type="submit"
            className="px-6 py-2 rounded-md bg-[#1a5799] hover:bg-[#134276] text-white text-xs font-semibold"
          >
            Submit
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#28a745]">
              <CheckCircle2 className="w-4 h-4" /> Parameters updated
            </span>
          )}
        </div>
      </form>
    </div>
  );
};

/* 7. Data Migrations (/data-migrations/:kind) */
export const DataMigrationPage: React.FC = () => {
  const { kind } = useParams<{ kind: string }>();
  const [selectedFile, setSelectedFile] = useState<string>('');
  const [statusMsg, setStatusMsg] = useState('');

  const TITLES: Record<string, string> = {
    'past-course-completion': 'Past Course Completion',
    schedule: 'Schedule Data Migration',
    'course-module': 'Course/Module Data Migration',
    'competency-migration': 'Competency Data Migration',
    'course-applicability-import': 'Course Applicability Import',
  };
  const title = TITLES[kind || ''] || 'Data Migration';

  const handleDownloadTemplate = () => {
    downloadCsv(
      `${kind || 'migration'}-template.csv`,
      ['UserId*', 'CourseCode*', 'CompletionDate(dd-MM-yyyy)*', 'Status(true/false)*', 'Score'],
      [['EMP10042', '1201', '21-12-2026', 'true', '92']]
    );
  };

  const handleImport = () => {
    if (!selectedFile) return;
    setStatusMsg(`Simulated import completed cleanly for "${selectedFile}" (0 errors).`);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title={title}
        subtitle="Bulk upload Excel/CSV data using the standard import format"
        tabId={kind === 'course-applicability-import' ? 'course-management' : 'configuration'}
        tabLabel={kind === 'course-applicability-import' ? 'Course Management' : 'Configuration'}
      />

      <div className="lxp-card p-6 space-y-5 max-w-3xl">
        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-[#1a5799] text-[#1a5799] dark:text-[#3ea6ff] text-xs font-semibold cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/30">
            <Upload className="w-4 h-4" />
            Choose file
            <input
              type="file"
              accept=".xlsx,.xls,.csv"
              className="hidden"
              onChange={(e) => {
                setSelectedFile(e.target.files?.[0]?.name || '');
                setStatusMsg('');
              }}
            />
          </label>

          {selectedFile && (
            <span className="text-xs font-medium text-[#333] dark:text-gray-200">
              Selected: <strong>{selectedFile}</strong>
            </span>
          )}

          <button
            type="button"
            onClick={handleDownloadTemplate}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#187ba0] dark:text-[#3ea6ff] hover:underline ml-auto"
          >
            <Download className="w-4 h-4" />
            Download expected import file format
          </button>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            disabled={!selectedFile}
            onClick={handleImport}
            className="px-5 py-2 rounded-md bg-[#1a5799] hover:bg-[#134276] disabled:opacity-40 text-white text-xs font-semibold"
          >
            Import
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedFile('');
              setStatusMsg('');
            }}
            className="px-4 py-2 rounded-md border border-gray-300 dark:border-neutral-600 text-xs font-semibold"
          >
            Cancel Selected File
          </button>
        </div>

        {statusMsg && (
          <div className="p-3 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> {statusMsg}
          </div>
        )}

        <div className="p-4 rounded-lg bg-[#f8f9fb] dark:bg-[#222] border border-[#e6e8ec] dark:border-[#3a3a3a] space-y-1.5 text-xs text-[#495057] dark:text-gray-300">
          <div className="font-bold text-[#333] dark:text-white mb-1">Upload Instructions</div>
          <ol className="list-decimal list-inside space-y-1">
            <li>Download the expected import file format template above.</li>
            <li>Columns marked with <code>*</code> are mandatory headers and must not be renamed.</li>
            <li>Use <code>dd-MM-yyyy</code> format for all date columns.</li>
            <li>Use <code>true</code> / <code>false</code> values for boolean status columns.</li>
            <li>Save the workbook as <code>.xlsx</code> or <code>.csv</code> before selecting and importing.</li>
          </ol>
        </div>
      </div>
    </div>
  );
};
