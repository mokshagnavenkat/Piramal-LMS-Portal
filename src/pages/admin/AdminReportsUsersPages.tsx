import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Bar } from 'react-chartjs-2';
import {
  BarChart3,
  CheckCircle2,
  Download,
  Edit2,
  Eye,
  EyeOff,
  Lock,
  Plus,
  Search,
  Table,
  Trash2,
  Unlock,
  X,
} from 'lucide-react';
import { AdminSubHeader, downloadCsv } from '../../components/admin/AdminSubHeader';
import { ROLE_BADGE_CLASS } from '../../components/admin/UserPicker';
import { AdminUserRow, useAdmin, UserColumnSetting } from '../../context/AdminContext';
import { useLMS } from '../../context/LMSContext';
import { ADMIN_TABS, AdminTabId, REPORT_CATEGORIES } from '../../data/adminData';
import {
  DEMO_DEFAULT_PASSWORD,
  USER_ROLE_OPTIONS,
  UserRole,
  hashPassword,
  pickAvatarColor,
} from '../../utils/auth';

/* 19 & 20 + All Report Sub-Pages (/report-data-analysis/:reportSlug) */
export const AdminReportPage: React.FC = () => {
  const { reportSlug } = useParams<{ reportSlug: string }>();
  const { courses, darkMode } = useLMS();
  const isAssessment = (reportSlug || '').includes('assessment');

  const reportTile = ADMIN_TABS.find((t) => t.id === 'reports')
    ?.groups.flatMap((g) => g.tiles)
    .find((t) => t.route.endsWith(`/${reportSlug}`));

  const title = reportTile?.title || 'Analytics Report';
  const [courseFilter, setCourseFilter] = useState('All Courses');
  const [statusFilter, setStatusFilter] = useState('All');
  const [userStatus, setUserStatus] = useState('All');
  const [category, setCategory] = useState('Select a Course Category');
  const [startDate, setStartDate] = useState('2026-12-01');
  const [endDate, setEndDate] = useState('2026-12-21');
  const [outputMode, setOutputMode] = useState<'none' | 'table' | 'graph'>('table');

  const rows = courses
    .filter((c) => (courseFilter === 'All Courses' ? true : c.title === courseFilter))
    .filter((c) => (category === 'Select a Course Category' ? true : c.category === category))
    .filter((c) => {
      if (statusFilter === 'All') return true;
      if (statusFilter === 'Passed') return c.result === 'Pass';
      if (statusFilter === 'Failed') return c.result === '-';
      return c.status === statusFilter;
    });

  const exportCsv = () => {
    downloadCsv(
      `${reportSlug || 'report'}.csv`,
      isAssessment
        ? ['Code', 'Course', 'Category', 'Status', 'Score %', 'Result']
        : ['Code', 'Course', 'Category', 'Status', 'Progress %', 'User Status'],
      rows.map((r) => [
        r.code,
        r.title,
        r.category,
        r.status,
        r.progress,
        isAssessment ? r.result || '-' : userStatus === 'All' ? 'Active' : userStatus,
      ])
    );
  };

  const chartData = {
    labels: rows.map((r) => `Code ${r.code}`),
    datasets: [
      {
        label: isAssessment ? 'Pass Score %' : 'Completion %',
        data: rows.map((r) => r.progress),
        backgroundColor: isAssessment ? '#e85c0f' : '#1a5799',
        borderRadius: 6,
      },
    ],
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title={title}
        subtitle={reportTile?.description || 'Filter, visualize, and export organization reports'}
        tabId="reports"
        tabLabel="Reports"
      />

      <div className="lxp-card p-5 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block font-semibold mb-1">{isAssessment ? 'Search Course' : 'Course'}</label>
            <select value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
              <option>All Courses</option>
              {courses.map((c) => <option key={c.id}>{c.title}</option>)}
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Select Filter</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
              {isAssessment ? (
                <>
                  <option>All</option>
                  <option>Passed</option>
                  <option>Failed</option>
                </>
              ) : (
                <>
                  <option>All</option>
                  <option>In Progress</option>
                  <option>Not Started</option>
                  <option>Completed</option>
                </>
              )}
            </select>
          </div>

          {isAssessment ? (
            <>
              <div>
                <label className="block font-semibold mb-1">Start Date</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
              </div>
              <div>
                <label className="block font-semibold mb-1">End Date</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold mb-1">Course Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
                  {REPORT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </>
          ) : (
            <div>
              <label className="block font-semibold mb-1">User Status</label>
              <select value={userStatus} onChange={(e) => setUserStatus(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
                <option>All</option><option>Active</option><option>Inactive</option>
              </select>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5 pt-2 border-t border-gray-100 dark:border-neutral-700">
          <button type="button" onClick={exportCsv} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#28a745] hover:bg-[#218838] text-white text-xs font-semibold">
            <Download className="w-3.5 h-3.5" /> Export Report
          </button>
          <button type="button" onClick={() => setOutputMode('table')} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1a5799] hover:bg-[#134276] text-white text-xs font-semibold">
            <Table className="w-3.5 h-3.5" /> Show Report
          </button>
          <button type="button" onClick={() => setOutputMode('graph')} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#e85c0f] hover:bg-[#d1510b] text-white text-xs font-semibold">
            <BarChart3 className="w-3.5 h-3.5" /> Show Graph
          </button>
        </div>

        {outputMode === 'table' && (
          <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
            <table className="w-full text-[13px]">
              <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
                <tr>
                  <th className="py-2.5 px-4 text-left lxp-table-header">Code</th>
                  <th className="py-2.5 px-4 text-left lxp-table-header">Course</th>
                  <th className="py-2.5 px-4 text-left lxp-table-header">Category</th>
                  <th className="py-2.5 px-4 text-left lxp-table-header">Status</th>
                  <th className="py-2.5 px-4 text-right lxp-table-header">Percentage</th>
                  <th className="py-2.5 px-4 text-center lxp-table-header">Result</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                    <td className="py-2.5 px-4 font-mono">{r.code}</td>
                    <td className="py-2.5 px-4 font-semibold">{r.title}</td>
                    <td className="py-2.5 px-4">{r.category}</td>
                    <td className="py-2.5 px-4">{r.status}</td>
                    <td className="py-2.5 px-4 text-right font-bold">{r.progress}%</td>
                    <td className="py-2.5 px-4 text-center">{r.result || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {outputMode === 'graph' && (
          <div className="h-[320px] w-full">
            <Bar
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: { beginAtZero: true, max: 100, ticks: { color: darkMode ? '#cbd5e1' : '#555' } },
                  x: { ticks: { color: darkMode ? '#cbd5e1' : '#555' } },
                },
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

/* 24. User Master (/user-management/user) */
export const UserMasterPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showPwd, setShowPwd] = useState(false);
  const [formError, setFormError] = useState('');
  const [toast, setToast] = useState('');
  const [form, setForm] = useState<{
    userId: string;
    userName: string;
    email: string;
    mobile: string;
    department: string;
    role: UserRole;
    password: string;
    confirmPassword: string;
    status: 'Active' | 'Inactive';
  }>({
    userId: '',
    userName: '',
    email: '',
    mobile: '',
    department: 'Field Sales Excellence',
    role: 'Learner',
    password: '',
    confirmPassword: '',
    status: 'Active',
  });

  const filtered = admin.adminUsers.filter((u) =>
    query.trim() ? JSON.stringify(u).toLowerCase().includes(query.toLowerCase()) : true
  );

  const openCreate = () => {
    setEditingId(null);
    setFormError('');
    setShowPwd(false);
    setForm({
      userId: '',
      userName: '',
      email: '',
      mobile: '',
      department: 'Field Sales Excellence',
      role: 'Learner',
      password: '',
      confirmPassword: '',
      status: 'Active',
    });
    setOpen(true);
  };

  const openEdit = (u: AdminUserRow) => {
    setEditingId(u.id);
    setFormError('');
    setShowPwd(false);
    setForm({
      userId: u.userId,
      userName: u.userName,
      email: u.email,
      mobile: u.mobile,
      department: u.department,
      role: u.role,
      password: '',
      confirmPassword: '',
      status: u.status,
    });
    setOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedId = form.userId.trim();
    if (!trimmedId || !form.userName.trim()) {
      setFormError('User ID and User Name are required.');
      return;
    }

    if (!editingId) {
      if (
        admin.adminUsers.some(
          (u) => u.userId.toLowerCase() === trimmedId.toLowerCase()
        )
      ) {
        setFormError(`User ID "${trimmedId}" already exists.`);
        return;
      }
      if (!form.password || form.password.length < 4) {
        setFormError('Password must be at least 4 characters.');
        return;
      }
      if (form.password !== form.confirmPassword) {
        setFormError('Password and Confirm Password do not match.');
        return;
      }
      setAdmin((prev) => ({
        ...prev,
        adminUsers: [
          {
            id: `u-${Date.now()}`,
            userId: trimmedId,
            userName: form.userName.trim(),
            email: form.email.trim(),
            mobile: form.mobile.trim(),
            department: form.department.trim() || 'General',
            role: form.role,
            status: form.status,
            locked: false,
            passwordHash: hashPassword(trimmedId, form.password),
            avatarColor: pickAvatarColor(trimmedId),
          },
          ...prev.adminUsers,
        ],
      }));
      setToast(`Created user "${form.userName.trim()}" (${trimmedId}) as ${form.role}. They can now sign in with their credentials.`);
    } else {
      if (form.password && form.password !== form.confirmPassword) {
        setFormError('Password and Confirm Password do not match.');
        return;
      }
      setAdmin((prev) => ({
        ...prev,
        adminUsers: prev.adminUsers.map((u) =>
          u.id === editingId
            ? {
                ...u,
                userName: form.userName.trim(),
                email: form.email.trim(),
                mobile: form.mobile.trim(),
                department: form.department.trim() || 'General',
                role: form.role,
                status: form.status,
                passwordHash: form.password
                  ? hashPassword(u.userId, form.password)
                  : u.passwordHash,
              }
            : u
        ),
      }));
      setToast(`Updated user "${form.userName.trim()}" (${form.role}).`);
    }

    setTimeout(() => setToast(''), 4000);
    setOpen(false);
  };

  const toggleLock = (id: string) => {
    setAdmin((prev) => ({
      ...prev,
      adminUsers: prev.adminUsers.map((u) => (u.id === id ? { ...u, locked: !u.locked } : u)),
    }));
  };

  const toggleStatus = (id: string) => {
    setAdmin((prev) => ({
      ...prev,
      adminUsers: prev.adminUsers.map((u) =>
        u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u
      ),
    }));
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="User Master"
        subtitle="Create users with login credentials & assigned role (Learner, Manager, or Administrator)"
        tabId="user-management"
        tabLabel="User Management"
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] hover:bg-[#134276] text-white text-xs font-semibold"
          >
            <Plus className="w-4 h-4" /> Add User
          </button>
        }
      />

      {toast && (
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {toast}
        </div>
      )}

      <div className="lxp-card p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative max-w-xs flex-1">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search user ID, name, role..."
              className="w-full h-9 pl-3 pr-8 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
          </div>
          <span className="text-[11px] text-[#6c757d] dark:text-gray-400">
            Default password for pre-seeded demo users: <code className="font-mono font-semibold">{DEMO_DEFAULT_PASSWORD}</code>
          </span>
        </div>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                {['User Id', 'User Name', 'Role', 'Email Id', 'Department', 'Status', 'Account Locked', 'Action'].map((h) => (
                  <th key={h} className="py-2.5 px-3 text-left lxp-table-header whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-3 font-mono font-medium">{u.userId}</td>
                  <td className="py-2.5 px-3 font-semibold">{u.userName}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${ROLE_BADGE_CLASS[u.role] || ROLE_BADGE_CLASS.Learner}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">{u.email}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap text-xs">{u.department}</td>
                  <td className="py-2.5 px-3">
                    <button
                      type="button"
                      onClick={() => toggleStatus(u.id)}
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        u.status === 'Active' ? 'bg-[#28a745] text-white' : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {u.status}
                    </button>
                  </td>
                  <td className="py-2.5 px-3">{u.locked ? 'Yes' : 'No'}</td>
                  <td className="py-2.5 px-3">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(u)}
                        className="p-1 text-[#1a5799] dark:text-[#3ea6ff] hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded"
                        title="Edit user & role"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleLock(u.id)}
                        className="p-1 text-[#1a5799] dark:text-[#3ea6ff] hover:bg-blue-50 dark:hover:bg-blue-950/30 rounded"
                        title={u.locked ? 'Unlock account' : 'Lock account'}
                      >
                        {u.locked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setAdmin((p) => ({
                            ...p,
                            adminUsers: p.adminUsers.filter((x) => x.id !== u.id),
                          }))
                        }
                        className="p-1 text-[#dc3545] hover:bg-red-50 dark:hover:bg-red-950/30 rounded"
                        title="Delete user"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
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
          <form onSubmit={handleSubmit} className="lxp-card w-full max-w-lg p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">{editingId ? 'Edit User' : 'Create New User'}</h3>
              <button type="button" onClick={() => setOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="p-2 rounded bg-red-50 dark:bg-red-950/40 text-[#ca2f22] font-semibold">
                {formError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">User ID *</label>
                <input
                  required
                  disabled={Boolean(editingId)}
                  placeholder="e.g. EMP10250"
                  value={form.userId}
                  onChange={(e) => setForm({ ...form, userId: e.target.value })}
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] disabled:bg-gray-100 dark:disabled:bg-neutral-800"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Assigned Role *</label>
                <select
                  required
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value as UserRole })}
                  className="w-full h-9 px-2.5 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                >
                  {USER_ROLE_OPTIONS.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">User Name *</label>
                <input
                  required
                  placeholder="Full name"
                  value={form.userName}
                  onChange={(e) => setForm({ ...form, userName: e.target.value })}
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Department</label>
                <input
                  placeholder="e.g. Field Sales Excellence"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Email ID *</label>
                <input
                  required
                  type="email"
                  placeholder="user@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Mobile Number</label>
                <input
                  placeholder="+91 98000 00000"
                  value={form.mobile}
                  onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">
                  {editingId ? 'New Password (optional)' : 'Password *'}
                </label>
                <div className="relative">
                  <input
                    required={!editingId}
                    type={showPwd ? 'text' : 'password'}
                    placeholder={editingId ? 'Leave blank to keep current' : 'Min 4 characters'}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full h-9 px-3 pr-8 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd((v) => !v)}
                    className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600"
                    aria-label="Toggle password visibility"
                  >
                    {showPwd ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <label className="block font-semibold mb-1">
                  {editingId ? 'Confirm New Password' : 'Confirm Password *'}
                </label>
                <input
                  required={!editingId || Boolean(form.password)}
                  type={showPwd ? 'text' : 'password'}
                  placeholder="Re-enter password"
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-neutral-700">
              <button type="button" onClick={() => setOpen(false)} className="px-4 py-1.5 border rounded">
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-1.5 rounded bg-[#1a5799] hover:bg-[#134276] text-white font-semibold"
              >
                {editingId ? 'Save Changes' : 'Create User'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 25. User Master Settings (/user-management/user-setting) */
export const UserSettingsPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();

  const toggleFlag = (id: string, key: keyof Omit<UserColumnSetting, 'id' | 'systemColumn' | 'changedColumn'>) => {
    setAdmin((prev) => ({
      ...prev,
      userColumnSettings: prev.userColumnSettings.map((c) =>
        c.id === id ? { ...c, [key]: !c[key] } : c
      ),
    }));
  };

  const cols: Array<{ key: keyof Omit<UserColumnSetting, 'id' | 'systemColumn' | 'changedColumn'>; label: string }> = [
    { key: 'useBlock', label: 'Use/Block' },
    { key: 'mandatory', label: 'Mandatory' },
    { key: 'showInReport', label: 'Show In Report' },
    { key: 'showInReportFilter', label: 'Show In Report Filter' },
    { key: 'showInAnalytics', label: 'Show In Analytical Dashboard' },
    { key: 'uniqueValue', label: 'Unique Value' },
    { key: 'confidential', label: 'Hidden / Confidential' },
  ];

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="User Master Settings"
        subtitle="Configure user organization columns, labels, reporting flags, and confidentiality"
        tabId="user-management"
        tabLabel="User Management"
      />
      <div className="lxp-card p-4 overflow-x-auto">
        <table className="w-full text-[12px]">
          <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
            <tr>
              <th className="py-2.5 px-3 text-left lxp-table-header">System Column Name</th>
              <th className="py-2.5 px-3 text-left lxp-table-header">Changed Column Name</th>
              {cols.map((c) => (
                <th key={c.key} className="py-2.5 px-2 text-center lxp-table-header">{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {admin.userColumnSettings.map((row) => (
              <tr key={row.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                <td className="py-2.5 px-3 font-mono">{row.systemColumn}</td>
                <td className="py-2.5 px-3 font-semibold">{row.changedColumn}</td>
                {cols.map((c) => (
                  <td key={c.key} className="py-2.5 px-2 text-center">
                    <input
                      type="checkbox"
                      checked={row[c.key]}
                      onChange={() => toggleFlag(row.id, c.key)}
                      className="w-4 h-4 accent-[#1a5799] cursor-pointer"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* 26. Users Role Management (/role-permissions) */
export const RolesManagementPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', roleCode: '', description: '' });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({ ...prev, roles: [...prev.roles, { id: `r-${Date.now()}`, ...form }] }));
    setForm({ name: '', roleCode: '', description: '' });
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Users Role Management"
        subtitle="Manage platform roles and assign access scopes"
        tabId="user-management"
        tabLabel="User Management"
        actions={
          <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold">
            <Plus className="w-4 h-4" /> Add Role
          </button>
        }
      />
      <div className="lxp-card p-4 overflow-x-auto">
        <table className="w-full text-[13px]">
          <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
            <tr>
              <th className="py-2.5 px-4 text-left lxp-table-header">Name</th>
              <th className="py-2.5 px-4 text-left lxp-table-header">Role Code</th>
              <th className="py-2.5 px-4 text-left lxp-table-header">Description</th>
              <th className="py-2.5 px-4 text-center lxp-table-header w-20">Action</th>
            </tr>
          </thead>
          <tbody>
            {admin.roles.map((r) => (
              <tr key={r.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                <td className="py-2.5 px-4 font-bold">{r.name}</td>
                <td className="py-2.5 px-4 font-mono">{r.roleCode}</td>
                <td className="py-2.5 px-4">{r.description}</td>
                <td className="py-2.5 px-4 text-center">
                  <button type="button" onClick={() => setAdmin((p) => ({ ...p, roles: p.roles.filter((x) => x.id !== r.id) }))} className="text-[#dc3545]">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Add Role</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Role Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input required placeholder="Role Code" value={form.roleCode} onChange={(e) => setForm({ ...form, roleCode: e.target.value })} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <textarea required rows={2} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full p-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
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

/* 27. User Permission (/role-permissions/user-permission) */
export const UserPermissionsPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [query, setQuery] = useState('');

  const filtered = admin.permissions.filter((p) =>
    query.trim() ? JSON.stringify(p).toLowerCase().includes(query.toLowerCase()) : true
  );

  const toggle = (id: string) => {
    setAdmin((prev) => ({
      ...prev,
      permissions: prev.permissions.map((p) => (p.id === id ? { ...p, enabled: !p.enabled } : p)),
    }));
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="User Permission"
        subtitle="Toggle granular module permissions across Settings, Courses, Performance, Social, and Reports"
        tabId="user-management"
        tabLabel="User Management"
      />
      <div className="lxp-card p-4 space-y-4">
        <div className="relative max-w-xs">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search permission..." className="w-full h-9 pl-3 pr-8 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
          <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
        </div>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">Name</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Group</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Module</th>
                <th className="py-2.5 px-4 text-center lxp-table-header w-28">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-4 font-semibold">{p.name}</td>
                  <td className="py-2.5 px-4">{p.group}</td>
                  <td className="py-2.5 px-4">{p.module}</td>
                  <td className="py-2.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => toggle(p.id)}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                        p.enabled ? 'bg-[#28a745] text-white' : 'bg-gray-200 dark:bg-neutral-700 text-[#555] dark:text-gray-300'
                      }`}
                    >
                      {p.enabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* Generic Module View for every remaining /admin tile (Zero dead links!) */
export const GenericAdminModulePage: React.FC = () => {
  const { tab, slug } = useParams<{ tab: string; slug: string }>();
  const { admin, setAdmin } = useAdmin();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [details, setDetails] = useState('');

  const tabDef = ADMIN_TABS.find((t) => t.id === tab) || ADMIN_TABS[0];
  const matchedTile = tabDef.groups
    .flatMap((g) => g.tiles)
    .find((t) => t.route.endsWith(`/${slug}`));

  const title =
    matchedTile?.title ||
    (slug || 'Module').replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase());
  const key = `${tab}/${slug}`;
  const records = (admin.genericRecords[key] || []).filter((r) =>
    query.trim() ? JSON.stringify(r).toLowerCase().includes(query.toLowerCase()) : true
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setAdmin((prev) => ({
      ...prev,
      genericRecords: {
        ...prev.genericRecords,
        [key]: [
          {
            id: `g-${Date.now()}`,
            name: name.trim(),
            details: details.trim() || 'Configured in local replica',
            status: 'Active',
            updatedAt: '21-12-2026',
          },
          ...(prev.genericRecords[key] || []),
        ],
      },
    }));
    setName('');
    setDetails('');
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title={title}
        subtitle={matchedTile?.description || 'Manage records and configuration'}
        tabId={(tabDef.id as AdminTabId) || 'configuration'}
        tabLabel={tabDef.label}
        actions={
          <>
            <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold">
              <Plus className="w-4 h-4" /> Add New
            </button>
            <button
              type="button"
              onClick={() =>
                downloadCsv(
                  `${slug || 'module'}.csv`,
                  ['Name', 'Details', 'Status', 'Updated'],
                  records.map((r) => [r.name, r.details, r.status, r.updatedAt])
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#d0d5dd] dark:border-[#444] text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" /> Export
            </button>
          </>
        }
      />

      <div className="lxp-card p-4 space-y-4">
        <div className="relative max-w-xs">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." className="w-full h-9 pl-3 pr-8 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
          <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
        </div>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">Name</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Details</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">Status</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Last Updated</th>
                <th className="py-2.5 px-4 text-center lxp-table-header w-20">Action</th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-14 text-center text-sm text-[#6c757d]">
                    No data to display. Click &ldquo;Add New&rdquo; to create a record locally.
                  </td>
                </tr>
              ) : (
                records.map((r) => (
                  <tr key={r.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                    <td className="py-2.5 px-4 font-semibold">{r.name}</td>
                    <td className="py-2.5 px-4">{r.details}</td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full bg-[#28a745] text-white text-[11px] font-semibold">{r.status}</span>
                    </td>
                    <td className="py-2.5 px-4">{r.updatedAt}</td>
                    <td className="py-2.5 px-4 text-center">
                      <button
                        type="button"
                        onClick={() =>
                          setAdmin((prev) => ({
                            ...prev,
                            genericRecords: {
                              ...prev.genericRecords,
                              [key]: (prev.genericRecords[key] || []).filter((x) => x.id !== r.id),
                            },
                          }))
                        }
                        className="text-[#dc3545]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{records.length} total</div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Add {title} Record</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Name / Title" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <textarea rows={3} placeholder="Details / Configuration notes" value={details} onChange={(e) => setDetails(e.target.value)} className="w-full p-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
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
