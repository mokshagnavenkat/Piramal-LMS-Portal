import React, { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  ExternalLink,
  FileText,
  MessageSquare,
  Star,
  User,
} from 'lucide-react';
import { useLMS } from '../context/LMSContext';
import { getCourseTypeIcon } from '../components/CourseCard';
import { ReviewModal } from '../components/ReviewModal';
import { formatBytes, getUploadedFile } from '../utils/fileStore';

export const CourseDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const { courses, requestCourse, completeModule } = useLMS();
  const [activeTab, setActiveTab] = useState<'modules' | 'discussion'>(
    searchParams.get('tab') === 'discussion' ? 'discussion' : 'modules'
  );
  const [showReviews, setShowReviews] = useState(false);
  const [note, setNote] = useState('');
  const [notes, setNotes] = useState<Array<{ id: string; text: string; time: string }>>([
    {
      id: 'd1',
      text: 'Has anyone downloaded the quick-reference checklist from Module 1?',
      time: '2 days ago',
    },
  ]);

  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="lxp-card p-10 text-center space-y-3">
        <p className="text-sm text-gray-500">Course not found.</p>
        <Link to="/coursecatalogue" className="text-[#1a5799] font-semibold hover:underline">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    setNotes((prev) => [{ id: `d-${Date.now()}`, text: note.trim(), time: 'Just now' }, ...prev]);
    setNote('');
  };

  return (
    <div className="space-y-4">
      <Link
        to="/mycourses"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Courses
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Main Course Card */}
        <div className="lg:col-span-8 lxp-card overflow-hidden">
          <div className="relative h-56 sm:h-64 w-full bg-gray-100">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover"
            />
            {course.mandatory && (
              <span className="mandatory-ribbon absolute top-0 right-0 text-xs px-3 py-1">
                Mandatory
              </span>
            )}
          </div>

          <div className="p-5 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6c757d] dark:text-gray-400">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/50 text-[#1a5799] dark:text-[#3ea6ff] font-semibold">
                {course.category}
              </span>
              <span>• Code: {course.code}</span>
              <span className="inline-flex items-center gap-1">
                • {getCourseTypeIcon(course.type)} {course.type}
              </span>
              <span className="inline-flex items-center gap-1">
                • <User className="w-3.5 h-3.5" /> {course.author}
              </span>
            </div>

            <h1 className="text-[22px] font-bold text-[#333] dark:text-white leading-snug">
              {course.title}
            </h1>

            <p className="text-[13.5px] text-[#495057] dark:text-gray-300 leading-relaxed">
              {course.description || 'No information provided.'}
            </p>

            {course.attachment && (
              <div className="p-3.5 rounded-lg border border-blue-200 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-950/30 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <FileText className="w-5 h-5 text-[#1a5799] dark:text-[#3ea6ff] shrink-0" />
                  <div className="min-w-0 text-xs">
                    <div className="font-bold text-[#333] dark:text-white truncate">
                      {course.attachment.fileName}
                    </div>
                    <div className="text-[11px] text-[#6c757d] dark:text-gray-400">
                      {course.attachment.contentTypeLabel}
                      {course.attachment.fileSize > 0
                        ? ` • ${formatBytes(course.attachment.fileSize)}`
                        : ''}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    if (course.attachment?.externalUrl && !course.attachment.fileId) {
                      window.open(course.attachment.externalUrl, '_blank', 'noreferrer');
                      return;
                    }
                    if (!course.attachment?.fileId) return;
                    const found = await getUploadedFile(course.attachment.fileId);
                    if (!found) return;
                    const a = document.createElement('a');
                    a.href = found.url;
                    a.download = found.name;
                    a.target = '_blank';
                    a.click();
                    setTimeout(() => URL.revokeObjectURL(found.url), 10000);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#1a5799] hover:bg-[#134276] text-white text-xs font-semibold shrink-0"
                >
                  {course.attachment.externalUrl && !course.attachment.fileId ? (
                    <>
                      <ExternalLink className="w-3.5 h-3.5" /> Open Link
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" /> Download / View File
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Tabs */}
            <div className="border-b border-gray-200 dark:border-neutral-700 flex gap-6 pt-2">
              <button
                type="button"
                onClick={() => setActiveTab('modules')}
                className={`pb-2.5 text-sm font-semibold border-b-[3px] ${
                  activeTab === 'modules'
                    ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
                    : 'border-transparent text-gray-500'
                }`}
              >
                Modules ({course.modules.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('discussion')}
                className={`pb-2.5 text-sm font-semibold border-b-[3px] inline-flex items-center gap-1.5 ${
                  activeTab === 'discussion'
                    ? 'border-[#1a5799] text-[#1a5799] dark:border-[#3ea6ff] dark:text-[#3ea6ff]'
                    : 'border-transparent text-gray-500'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                Discussion Board
              </button>
            </div>

            {activeTab === 'modules' ? (
              <div className="space-y-2.5">
                {course.modules.map((m) => (
                  <div
                    key={m.id}
                    className="p-3.5 rounded-lg border border-gray-200 dark:border-neutral-700 flex items-center justify-between gap-3 hover:bg-gray-50 dark:hover:bg-[#303030] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        type="button"
                        disabled={course.enrollment !== 'enrolled'}
                        onClick={() => completeModule(course.id, m.id)}
                        className="shrink-0 disabled:opacity-40"
                        title={
                          course.enrollment === 'enrolled'
                            ? 'Toggle module completion'
                            : 'Enroll first to track progress'
                        }
                      >
                        {m.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-[#28a745]" />
                        ) : (
                          <Circle className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                      <div className="min-w-0">
                        <div className="text-[13.5px] font-semibold text-[#333] dark:text-white truncate">
                          {m.title}
                        </div>
                        <div className="text-[11.5px] text-gray-500 dark:text-gray-400">
                          {m.type}
                        </div>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400 shrink-0">
                      <Clock className="w-3.5 h-3.5" />
                      {m.durationMin} min
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <form onSubmit={handleAddNote} className="flex gap-2">
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ask a question or start a discussion..."
                    className="flex-1 px-3 py-2 text-xs rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-[#1c1c1c]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold rounded-md bg-[#1a5799] text-white hover:bg-[#14467c]"
                  >
                    Post
                  </button>
                </form>
                {notes.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 rounded-lg bg-gray-50 dark:bg-[#222] text-xs space-y-1"
                  >
                    <p className="text-[#333] dark:text-gray-100">{n.text}</p>
                    <span className="text-[11px] text-gray-400">{n.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Summary Sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="lxp-card p-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-gray-500 dark:text-gray-400">Course Progress</span>
              <span
                className={
                  course.status === 'Completed'
                    ? 'text-[#28a745]'
                    : course.status === 'In Progress'
                    ? 'text-[#d99b00]'
                    : 'text-[#dc3545]'
                }
              >
                {course.status} ({course.progress} %)
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  course.status === 'Completed'
                    ? 'bg-[#28a745]'
                    : course.status === 'In Progress'
                    ? 'bg-[#ffc107]'
                    : 'bg-[#dc3545]'
                }`}
                style={{ width: `${course.progress}%` }}
              />
            </div>

            {course.enrollment === 'enrolled' ? (
              <div className="w-full py-2.5 text-center rounded-md bg-[#28a745] text-white font-semibold text-sm">
                Enrolled
              </div>
            ) : course.enrollment === 'requested' ? (
              <div className="w-full py-2.5 text-center rounded-md bg-[#17a2b8] text-white font-semibold text-sm">
                Request Submitted
              </div>
            ) : (
              <button
                type="button"
                onClick={() => requestCourse(course.id)}
                className="w-full py-2.5 rounded-md bg-[#007bff] hover:bg-[#0069d9] text-white font-semibold text-sm transition-colors"
              >
                Request Enrollment
              </button>
            )}

            <div className="pt-2 border-t border-gray-200 dark:border-neutral-700 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Duration</span>
                <span className="font-semibold">{course.durationMin} min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-gray-400">Subcategory</span>
                <span className="font-semibold">{course.subcategory}</span>
              </div>
              {course.expiryDate && (
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Target Date</span>
                  <span className="font-semibold">{course.expiryDate}</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span className="text-gray-500 dark:text-gray-400">Ratings</span>
                <button
                  type="button"
                  onClick={() => setShowReviews(true)}
                  className="inline-flex items-center gap-1 text-[#1a5799] dark:text-[#3ea6ff] font-semibold hover:underline"
                >
                  <Star className="w-3.5 h-3.5 fill-[#f5a623] text-[#f5a623]" />
                  {course.rating.toFixed(1)} ({course.reviewCount} Reviews)
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <ReviewModal course={showReviews ? course : null} onClose={() => setShowReviews(false)} />
    </div>
  );
};
