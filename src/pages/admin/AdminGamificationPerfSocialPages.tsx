import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Download, Edit2, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { AdminSubHeader, downloadCsv } from '../../components/admin/AdminSubHeader';
import { useAdmin, GamificationLevelRow, RewardRuleRow } from '../../context/AdminContext';

/* 14. Reward Points Setting (/system-configuration/reward-points) */
export const RewardPointsAdminPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [entries, setEntries] = useState(10);
  const [editing, setEditing] = useState<RewardRuleRow | null>(null);

  const exportCsv = () => {
    downloadCsv(
      'reward-points-settings.csv',
      ['Function Name', 'Category', 'Condition', 'Points', 'Status'],
      admin.rewardRules.map((r) => [r.functionName, r.category, r.condition, r.points, r.status])
    );
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setAdmin((prev) => ({
      ...prev,
      rewardRules: prev.rewardRules.map((r) => (r.id === editing.id ? editing : r)),
    }));
    setEditing(null);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Reward Points Setting"
        subtitle="Manage points rules across logins, courses, missions, and assessments"
        tabId="gamification"
        tabLabel="Gamification"
        actions={
          <button type="button" onClick={exportCsv} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#28a745] text-white text-xs font-semibold hover:bg-[#218838]">
            <Download className="w-3.5 h-3.5" /> XLS
          </button>
        }
      />

      <div className="lxp-card p-4 space-y-4">
        <label className="text-xs flex items-center gap-2">
          Show Entries
          <select value={entries} onChange={(e) => setEntries(Number(e.target.value))} className="h-8 px-2 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
            {[5, 10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                {['Function Name', 'Category', 'Condition', 'Points', 'Status', 'Action'].map((h) => (
                  <th key={h} className="py-2.5 px-3 text-left lxp-table-header whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {admin.rewardRules.slice(0, entries).map((r) => (
                <tr key={r.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-3 font-semibold">{r.functionName}</td>
                  <td className="py-2.5 px-3">{r.category}</td>
                  <td className="py-2.5 px-3 text-[#555] dark:text-gray-300">{r.condition}</td>
                  <td className="py-2.5 px-3 font-bold text-[#1a5799] dark:text-[#3ea6ff]">{r.points}</td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${r.status === 'Active' ? 'bg-[#28a745] text-white' : 'bg-gray-200 text-gray-700'}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <button type="button" onClick={() => setEditing(r)} className="p-1 text-[#1a5799] dark:text-[#3ea6ff]">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{admin.rewardRules.length} total</div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={saveEdit} className="lxp-card w-full max-w-sm p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Edit {editing.functionName}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="w-4 h-4" /></button>
            </div>
            <div>
              <label className="block font-semibold mb-1">Points</label>
              <input type="number" value={editing.points} onChange={(e) => setEditing({ ...editing, points: Number(e.target.value) })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            </div>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={editing.status === 'Active'} onChange={(e) => setEditing({ ...editing, status: e.target.checked ? 'Active' : 'Inactive' })} />
              Active
            </label>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="px-3 py-1.5 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 15. Gamification Level (/system-configuration/gamification-level) */
export const GamificationLevelAdminPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [editing, setEditing] = useState<GamificationLevelRow | null>(null);

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setAdmin((prev) => ({
      ...prev,
      gamificationLevels: prev.gamificationLevels.map((l) => (l.id === editing.id ? editing : l)),
    }));
    setEditing(null);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Gamification Level"
        subtitle="Manage club tiers and point ranges"
        tabId="gamification"
        tabLabel="Gamification"
      />
      <div className="lxp-card p-4 space-y-3">
        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">Description</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">Minimum Points</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">Maximum Points</th>
                <th className="py-2.5 px-4 text-center lxp-table-header w-24">Action</th>
              </tr>
            </thead>
            <tbody>
              {admin.gamificationLevels.map((lvl) => (
                <tr key={lvl.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-4 font-bold">{lvl.description}</td>
                  <td className="py-2.5 px-4 text-center">{lvl.minPoints}</td>
                  <td className="py-2.5 px-4 text-center">{lvl.maxPoints}</td>
                  <td className="py-2.5 px-4 text-center">
                    <button type="button" onClick={() => setEditing(lvl)} className="p-1 text-[#1a5799] dark:text-[#3ea6ff]">
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{admin.gamificationLevels.length} total</div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={saveEdit} className="lxp-card w-full max-w-sm p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Edit {editing.description}</h3>
              <button type="button" onClick={() => setEditing(null)}><X className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Minimum Points</label>
                <input type="number" value={editing.minPoints} onChange={(e) => setEditing({ ...editing, minPoints: Number(e.target.value) })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
              </div>
              <div>
                <label className="block font-semibold mb-1">Maximum Points</label>
                <input type="number" value={editing.maxPoints} onChange={(e) => setEditing({ ...editing, maxPoints: Number(e.target.value) })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="px-3 py-1.5 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 16. Competencies Master (/competency-management/competencies-master) */
export const CompetenciesMasterPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ category: '', subcategory: '', subset: '', name: '', description: '' });

  const filtered = admin.competenciesMaster.filter((c) =>
    query.trim() ? JSON.stringify(c).toLowerCase().includes(query.toLowerCase()) : true
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({
      ...prev,
      competenciesMaster: [{ id: `cm-${Date.now()}`, ...form }, ...prev.competenciesMaster],
    }));
    setForm({ category: '', subcategory: '', subset: '', name: '', description: '' });
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Competencies Master"
        subtitle="Manage competency categories, definitions, and mappings"
        tabId="performance"
        tabLabel="Performance"
        actions={
          <>
            <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold">
              <Plus className="w-4 h-4" /> Add
            </button>
            <button type="button" onClick={() => downloadCsv('competencies-template.csv', ['Category', 'Subcategory', 'Subset', 'Competency Name', 'Description'], [])} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#d0d5dd] dark:border-[#444] text-xs font-semibold">
              <Upload className="w-3.5 h-3.5" /> Import
            </button>
          </>
        }
      />
      <div className="lxp-card p-4 space-y-4">
        <div className="relative max-w-xs">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" className="w-full h-9 pl-3 pr-8 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
          <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
        </div>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                {['Category', 'Subcategory', 'Subset', 'Competency Name', 'Competency Description', 'Action'].map((h) => (
                  <th key={h} className="py-2.5 px-3 text-left lxp-table-header whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="py-14 text-center text-sm text-[#6c757d]">No data to display</td></tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                    <td className="py-2.5 px-3">{c.category}</td>
                    <td className="py-2.5 px-3">{c.subcategory}</td>
                    <td className="py-2.5 px-3">{c.subset}</td>
                    <td className="py-2.5 px-3 font-semibold">{c.name}</td>
                    <td className="py-2.5 px-3">{c.description}</td>
                    <td className="py-2.5 px-3">
                      <button type="button" onClick={() => setAdmin((p) => ({ ...p, competenciesMaster: p.competenciesMaster.filter((x) => x.id !== c.id) }))} className="text-[#dc3545]">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{filtered.length} total</div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Add Competency</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input required placeholder="Subcategory" value={form.subcategory} onChange={(e) => setForm({ ...form, subcategory: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input placeholder="Subset" value={form.subset} onChange={(e) => setForm({ ...form, subset: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input required placeholder="Competency Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <textarea rows={2} placeholder="Competency Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full p-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="px-3 py-1.5 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 17. Policy Document (/hr-management/policy-document) */
export const PolicyDocumentPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [entries, setEntries] = useState(10);
  const [filterBy, setFilterBy] = useState('Select');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ policyId: '', label: '', description: '', commonToAll: true, reviewFrequency: 'Annual', ruleId: 'RULE-102' });

  const filtered = admin.policies.filter((p) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    if (filterBy === 'Policy Id') return p.policyId.toLowerCase().includes(q);
    return p.policyId.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.label.toLowerCase().includes(q);
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({ ...prev, policies: [{ id: `pol-${Date.now()}`, ...form }, ...prev.policies] }));
    setOpen(false);
    setForm({ policyId: '', label: '', description: '', commonToAll: true, reviewFrequency: 'Annual', ruleId: 'RULE-102' });
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Policy Document"
        subtitle="Manage organization policy handbooks and review frequencies"
        tabId="performance"
        tabLabel="Performance"
        actions={
          <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold">
            <Plus className="w-4 h-4" /> Add Policy
          </button>
        }
      />
      <div className="lxp-card p-4 space-y-4">
        <div className="flex flex-wrap gap-2.5 items-center">
          <select value={filterBy} onChange={(e) => setFilterBy(e.target.value)} className="h-9 px-3 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
            <option>Select</option><option>Policy Id</option><option>Policy Description</option>
          </select>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search policy..." className="h-9 px-3 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] flex-1 max-w-xs" />
          <label className="text-xs flex items-center gap-2 ml-auto">
            Show Entries
            <select value={entries} onChange={(e) => setEntries(Number(e.target.value))} className="h-8 px-2 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
              {[5, 10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
        </div>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                {['Policy ID', 'Policy Label', 'Policy Description', 'Common to all user', 'Review Frequency', 'Rule ID', 'Actions'].map((h) => (
                  <th key={h} className="py-2.5 px-3 text-left lxp-table-header whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, entries).map((p) => (
                <tr key={p.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-3 font-mono">{p.policyId}</td>
                  <td className="py-2.5 px-3 font-semibold">{p.label}</td>
                  <td className="py-2.5 px-3">{p.description}</td>
                  <td className="py-2.5 px-3">{p.commonToAll ? 'Yes' : 'No'}</td>
                  <td className="py-2.5 px-3">{p.reviewFrequency}</td>
                  <td className="py-2.5 px-3 font-mono">{p.ruleId}</td>
                  <td className="py-2.5 px-3">
                    <button type="button" onClick={() => setAdmin((prev) => ({ ...prev, policies: prev.policies.filter((x) => x.id !== p.id) }))} className="text-[#dc3545]">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{filtered.length} total</div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Add Policy Document</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Policy ID (e.g. POL-2026-02)" value={form.policyId} onChange={(e) => setForm({ ...form, policyId: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input required placeholder="Policy Label" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <textarea required rows={2} placeholder="Policy Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full p-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="px-3 py-1.5 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 18. Generic Notification (/generic-notification) */
export const GenericNotificationPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [medium, setMedium] = useState<'Push Notification' | 'Email' | 'SMS'>('Push Notification');
  const [applicability, setApplicability] = useState('All Active Learners');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({
      ...prev,
      genericNotifications: [
        { id: `gn-${Date.now()}`, title, medium, createdDate: '21-12-2026', applicability },
        ...prev.genericNotifications,
      ],
    }));
    setTitle('');
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Generic Notification"
        subtitle="Broadcast push, email, or SMS notifications to learner groups"
        tabId="performance"
        tabLabel="Performance"
        actions={
          <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold">
            <Plus className="w-4 h-4" /> New Notification
          </button>
        }
      />
      <div className="lxp-card p-4 space-y-3">
        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">Title</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Medium</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Created Date</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">View Applicability</th>
              </tr>
            </thead>
            <tbody>
              {admin.genericNotifications.map((n) => (
                <tr key={n.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-4 font-semibold">{n.title}</td>
                  <td className="py-2.5 px-4">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-[#1a5799] dark:bg-blue-950/40 dark:text-[#3ea6ff]">{n.medium}</span>
                  </td>
                  <td className="py-2.5 px-4">{n.createdDate}</td>
                  <td className="py-2.5 px-4">{n.applicability}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{admin.genericNotifications.length} total</div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">New Generic Notification</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Notification Title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <select value={medium} onChange={(e) => setMedium(e.target.value as 'Push Notification' | 'Email' | 'SMS')} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
              <option>Push Notification</option><option>Email</option><option>SMS</option>
            </select>
            <input placeholder="Applicability group" value={applicability} onChange={(e) => setApplicability(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="px-3 py-1.5 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 22. Announcements (/gadget-management/announcement) */
export const AnnouncementsAdminPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [entries, setEntries] = useState(10);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ fromDate: '21-12-2026', toDate: '31-12-2026', announcement: '' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({
      ...prev,
      announcements: [{ id: `an-${Date.now()}`, ...form }, ...prev.announcements],
    }));
    setForm({ fromDate: '21-12-2026', toDate: '31-12-2026', announcement: '' });
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Announcements"
        subtitle="Manage banner announcements across the learner portal"
        tabId="social"
        tabLabel="Social"
        actions={
          <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold">
            <Plus className="w-4 h-4" /> Add Announcement
          </button>
        }
      />
      <div className="lxp-card p-4 space-y-4">
        <label className="text-xs flex items-center gap-2">
          Show Entries
          <select value={entries} onChange={(e) => setEntries(Number(e.target.value))} className="h-8 px-2 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
            {[5, 10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">From Date</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">To Date</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Announcement</th>
                <th className="py-2.5 px-4 text-center lxp-table-header w-20">Action</th>
              </tr>
            </thead>
            <tbody>
              {admin.announcements.slice(0, entries).map((a) => (
                <tr key={a.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-4 whitespace-nowrap">{a.fromDate}</td>
                  <td className="py-2.5 px-4 whitespace-nowrap">{a.toDate}</td>
                  <td className="py-2.5 px-4">{a.announcement}</td>
                  <td className="py-2.5 px-4 text-center">
                    <button type="button" onClick={() => setAdmin((p) => ({ ...p, announcements: p.announcements.filter((x) => x.id !== a.id) }))} className="text-[#dc3545]">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Add Announcement</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input value={form.fromDate} onChange={(e) => setForm({ ...form, fromDate: e.target.value })} placeholder="From Date" className="h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
              <input value={form.toDate} onChange={(e) => setForm({ ...form, toDate: e.target.value })} placeholder="To Date" className="h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            </div>
            <textarea required rows={3} placeholder="Announcement text" value={form.announcement} onChange={(e) => setForm({ ...form, announcement: e.target.value })} className="w-full p-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="px-3 py-1.5 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 23. Survey Management (/gadget-management/survey-management) */
export const SurveyManagementPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(
    searchParams.get('tab') === 'questions'
      ? 'questions'
      : searchParams.get('tab') === 'mapping'
      ? 'mapping'
      : 'create'
  );
  const [entries, setEntries] = useState(10);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({
      ...prev,
      surveys: [
        { id: `sv-${Date.now()}`, title, startDate: '21-12-2026', validityDate: '31-01-2027', applicableToAll: true, status: 'Draft', lastModified: '21-12-2026' },
        ...prev.surveys,
      ],
    }));
    setTitle('');
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Survey Management"
        subtitle="Create surveys, maintain question repositories, and map applicability"
        tabId="social"
        tabLabel="Social"
        actions={
          <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold">
            <Plus className="w-4 h-4" /> Create Survey
          </button>
        }
      />

      <div className="lxp-card overflow-hidden">
        <div className="px-5 border-b border-[#e6e9ee] dark:border-[#3a3a3a] flex gap-6 overflow-x-auto">
          {[
            { id: 'create', label: 'Create Survey' },
            { id: 'questions', label: 'Survey Questions Repository' },
            { id: 'mapping', label: 'Mapping Questions to Survey' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`py-3 text-[13px] font-semibold whitespace-nowrap border-b-[3px] ${
                tab === t.id ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]' : 'border-transparent text-[#6c757d]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-4 space-y-4">
          {tab === 'create' ? (
            <>
              <label className="text-xs flex items-center gap-2">
                Show Entries
                <select value={entries} onChange={(e) => setEntries(Number(e.target.value))} className="h-8 px-2 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
                  {[5, 10, 25].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
              <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
                <table className="w-full text-[13px]">
                  <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
                    <tr>
                      {['Survey Title', 'Start Date', 'Validity Date', 'Applicable to All Users', 'Status', 'Last Modified', 'Action'].map((h) => (
                        <th key={h} className="py-2.5 px-3 text-left lxp-table-header whitespace-nowrap">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {admin.surveys.slice(0, entries).map((s) => (
                      <tr key={s.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                        <td className="py-2.5 px-3 font-semibold">{s.title}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">{s.startDate}</td>
                        <td className="py-2.5 px-3 whitespace-nowrap">{s.validityDate}</td>
                        <td className="py-2.5 px-3">{s.applicableToAll ? 'Yes' : 'No'}</td>
                        <td className="py-2.5 px-3">
                          <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${s.status === 'Active' ? 'bg-[#28a745] text-white' : 'bg-amber-100 text-amber-800'}`}>{s.status}</span>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">{s.lastModified}</td>
                        <td className="py-2.5 px-3">
                          <button type="button" onClick={() => setAdmin((p) => ({ ...p, surveys: p.surveys.filter((x) => x.id !== s.id) }))} className="text-[#dc3545]">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="py-12 text-center text-sm text-[#6c757d]">
              {tab === 'questions'
                ? 'Survey Questions Repository — add reusable Likert, rating, and text survey prompts.'
                : 'Map question repository items to active surveys and target user groups.'}
            </div>
          )}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Create Survey</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Survey Title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="px-3 py-1.5 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
