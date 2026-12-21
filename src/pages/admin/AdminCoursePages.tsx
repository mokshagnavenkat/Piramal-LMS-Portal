import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Download,
  Edit2,
  ExternalLink,
  FileUp,
  Plus,
  Search,
  Trash2,
  Upload,
  UserPlus,
  X,
} from 'lucide-react';
import { AdminSubHeader } from '../../components/admin/AdminSubHeader';
import { UserPicker } from '../../components/admin/UserPicker';
import { useLMS } from '../../context/LMSContext';
import { useAdmin } from '../../context/AdminContext';
import { LCMS_CONTENT_COUNTS } from '../../data/adminData';
import { CATEGORIES, SUBCATEGORIES } from '../../data/mockData';
import { AssignedTask, Course, CourseType } from '../../types';
import {
  FILE_ACCEPT_BY_TYPE,
  formatBytes,
  getUploadedFile,
  saveUploadedFile,
} from '../../utils/fileStore';

/* 8. Course Catalogue Admin (/course-management/course) */
export const AdminCourseCataloguePage: React.FC = () => {
  const { courses, addCourse, deleteCourse, assignCourseToUsers } = useLMS();
  const { admin } = useAdmin();

  const [filterBy, setFilterBy] = useState('Select');
  const [query, setQuery] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [assignTarget, setAssignTarget] = useState<Course | null>(null);
  const [assignSelection, setAssignSelection] = useState<string[]>([]);
  const [toast, setToast] = useState('');

  // Create Course form state
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [subcategory, setSubcategory] = useState(SUBCATEGORIES[CATEGORIES[0]]?.[0] || '');
  const [type, setType] = useState<CourseType>('E-Learning');
  const [durationMin, setDurationMin] = useState(30);
  const [mandatory, setMandatory] = useState(false);
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [externalUrl, setExternalUrl] = useState('');
  const [assignedOnCreate, setAssignedOnCreate] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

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

  const acceptInfo = FILE_ACCEPT_BY_TYPE[type] || FILE_ACCEPT_BY_TYPE['E-Learning'];

  const handleCreateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !code.trim()) return;
    setSaving(true);
    let attachment = undefined;
    if (selectedFile) {
      const fileId = `course-file-${Date.now()}`;
      await saveUploadedFile(fileId, selectedFile);
      attachment = {
        fileId,
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
        fileMime: selectedFile.type || 'application/octet-stream',
        contentTypeLabel: type,
        externalUrl: externalUrl.trim() || undefined,
      };
    } else if (externalUrl.trim()) {
      attachment = {
        fileName: externalUrl.trim(),
        fileSize: 0,
        fileMime: 'text/uri-list',
        contentTypeLabel: type,
        externalUrl: externalUrl.trim(),
      };
    }

    addCourse({
      code,
      title,
      category,
      subcategory,
      type,
      mandatory,
      durationMin,
      description,
      attachment,
      assignedUserIds: assignedOnCreate,
    });

    setSaving(false);
    setCreateOpen(false);
    setCode('');
    setTitle('');
    setDescription('');
    setSelectedFile(null);
    setExternalUrl('');
    setAssignedOnCreate([]);
    setMandatory(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    showToast(`Course "${title.trim()}" created${selectedFile ? ` with ${selectedFile.name}` : ''}.`);
  };

  const openAssign = (course: Course) => {
    setAssignTarget(course);
    setAssignSelection(course.assignedUserIds || []);
  };

  const saveAssign = () => {
    if (!assignTarget) return;
    assignCourseToUsers(assignTarget.id, assignSelection);
    showToast(`Updated assignments for "${assignTarget.title}" (${assignSelection.length} users).`);
    setAssignTarget(null);
  };

  const openAttachment = async (course: Course) => {
    if (course.attachment?.externalUrl && !course.attachment?.fileId) {
      window.open(course.attachment.externalUrl, '_blank', 'noreferrer');
      return;
    }
    if (!course.attachment?.fileId) return;
    const found = await getUploadedFile(course.attachment.fileId);
    if (!found) {
      showToast('File preview is unavailable in this browser session.');
      return;
    }
    const a = document.createElement('a');
    a.href = found.url;
    a.target = '_blank';
    a.download = found.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(found.url), 10000);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Course Catalogue"
        subtitle="Create courses with required files, manage catalog entries, and assign directly to users"
        tabId="course-management"
        tabLabel="Course Management"
        actions={
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#1a5799] hover:bg-[#134276] text-white text-xs font-semibold"
          >
            <Plus className="w-4 h-4" /> Create Course
          </button>
        }
      />

      {toast && (
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {toast}
        </div>
      )}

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
                {['Code', 'Title', 'Course Type', 'Uploaded File', 'Assigned Users', 'Active', 'Sequence', 'Actions'].map((h) => (
                  <th key={h} className="py-2.5 px-3 text-left lxp-table-header whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, idx) => (
                <tr key={c.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                  <td className="py-2.5 px-3 font-mono">{c.code}</td>
                  <td className="py-2.5 px-3 font-semibold max-w-xs truncate" title={c.title}>
                    {c.title}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">{c.type}</td>
                  <td className="py-2.5 px-3 max-w-[180px]">
                    {c.attachment ? (
                      <button
                        type="button"
                        onClick={() => openAttachment(c)}
                        className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#1a5799] dark:text-[#3ea6ff] hover:underline truncate max-w-full"
                        title={c.attachment.fileName}
                      >
                        <Download className="w-3 h-3 shrink-0" />
                        <span className="truncate">{c.attachment.fileName}</span>
                      </button>
                    ) : (
                      <span className="text-[11px] text-gray-400">—</span>
                    )}
                  </td>
                  <td className="py-2.5 px-3 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#1a5799] dark:text-[#3ea6ff] text-[11px] font-semibold">
                      {(c.assignedUserIds || []).length} users
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#28a745] text-white">Active</span>
                  </td>
                  <td className="py-2.5 px-3">{idx + 1}</td>
                  <td className="py-2.5 px-3">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openAssign(c)}
                        title="Assign to specific user(s)"
                        className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-semibold bg-[#1a5799] hover:bg-[#134276] text-white"
                      >
                        <UserPlus className="w-3 h-3" /> Assign
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCourse(c.id)}
                        title="Delete course"
                        className="p-1 text-[#dc3545] hover:bg-red-50 dark:hover:bg-red-950/30 rounded"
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

      {/* Create Course Modal with File Upload & Optional User Assignment */}
      {createOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateCourse}
            className="lxp-card w-full max-w-2xl max-h-[92vh] overflow-y-auto p-5 space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-gray-200 dark:border-neutral-700 pb-2.5">
              <h3 className="text-base font-bold text-[#333] dark:text-white">Create New Course</h3>
              <button type="button" onClick={() => setCreateOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold mb-1">Course Code *</label>
                <input
                  required
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. 1250"
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-semibold mb-1">Course Title *</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter course title"
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => {
                    const nextCat = e.target.value;
                    setCategory(nextCat);
                    setSubcategory(SUBCATEGORIES[nextCat]?.[0] || 'General');
                  }}
                  className="w-full h-9 px-2.5 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Subcategory</label>
                <select
                  value={subcategory}
                  onChange={(e) => setSubcategory(e.target.value)}
                  className="w-full h-9 px-2.5 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                >
                  {(SUBCATEGORIES[category] || ['General']).map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Course / File Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as CourseType)}
                  className="w-full h-9 px-2.5 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                >
                  <option>E-Learning</option>
                  <option>Assessment</option>
                  <option>Blended</option>
                  <option>VILT</option>
                  <option>Classroom</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <div>
                <label className="block font-semibold mb-1">Duration (minutes)</label>
                <input
                  type="number"
                  min={1}
                  value={durationMin}
                  onChange={(e) => setDurationMin(Number(e.target.value))}
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              </div>
              <label className="inline-flex items-center gap-2 font-semibold mt-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={mandatory}
                  onChange={(e) => setMandatory(e.target.checked)}
                  className="w-4 h-4 accent-[#8b0000]"
                />
                Mark as Mandatory Course
              </label>
            </div>

            <div>
              <label className="block font-semibold mb-1">Description</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief course summary and learning objectives..."
                className="w-full p-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
              />
            </div>

            {/* Required File Upload Section */}
            <div className="space-y-2 p-3.5 rounded-lg border-2 border-dashed border-[#b6c6d9] dark:border-[#445] bg-[#f7faff] dark:bg-[#20262e]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-[#1a5799] dark:text-[#3ea6ff] inline-flex items-center gap-1.5">
                  <FileUp className="w-4 h-4" />
                  Upload Required Course File ({type})
                </span>
                <span className="text-[11px] text-gray-500">{acceptInfo.hint}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white dark:bg-[#2a313a] border border-[#1a5799] text-[#1a5799] dark:text-[#3ea6ff] font-semibold cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/40">
                  <Upload className="w-3.5 h-3.5" />
                  {selectedFile ? 'Change File' : 'Choose File'}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={acceptInfo.accept}
                    className="hidden"
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  />
                </label>

                {selectedFile ? (
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-white dark:bg-[#2a313a] border border-gray-200 dark:border-neutral-600">
                    <span className="font-semibold text-[#333] dark:text-white truncate max-w-[260px]">
                      {selectedFile.name}
                    </span>
                    <span className="text-[11px] text-gray-500">
                      ({formatBytes(selectedFile.size)})
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFile(null);
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      className="text-[#dc3545] hover:opacity-80"
                      aria-label="Remove file"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <span className="text-[11px] text-gray-500">No file selected yet</span>
                )}
              </div>

              <input
                type="url"
                value={externalUrl}
                onChange={(e) => setExternalUrl(e.target.value)}
                placeholder="Optional external content / video URL (https://...)"
                className="w-full h-8 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
              />
            </div>

            {/* Optional Direct User Assignment */}
            <div className="space-y-1.5">
              <label className="block font-semibold text-[#333] dark:text-white">
                Assign to Specific User(s) (Optional)
              </label>
              <UserPicker
                users={admin.adminUsers}
                selectedUserIds={assignedOnCreate}
                onChange={setAssignedOnCreate}
                maxHeightClass="max-h-40"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-gray-100 dark:border-neutral-700">
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="px-4 py-2 border border-gray-300 dark:border-neutral-600 rounded font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded bg-[#1a5799] hover:bg-[#134276] disabled:opacity-50 text-white font-semibold"
              >
                {saving ? 'Uploading...' : 'Create Course'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Assign Users Modal */}
      {assignTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="lxp-card w-full max-w-lg p-5 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <div>
                <h3 className="text-sm font-bold text-[#333] dark:text-white">
                  Assign Course to User(s)
                </h3>
                <p className="text-[11px] text-gray-500">{assignTarget.title}</p>
              </div>
              <button type="button" onClick={() => setAssignTarget(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <UserPicker
              users={admin.adminUsers}
              selectedUserIds={assignSelection}
              onChange={setAssignSelection}
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setAssignTarget(null)}
                className="px-4 py-1.5 border rounded"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveAssign}
                className="px-4 py-1.5 rounded bg-[#1a5799] hover:bg-[#134276] text-white font-semibold"
              >
                Save Assignments
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* 9. Knowledge Base LCMS (/lcms) — with File Upload per Content Type! */
export const LcmsPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const [selectedType, setSelectedType] = useState<string>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [contentType, setContentType] = useState('Document');
  const [duration, setDuration] = useState('15 min');
  const [file, setFile] = useState<File | null>(null);
  const [externalUrl, setExternalUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const acceptInfo = FILE_ACCEPT_BY_TYPE[contentType] || FILE_ACCEPT_BY_TYPE.Document;

  const extraCounts = useMemo(() => {
    const map: Record<string, number> = {};
    admin.lcmsItems.forEach((i) => {
      if (i.fileId || i.externalUrl) {
        map[i.contentType] = (map[i.contentType] || 0) + 1;
      }
    });
    return map;
  }, [admin.lcmsItems]);

  const filtered =
    selectedType === 'All'
      ? admin.lcmsItems
      : admin.lcmsItems.filter((i) => i.contentType === selectedType);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    let fileId: string | undefined;
    if (file) {
      fileId = `lcms-file-${Date.now()}`;
      await saveUploadedFile(fileId, file);
    }

    setAdmin((prev) => ({
      ...prev,
      lcmsItems: [
        {
          id: `lc-${Date.now()}`,
          title: title.trim(),
          contentType,
          version: 'v1.0',
          duration: duration.trim() || '15 min',
          status: 'Published',
          fileId,
          fileName: file?.name,
          fileSize: file?.size,
          fileMime: file?.type,
          externalUrl: externalUrl.trim() || undefined,
        },
        ...prev.lcmsItems,
      ],
    }));

    setSaving(false);
    setNotice(`Added "${title.trim()}" (${contentType})${file ? ` with file ${file.name}` : ''}.`);
    setTimeout(() => setNotice(''), 3000);
    setTitle('');
    setFile(null);
    setExternalUrl('');
    if (fileRef.current) fileRef.current.value = '';
    setModalOpen(false);
  };

  const handleOpenFile = async (fileId?: string, external?: string) => {
    if (external && !fileId) {
      window.open(external, '_blank', 'noreferrer');
      return;
    }
    if (!fileId) return;
    const found = await getUploadedFile(fileId);
    if (!found) {
      setNotice('Uploaded file blob not found in local IndexedDB.');
      return;
    }
    const a = document.createElement('a');
    a.href = found.url;
    a.download = found.name;
    a.target = '_blank';
    a.click();
    setTimeout(() => URL.revokeObjectURL(found.url), 10000);
  };

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Knowledge Base (LCMS)"
        subtitle="Create and upload learning content assets across 18 content formats"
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

      {notice && (
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {notice}
        </div>
      )}

      {/* 18 Content-Type Count Tiles */}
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
                {tile.count + (extraCounts[tile.label] || 0)}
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
                <th className="py-2.5 px-4 text-left lxp-table-header">Attached File / URL</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Version</th>
                <th className="py-2.5 px-4 text-left lxp-table-header">Duration</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-gray-500">
                    No items for selected filter.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                    <td className="py-2.5 px-4 font-semibold">{item.title}</td>
                    <td className="py-2.5 px-4">{item.contentType}</td>
                    <td className="py-2.5 px-4 text-xs">
                      {item.fileId || item.externalUrl ? (
                        <button
                          type="button"
                          onClick={() => handleOpenFile(item.fileId, item.externalUrl)}
                          className="inline-flex items-center gap-1 text-[#1a5799] dark:text-[#3ea6ff] font-medium hover:underline"
                        >
                          {item.externalUrl && !item.fileId ? (
                            <ExternalLink className="w-3.5 h-3.5" />
                          ) : (
                            <Download className="w-3.5 h-3.5" />
                          )}
                          <span>{item.fileName || item.externalUrl}</span>
                          {item.fileSize ? (
                            <span className="text-gray-400">({formatBytes(item.fileSize)})</span>
                          ) : null}
                        </button>
                      ) : item.fileName ? (
                        <span className="text-gray-500">{item.fileName}</span>
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs">{item.version}</td>
                    <td className="py-2.5 px-4">{item.duration}</td>
                    <td className="py-2.5 px-4 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          item.status === 'Published'
                            ? 'bg-[#28a745] text-white'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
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
          <form onSubmit={handleAdd} className="lxp-card w-full max-w-lg p-5 space-y-3.5 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-sm font-bold">Add Content Item</h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block font-semibold mb-1">Content Title *</label>
              <input
                required
                placeholder="e.g. Sales Playbook Q1 2027"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">File / Content Type</label>
                <select
                  value={contentType}
                  onChange={(e) => {
                    setContentType(e.target.value);
                    setFile(null);
                    if (fileRef.current) fileRef.current.value = '';
                  }}
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                >
                  {LCMS_CONTENT_COUNTS.map((t) => (
                    <option key={t.label}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Duration</label>
                <input
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="15 min"
                  className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                />
              </div>
            </div>

            {/* Dynamic File Upload */}
            <div className="p-3.5 rounded-lg border-2 border-dashed border-[#b6c6d9] dark:border-[#445] bg-[#f7faff] dark:bg-[#20262e] space-y-2.5">
              <div className="font-bold text-[#1a5799] dark:text-[#3ea6ff] flex items-center gap-1.5">
                <FileUp className="w-4 h-4" />
                Upload Required File — {acceptInfo.hint}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white dark:bg-[#2a313a] border border-[#1a5799] text-[#1a5799] dark:text-[#3ea6ff] font-semibold cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-950/40">
                  <Upload className="w-3.5 h-3.5" />
                  {file ? 'Change File' : 'Select File'}
                  <input
                    ref={fileRef}
                    type="file"
                    accept={acceptInfo.accept}
                    required={!acceptInfo.isUrl && !externalUrl.trim()}
                    className="hidden"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                </label>

                {file ? (
                  <div className="flex items-center gap-2 bg-white dark:bg-[#2a313a] px-2.5 py-1.5 rounded border border-gray-200 dark:border-neutral-600">
                    <span className="font-semibold truncate max-w-[210px]">{file.name}</span>
                    <span className="text-gray-500">({formatBytes(file.size)})</span>
                    <button
                      type="button"
                      onClick={() => {
                        setFile(null);
                        if (fileRef.current) fileRef.current.value = '';
                      }}
                      className="text-[#dc3545]"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <span className="text-[11px] text-gray-500">
                    Accepted: {acceptInfo.accept}
                  </span>
                )}
              </div>

              {acceptInfo.isUrl && (
                <div>
                  <label className="block font-semibold mb-1">External / Video URL</label>
                  <input
                    type="url"
                    required={!file}
                    placeholder="https://..."
                    value={externalUrl}
                    onChange={(e) => setExternalUrl(e.target.value)}
                    className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button type="button" onClick={() => setModalOpen(false)} className="px-3.5 py-1.5 border rounded">
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-1.5 rounded bg-[#1a5799] text-white font-semibold disabled:opacity-50"
              >
                {saving ? 'Uploading...' : 'Save & Upload'}
              </button>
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
        {
          id: `cat-${Date.now()}`,
          code: code.trim() || `CAT0${prev.categories.length + 1}`,
          name: name.trim(),
          sequence: prev.categories.length + 1,
        },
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
  const { courses, assignCourseToUsers } = useLMS();
  const { admin } = useAdmin();
  const [query, setQuery] = useState('');
  const [activeCourse, setActiveCourse] = useState<Course | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [savedMsg, setSavedMsg] = useState('');

  const filtered = courses.filter(
    (c) => c.title.toLowerCase().includes(query.toLowerCase()) || c.code.includes(query)
  );

  const openModal = (course: Course) => {
    setActiveCourse(course);
    setSelectedIds(course.assignedUserIds || []);
  };

  const handleSave = () => {
    if (!activeCourse) return;
    assignCourseToUsers(activeCourse.id, selectedIds);
    setSavedMsg(`Assigned "${activeCourse.title}" to ${selectedIds.length} user(s).`);
    setTimeout(() => setSavedMsg(''), 3000);
    setActiveCourse(null);
  };

  const getUserLabel = (uid: string) =>
    admin.adminUsers.find((u) => u.userId === uid)?.userName || uid;

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Enroll Users & Applicability Rules"
        subtitle="Select any course and assign it directly to a specific set of users"
        tabId="course-management"
        tabLabel="Course Management"
      />

      {savedMsg && (
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {savedMsg}
        </div>
      )}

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
                <th className="py-2.5 px-4 text-left lxp-table-header">Assigned Users</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">Course Status</th>
                <th className="py-2.5 px-4 text-center lxp-table-header">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const assigned = c.assignedUserIds || [];
                return (
                  <tr key={c.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                    <td className="py-2.5 px-4 font-mono">{c.code}</td>
                    <td className="py-2.5 px-4 font-semibold">{c.title}</td>
                    <td className="py-2.5 px-4 text-xs">
                      {assigned.length === 0 ? (
                        <span className="text-gray-400">None assigned</span>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {assigned.slice(0, 3).map((uid) => (
                            <span
                              key={uid}
                              className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#1a5799] dark:text-[#3ea6ff] font-medium"
                            >
                              {getUserLabel(uid)}
                            </span>
                          ))}
                          {assigned.length > 3 && (
                            <span className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 font-semibold">
                              +{assigned.length - 3} more
                            </span>
                          )}
                        </div>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#28a745] text-white">Active</span>
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => openModal(c)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#1a5799] hover:bg-[#134276] text-white text-xs font-semibold"
                      >
                        <UserPlus className="w-3.5 h-3.5" /> Assign Users
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="text-xs text-[#6c757d]">{filtered.length} total</div>
      </div>

      {activeCourse && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="lxp-card w-full max-w-lg p-5 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b pb-2">
              <div>
                <h3 className="text-sm font-bold">Assign Course to User(s)</h3>
                <p className="text-[11px] text-gray-500">{activeCourse.title}</p>
              </div>
              <button type="button" onClick={() => setActiveCourse(null)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <UserPicker
              users={admin.adminUsers}
              selectedUserIds={selectedIds}
              onChange={setSelectedIds}
            />

            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setActiveCourse(null)} className="px-4 py-1.5 border rounded">
                Cancel
              </button>
              <button type="button" onClick={handleSave} className="px-5 py-1.5 rounded bg-[#1a5799] hover:bg-[#134276] text-white font-semibold">
                Save & Notify Users
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* Dedicated Assign Task in To-Do Page (/admin/module/course-management/assign-task-in-to-do) */
export const AssignTaskPage: React.FC = () => {
  const { admin, setAdmin } = useAdmin();
  const { courses, user, pushNotification, assignCourseToUsers } = useLMS();

  const [taskType, setTaskType] = useState<AssignedTask['taskType']>('Course');
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || '');
  const [selectedSurvey, setSelectedSurvey] = useState(admin.surveys[0]?.title || '');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('2027-01-15');
  const [priority, setPriority] = useState<AssignedTask['priority']>('High');
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [msg, setMsg] = useState('');

  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUserIds.length === 0) return;

    const courseObj = courses.find((c) => c.id === selectedCourseId);
    const resolvedTitle =
      taskType === 'Course'
        ? title.trim() || `Complete ${courseObj?.title || 'Course'}`
        : taskType === 'Survey'
        ? title.trim() || `Complete Survey: ${selectedSurvey}`
        : title.trim();

    if (!resolvedTitle) return;

    const newTask: AssignedTask = {
      id: `task-${Date.now()}`,
      taskType,
      title: resolvedTitle,
      courseId: taskType === 'Course' ? selectedCourseId : undefined,
      description: description.trim() || `Assigned by ${user.name}`,
      dueDate,
      priority,
      assignedUserIds: [...selectedUserIds],
      completedByUserIds: [],
      createdBy: user.name,
      createdAt: new Date().toLocaleDateString('en-GB').replace(/\//g, '-'),
    };

    setAdmin((prev) => ({
      ...prev,
      assignedTasks: [newTask, ...prev.assignedTasks],
    }));

    // If assigning a Course task, also enroll those specific users in the course!
    if (taskType === 'Course' && courseObj) {
      const merged = Array.from(new Set([...(courseObj.assignedUserIds || []), ...selectedUserIds]));
      assignCourseToUsers(courseObj.id, merged);
    }

    selectedUserIds.forEach((uid) => {
      pushNotification(
        uid,
        `New ${taskType} Task Assigned`,
        `Task assigned: '${resolvedTitle}' (Due: ${dueDate}, Priority: ${priority}).`,
        taskType === 'Course' ? selectedCourseId : undefined
      );
    });

    setMsg(`Assigned "${resolvedTitle}" to ${selectedUserIds.length} user(s).`);
    setTimeout(() => setMsg(''), 3500);
    setTitle('');
    setDescription('');
    setSelectedUserIds([]);
  };

  const deleteTask = (id: string) => {
    setAdmin((prev) => ({
      ...prev,
      assignedTasks: prev.assignedTasks.filter((t) => t.id !== id),
    }));
  };

  const getUserName = (uid: string) =>
    admin.adminUsers.find((u) => u.userId === uid)?.userName || uid;

  return (
    <div className="space-y-4">
      <AdminSubHeader
        title="Assign Task in To-Do"
        subtitle="Assign a course, survey, or custom task to specific user(s) with due dates and priority"
        tabId="course-management"
        tabLabel="Course Management"
      />

      {msg && (
        <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> {msg}
        </div>
      )}

      {/* Create & Assign Form */}
      <form onSubmit={handleAssign} className="lxp-card p-5 space-y-4 text-xs">
        <div className="flex items-center gap-2 text-sm font-bold text-[#333] dark:text-white border-b border-gray-100 dark:border-neutral-700 pb-2">
          <ClipboardList className="w-4 h-4 text-[#1a5799] dark:text-[#3ea6ff]" />
          Create & Assign New Task
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div>
            <label className="block font-semibold mb-1">Task Type</label>
            <select
              value={taskType}
              onChange={(e) => setTaskType(e.target.value as AssignedTask['taskType'])}
              className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            >
              <option value="Course">Course</option>
              <option value="Survey">Survey</option>
              <option value="Custom Task">Custom Task</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Due Date</label>
            <input
              type="date"
              required
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
          </div>

          <div>
            <label className="block font-semibold mb-1">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as AssignedTask['priority'])}
              className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
        </div>

        {taskType === 'Course' && (
          <div>
            <label className="block font-semibold mb-1">Select Course</label>
            <select
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(e.target.value)}
              className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  [{c.code}] {c.title} ({c.type})
                </option>
              ))}
            </select>
          </div>
        )}

        {taskType === 'Survey' && (
          <div>
            <label className="block font-semibold mb-1">Select Survey</label>
            <select
              value={selectedSurvey}
              onChange={(e) => setSelectedSurvey(e.target.value)}
              className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            >
              {admin.surveys.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block font-semibold mb-1">
              Task Title {taskType === 'Custom Task' ? '*' : '(Optional override)'}
            </label>
            <input
              required={taskType === 'Custom Task'}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                taskType === 'Custom Task'
                  ? 'e.g. Submit field visit summary'
                  : 'Leave blank to use selected item title'
              }
              className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Instructions / Notes</label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional instructions for assignees"
              className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block font-semibold text-[#333] dark:text-white">
            Select User(s) to Assign *
          </label>
          <UserPicker
            users={admin.adminUsers}
            selectedUserIds={selectedUserIds}
            onChange={setSelectedUserIds}
          />
        </div>

        <div className="flex items-center justify-end gap-3">
          {selectedUserIds.length === 0 && (
            <span className="text-[11px] text-[#dc3545]">Select at least 1 user</span>
          )}
          <button
            type="submit"
            disabled={selectedUserIds.length === 0}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-md bg-[#1a5799] hover:bg-[#134276] disabled:opacity-40 text-white font-semibold"
          >
            <UserPlus className="w-4 h-4" />
            Assign Task ({selectedUserIds.length})
          </button>
        </div>
      </form>

      {/* Assigned Tasks Ledger */}
      <div className="lxp-card p-5 space-y-3">
        <h2 className="text-sm font-bold text-[#333] dark:text-white">
          Assigned Tasks ({admin.assignedTasks.length})
        </h2>

        <div className="overflow-x-auto border border-[#e6e8ec] dark:border-[#3a3a3a] rounded-md">
          <table className="w-full text-[12.5px]">
            <thead className="bg-[#f8f9fa] dark:bg-[#222] border-b border-[#e6e8ec] dark:border-[#3a3a3a]">
              <tr>
                <th className="py-2.5 px-3 text-left lxp-table-header">Type</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">Task Title</th>
                <th className="py-2.5 px-3 text-center lxp-table-header">Priority</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">Due Date</th>
                <th className="py-2.5 px-3 text-left lxp-table-header">Assigned Users</th>
                <th className="py-2.5 px-3 text-center lxp-table-header">Completed</th>
                <th className="py-2.5 px-3 text-center lxp-table-header">Action</th>
              </tr>
            </thead>
            <tbody>
              {admin.assignedTasks.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-gray-500">
                    No tasks assigned yet.
                  </td>
                </tr>
              ) : (
                admin.assignedTasks.map((t) => (
                  <tr key={t.id} className="border-b last:border-b-0 border-[#edf0f3] dark:border-[#333]">
                    <td className="py-2.5 px-3 whitespace-nowrap font-medium">{t.taskType}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold">{t.title}</div>
                      <div className="text-[11px] text-gray-500">{t.description}</div>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          t.priority === 'High'
                            ? 'bg-red-100 text-red-700'
                            : t.priority === 'Medium'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">{t.dueDate}</td>
                    <td className="py-2.5 px-3">
                      <div className="flex flex-wrap gap-1">
                        {t.assignedUserIds.slice(0, 3).map((uid) => (
                          <span
                            key={uid}
                            className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-[#1a5799] dark:text-[#3ea6ff] text-[11px]"
                          >
                            {getUserName(uid)}
                          </span>
                        ))}
                        {t.assignedUserIds.length > 3 && (
                          <span className="text-[11px] text-gray-500">
                            +{t.assignedUserIds.length - 3} more
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-center font-semibold">
                      {t.completedByUserIds.length} / {t.assignedUserIds.length}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => deleteTask(t.id)}
                        className="text-[#dc3545] hover:bg-red-50 p-1 rounded"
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
      </div>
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
            <select value={scheduleType} onChange={(e) => setScheduleType(e.target.value as 'Classroom' | 'VILT' | 'Blended')} className="w-full h-9 px-3 rounded border border-[#d0d5dd] dark:border-[#444] bg-white dark:bg-[#1e1e1e]">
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
