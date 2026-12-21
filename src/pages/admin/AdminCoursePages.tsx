import React, { useMemo, useState } from 'react';
import { Edit2, Eye, Plus, Search, Trash2, X } from 'lucide-react';
import { AdminSubHeader } from '../../components/admin/AdminSubHeader';
import { useLMS } from '../../context/LMSContext';
import { useAdmin } from '../../context/AdminContext';
import { LCMS_CONTENT_COUNTS } from '../../data/adminData';
import { CourseType } from '../../types';

/* 8. Course Catalogue Admin (/course-management/course) */
export const AdminCourseCataloguePage: React.FC = () => {
  const { courses } = useLMS();
  const [filterBy, setFilterBy] = useState('Select');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return courses;
    const q = query.toLowerCase();
    return courses.filter((c) => {
      if (filterBy === 'Code') return c.code.toLowerCase().includes(q);
      if (filterBy === 'Title') return c.title.toLowerCase().includes(q);
      if (filterBy === 'Course Type') return c.type.toLowerCase().includes(q);
      return (
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.type.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [courses, filterBy, query]);

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Course Catalogue"
        subtitle="Create and manage courses across the organization"
        tabId="course-management"
        tabLabel="Course Management"
      />
      <div className="lxp-card p-4 space-y-4">
        <div className="flex flex-wrap gap-2.5 items-center">
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
          >
            {['Select', 'Code', 'Title', 'Course Type', 'Tag'].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses..."
              className="w-full h-9 pl-3 pr-8 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-2.5 top-2.5" />
          </div>
        </div>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[12.5px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                {['Code', 'Title', 'Course Type', 'Assessment', 'Feedback', 'Active', 'Last Modified', 'Sequence', 'Actions'].map((h) => (
                  <th key={h} className="py-2.5 px-3 text-left lxp-table-header whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, idx) => (
                <tr key={c.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-3 font-mono">{c.code}</td>
                  <td className="py-2.5 px-3 font-semibold max-w-xs truncate">{c.title}</td>
                  <td className="py-2.5 px-3">{c.type}</td>
                  <td className="py-2.5 px-3">{c.type === 'Assessment' ? 'Yes' : 'No'}</td>
                  <td className="py-2.5 px-3">Yes</td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#28a745] text-white">Active</span>
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">21-12-2026</td>
                  <td className="py-2.5 px-3">{idx + 1}</td>
                  <td className="py-2.5 px-3">
                    <span className="inline-flex gap-2 text-[#1a5799] dark:text-[#3ea6ff]">
                      <Edit2 className="w-3.5 h-3.5" />
                      <Eye className="w-3.5 h-3.5" />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{filtered.length} total</div>
      </div>
    </div>
  );
};

/* 9. Knowledge Base LCMS (/lcms) */
export const LcmsPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [selectedType, setSelectedType] = useState<string>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [contentType, setContentType] = useState('Document');

  const filtered =
    selectedType === 'All'
      ? admin.lcmsItems
      : admin.lcmsItems.filter((i) => i.contentType === selectedType);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setAdmin((prev) => ({
      ...prev,
      lcmsItems: [
        { id: `lc-${Date.now()}`, title: title.trim(), contentType, version: 'v1.0', duration: '15 min', status: 'Draft' },
        ...prev.lcmsItems,
      ],
    }));
    setTitle('');
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Knowledge Base (LCMS)"
        subtitle="Create and manage learning content assets across 18 content formats"
        tabId="course-management"
        tabLabel="Course Management"
        actions={
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold"
          >
            <Plus className="w-4 h-4" /> Add Content
          </button>
        }
      />

      {/* 18 Content-Type Count Tiles matching live LCMS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {LCMS_CONTENT_COUNTS.map((tile) => {
          const active = selectedType === tile.label;
          return (
            <button
              key={tile.label}
              type="button"
              onClick={() => setSelectedType(active ? 'All' : tile.label)}
              className={`lxp-card p-3 text-left transition-all ${
                active ? 'ring-2 ring-[#1a5799] dark:ring-[#31A6FF]' : 'hover:shadow-md'
              }`}
            >
              <div className="text-xl font-bold" style={{ color: tile.color }}>
                {tile.count}
              </div>
              <div className="text-[11.5px] font-semibold text-[#495057] dark:text-gray-200 truncate mt-0.5">
                {tile.label}
              </div>
            </button>
          );
        })}
      </div>

      <div className="lxp-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-sm font-bold">
            Content Repository {selectedType !== 'All' ? `— ${selectedType}` : ''}
          </div>
          {selectedType !== 'All' && (
            <button
              type="button"
              onClick={() => setSelectedType('All')}
              className="text-xs text-[#1a5799] font-semibold hover:underline"
            >
              Clear filter
            </button>
          )}
        </div>
        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">Title</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Type</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Version</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Duration</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-gray-500">No items for selected filter.</td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                    <td className="py-2.5 px-4 font-semibold">{item.title}</td>
                    <td className="py-2.5 px-4">{item.contentType}</td>
                    <td className="py-2.5 px-4 font-mono text-xs">{item.version}</td>
                    <td className="py-2.5 px-4">{item.duration}</td>
                    <td className="py-2.5 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        item.status === 'Published' ? 'bg-[#28a745] text-white' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleAdd} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Add Content Item</h3>
              <button type="button" onClick={() => setModalOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Content Title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <select value={contentType} onChange={(e) => setContentType(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
              {LCMS_CONTENT_COUNTS.map((t) => <option key={t.label}>{t.label}</option>)}
            </select>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-3 py-1.5 border rounded">Cancel</button>
              <button type="submit" className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* 10. Course Category (/course-management) */
export const CourseCategoryAdminPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [open, setOpen] = useState(false);

  const addCat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setAdmin((prev) => ({
      ...prev,
      categories: [
        ...prev.categories,
        { id: `cat-${Date.now()}`, code: code.trim() || `CAT0${prev.categories.length + 1}`, name: name.trim(), sequence: prev.categories.length + 1 },
      ],
    }));
    setName('');
    setCode('');
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Course Category"
        subtitle="Create and manage categories"
        tabId="course-management"
        tabLabel="Course Management"
        actions={
          <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold">
            <Plus className="w-4 h-4" /> Add Category
          </button>
        }
      />
      <div className="lxp-card p-4 space-y-3">
        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">Code</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Name</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">Sequence Number</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {admin.categories.map((cat) => (
                <tr key={cat.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-4 font-mono">{cat.code}</td>
                  <td className="py-2.5 px-4 font-semibold">{cat.name}</td>
                  <td className="py-2.5 px-4 text-center">{cat.sequence}</td>
                  <td className="py-2.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => setAdmin((prev) => ({ ...prev, categories: prev.categories.filter((c) => c.id !== cat.id) }))}
                      className="p-1 text-[#dc3545] hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{admin.categories.length} total</div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={addCat} className="lxp-card w-full max-w-sm p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Add Category</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input placeholder="Category Code (e.g. CAT09)" value={code} onChange={(e) => setCode(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input required placeholder="Category Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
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

/* 11. Applicability Rules / Enroll Users (/accessibility-rule) */
export const ApplicabilityRulesPage: React.FC = () => {
  const { courses } = useLMS();
  const [query, setQuery] = useState('');
  const [activeCourse, setActiveCourse] = useState<string | null>(null);

  const filtered = courses.filter(
    (c) => c.title.toLowerCase().includes(query.toLowerCase()) || c.code.includes(query)
  );

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Applicability Rules"
        subtitle="Enroll courses to users and review course applicability rules"
        tabId="course-management"
        tabLabel="Course Management"
      />
      <div className="lxp-card p-4 space-y-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search course code or name..."
          className="h-9 px-3 w-full max-w-xs text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
        />
        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[13px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-4 text-left lxp-table-header">Course Code</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Course Name</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">Course Status</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">View Applicability</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-4 font-mono">{c.code}</td>
                  <td className="py-2.5 px-4 font-semibold">{c.title}</td>
                  <td className="py-2.5 px-4 text-center">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#28a745] text-white">Active</span>
                  </td>
                  <td className="py-2.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => setActiveCourse(c.title)}
                      className="text-xs font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline"
                    >
                      View Applicability
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{filtered.length} total</div>
      </div>

      {activeCourse && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Applicability — {activeCourse}</h3>
              <button type="button" onClick={() => setActiveCourse(null)}><X className="w-4 h-4" /></button>
            </div>
            <p className="text-[#495057] dark:text-gray-300">
              Currently assigned to: <strong>Field Sales Excellence, All Active Learners</strong>.
            </p>
            <button type="button" onClick={() => setActiveCourse(null)} className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

/* 12. ILT Schedule (/course-management/ilt-schedule-management) */
export const IltScheduleAdminPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [filterBy, setFilterBy] = useState('Select');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [course, setCourse] = useState('');
  const [module, setModule] = useState('');
  const [trainer, setTrainer] = useState('');
  const [scheduleType, setScheduleType] = useState<'Classroom' | 'VILT' | 'Blended'>('VILT');

  const filtered = admin.iltSchedules.filter((s) =>
    query.trim() ? JSON.stringify(s).toLowerCase().includes(query.toLowerCase()) : true
  );

  const addSched = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({
      ...prev,
      iltSchedules: [
        {
          id: `il-${Date.now()}`,
          course,
          module,
          code: `SCH-2026-${Math.floor(200 + Math.random() * 700)}`,
          academy: 'Learning Academy',
          startDate: '05-01-2027',
          endDate: '05-01-2027',
          regEndDate: '03-01-2027',
          scheduleType,
          trainer,
          lastModified: '21-12-2026',
        },
        ...prev.iltSchedules,
      ],
    }));
    setOpen(false);
    setCourse('');
    setModule('');
    setTrainer('');
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="ILT Schedule"
        subtitle="Create and manage classroom & virtual instructor-led training schedules"
        tabId="course-management"
        tabLabel="Course Management"
        actions={
          <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold">
            <Plus className="w-4 h-4" /> New Schedule
          </button>
        }
      />
      <div className="lxp-card p-4 space-y-4">
        <div className="flex flex-wrap gap-2.5">
          <select value={filterBy} onChange={(e) => setFilterBy(e.target.value)} className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
            {['Select', 'Module Name', 'Schedule Code', 'Course Name', 'Academy Name', 'Schedule Type', 'Created By', 'Trainer Name'].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search schedules..." className="h-9 px-3 text-xs rounded-md border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] flex-1 max-w-sm" />
        </div>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[12px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                {['Course', 'Module', 'Code', 'Academy', 'Start Date', 'End Date', 'Registration End Date', 'ScheduleType', 'Last Modified', 'Action'].map((h) => (
                  <th key={h} className="py-2.5 px-2.5 text-left lxp-table-header whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-2.5 font-semibold">{s.course}</td>
                  <td className="py-2.5 px-2.5">{s.module}</td>
                  <td className="py-2.5 px-2.5 font-mono">{s.code}</td>
                  <td className="py-2.5 px-2.5">{s.academy}</td>
                  <td className="py-2.5 px-2.5 whitespace-nowrap">{s.startDate}</td>
                  <td className="py-2.5 px-2.5 whitespace-nowrap">{s.endDate}</td>
                  <td className="py-2.5 px-2.5 whitespace-nowrap">{s.regEndDate}</td>
                  <td className="py-2.5 px-2.5">{s.scheduleType}</td>
                  <td className="py-2.5 px-2.5 whitespace-nowrap">{s.lastModified}</td>
                  <td className="py-2.5 px-2.5">
                    <button type="button" onClick={() => setAdmin((p) => ({ ...p, iltSchedules: p.iltSchedules.filter((x) => x.id !== s.id) }))} className="text-[#dc3545]">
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
          <form onSubmit={addSched} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">New ILT Schedule</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <input required placeholder="Course Name" value={course} onChange={(e) => setCourse(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input required placeholder="Module Name" value={module} onChange={(e) => setModule(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input required placeholder="Trainer Name" value={trainer} onChange={(e) => setTrainer(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <select value={scheduleType} onChange={(e) => setScheduleType(e.target.value as CourseType as 'Classroom' | 'VILT' | 'Blended')} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
              <option>VILT</option><option>Classroom</option><option>Blended</option>
            </select>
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

/* 13. Assessment Question (/assessment) */
export const AssessmentQuestionsPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [entries, setEntries] = useState(10);
  const [filterBy, setFilterBy] = useState('Select');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [metadata, setMetadata] = useState('General');
  const [marks, setMarks] = useState(2);

  const filtered = admin.questions.filter((q) => {
    if (!query.trim()) return true;
    const s = query.toLowerCase();
    if (filterBy === 'Metadata') return q.metadata.toLowerCase().includes(s);
    return q.question.toLowerCase().includes(s) || q.metadata.toLowerCase().includes(s);
  });

  const addQ = (e: React.FormEvent) => {
    e.preventDefault();
    setAdmin((prev) => ({
      ...prev,
      questions: [
        { id: `q-${Date.now()}`, question, type: 'Single Choice', metadata, options: ['Option A', 'Option B', 'Option C', 'Option D'], marks, status: 'Active', lastModified: '21-12-2026' },
        ...prev.questions,
      ],
    }));
    setOpen(false);
    setQuestion('');
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Assessment Question"
        subtitle="Add and manage question bank items for assessments"
        tabId="course-management"
        tabLabel="Course Management"
        actions={
          <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] text-white text-xs font-semibold">
            <Plus className="w-4 h-4" /> Add Question
          </button>
        }
      />
      <div className="lxp-card p-4 space-y-4">
        <div className="flex flex-wrap gap-2.5 items-center">
          <label className="text-xs flex items-center gap-2">
            Show Entries
            <select value={entries} onChange={(e) => setEntries(Number(e.target.value))} className="h-8 px-2 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
              {[5, 10, 25, 50, 100].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <select value={filterBy} onChange={(e) => setFilterBy(e.target.value)} className="h-9 px-3 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
            {['Select', 'Question', 'Metadata', 'Course Name'].map((o) => <option key={o}>{o}</option>)}
          </select>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." className="h-9 px-3 text-xs rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e] flex-1 max-w-xs" />
        </div>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[12.5px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                {['Question', 'Type', 'Metadata', 'Options', 'Marks', 'Status', 'Last Modified', 'Action'].map((h) => (
                  <th key={h} className="py-2.5 px-3 text-left lxp-table-header whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, entries).map((q) => (
                <tr key={q.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-3 font-medium max-w-sm">{q.question}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap">{q.type}</td>
                  <td className="py-2.5 px-3 whitespace-nowrap">{q.metadata}</td>
                  <td className="py-2.5 px-3">{q.options.length}</td>
                  <td className="py-2.5 px-3 font-semibold">{q.marks}</td>
                  <td className="py-2.5 px-3"><span className="px-2 py-0.5 rounded-full bg-[#28a745] text-white text-[11px] font-semibold">{q.status}</span></td>
                  <td className="py-2.5 px-3 whitespace-nowrap">{q.lastModified}</td>
                  <td className="py-2.5 px-3">
                    <button type="button" onClick={() => setAdmin((p) => ({ ...p, questions: p.questions.filter((x) => x.id !== q.id) }))} className="text-[#dc3545]">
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
          <form onSubmit={addQ} className="lxp-card w-full max-w-md p-5 space-y-3 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Add Assessment Question</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            <textarea required rows={3} placeholder="Question text" value={question} onChange={(e) => setQuestion(e.target.value)} className="w-full p-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input placeholder="Metadata tag" value={metadata} onChange={(e) => setMetadata(e.target.value)} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
            <input type="number" min={1} placeholder="Marks" value={marks} onChange={(e) => setMarks(Number(e.target.value))} className="w-24 h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]" />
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
