import React from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Clock,
  FileText,
  Layers,
  MessageSquare,
  MonitorPlay,
  Star,
  Users,
  Video,
  Circle,
} from 'lucide-react';
import { Course, CourseType } from '../types';

export const getCourseTypeIcon = (type: CourseType) => {
  switch (type) {
    case 'Assessment':
      return <FileText className="w-3.5 h-3.5 text-[#5a626a] dark:text-gray-300" />;
    case 'E-Learning':
      return <MonitorPlay className="w-3.5 h-3.5 text-[#5a626a] dark:text-gray-300" />;
    case 'Blended':
      return <Layers className="w-3.5 h-3.5 text-[#5a626a] dark:text-gray-300" />;
    case 'VILT':
      return <Video className="w-3.5 h-3.5 text-[#5a626a] dark:text-gray-300" />;
    case 'Classroom':
      return <Users className="w-3.5 h-3.5 text-[#5a626a] dark:text-gray-300" />;
  }
};

interface CourseCardProps {
  course: Course;
  variant?: 'dashboard' | 'catalog';
  viewMode?: 'grid' | 'list';
  onRequest?: (id: string) => void;
  onOpenReviews?: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  variant = 'dashboard',
  viewMode = 'grid',
  onRequest,
  onOpenReviews,
}) => {
  const progressBarColor =
    course.status === 'Completed'
      ? 'bg-[#28a745]'
      : course.status === 'In Progress'
      ? 'bg-[#ffc107]'
      : 'bg-[#dc3545]';

  const statusIcon =
    course.status === 'Completed' ? (
      <Check className="w-3.5 h-3.5 text-[#28a745] stroke-[3]" />
    ) : course.status === 'In Progress' ? (
      <Clock className="w-3.5 h-3.5 text-[#d99b00]" />
    ) : (
      <Circle className="w-3 h-3 text-[#dc3545]" />
    );

  const renderStars = (rating: number) => {
    const rounded = Math.round(rating);
    return (
      <div className="inline-flex items-center gap-[1px]" aria-label={`${rating} out of 5 stars`}>
        {[1, 2, 3, 4, 5].map((idx) => (
          <Star
            key={idx}
            className={`w-3.5 h-3.5 ${
              idx <= rounded
                ? 'fill-[#f5a623] text-[#f5a623]'
                : 'fill-[#cfd4da] text-[#cfd4da] dark:fill-gray-600 dark:text-gray-600'
            }`}
          />
        ))}
      </div>
    );
  };

  if (viewMode === 'list') {
    return (
      <div className="lxp-course-card p-3 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        <Link
          to={`/myCourseModule/${course.id}`}
          className="relative w-full sm:w-52 aspect-[16/9] rounded-lg overflow-hidden shrink-0 bg-gray-100 block"
        >
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          {course.mandatory && (
            <span className="mandatory-ribbon absolute top-0 right-0">Mandatory</span>
          )}
          {course.isNew && (
            <span className="absolute top-2 left-2 bg-[#17a2b8] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              New
            </span>
          )}
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5a626a] dark:text-gray-300 mb-1">
            <span>Code: {course.code}</span>
            <span className="inline-flex items-center gap-1">
              {getCourseTypeIcon(course.type)}
              {course.type}
            </span>
            <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-white/10 text-[11px]">
              {course.category}
            </span>
          </div>

          <Link
            to={`/myCourseModule/${course.id}`}
            className="text-[15px] font-semibold text-[#2d3339] dark:text-white hover:text-[#1a5799] dark:hover:text-[#3ea6ff] transition-colors block"
          >
            {course.title}
          </Link>
          <p className="text-xs text-[#6c757d] dark:text-gray-400 mt-1 line-clamp-2">
            {course.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 mt-3">
            <div className="flex items-center gap-2">
              {renderStars(course.rating)}
              <button
                type="button"
                onClick={() => onOpenReviews?.(course)}
                className="text-xs text-[#187ba0] dark:text-[#3ea6ff] hover:underline font-medium"
              >
                Reviews ({course.reviewCount})
              </button>
            </div>

            {variant === 'catalog' ? (
              course.enrollment === 'enrolled' ? (
                <Link
                  to={`/myCourseModule/${course.id}`}
                  className="text-xs font-semibold px-3.5 py-1.5 rounded bg-[#28a745] text-white hover:bg-[#218838]"
                >
                  Enrolled
                </Link>
              ) : course.enrollment === 'requested' ? (
                <span className="text-xs font-semibold px-3.5 py-1.5 rounded bg-[#17a2b8] text-white">
                  Requested
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onRequest?.(course.id)}
                  className="text-xs font-semibold px-3.5 py-1.5 rounded bg-[#007bff] text-white hover:bg-[#0069d9]"
                >
                  Request
                </button>
              )
            ) : (
              <div className="w-44">
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="inline-flex items-center gap-1 text-[#495057] dark:text-gray-300">
                    {statusIcon}
                    {course.status}
                  </span>
                  <span className="font-semibold text-[#495057] dark:text-gray-300">
                    {course.progress} %
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${progressBarColor}`}
                    style={{ width: `${Math.max(course.progress, 0)}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="lxp-course-card flex flex-col overflow-hidden h-full">
      <Link
        to={`/myCourseModule/${course.id}`}
        className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100 dark:bg-neutral-800 block shrink-0"
      >
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
        />
        {course.mandatory && (
          <span className="mandatory-ribbon absolute top-0 right-0">Mandatory</span>
        )}
        {course.isNew && (
          <span className="absolute top-2 left-2 bg-[#17a2b8] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
            New
          </span>
        )}
      </Link>

      <div className="p-3 flex flex-col flex-1">
        {/* Metadata row */}
        <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#5a626a] dark:text-gray-300 mb-1.5">
          <span className="truncate">Code: {course.code}</span>
          <span className="inline-flex items-center gap-1 shrink-0 font-medium">
            {getCourseTypeIcon(course.type)}
            {course.type}
          </span>
        </div>

        {/* 2-line title */}
        <Link
          to={`/myCourseModule/${course.id}`}
          className="text-[13px] font-semibold text-[#2d3339] dark:text-white leading-[1.35] line-clamp-2 min-h-[35px] hover:text-[#1a5799] dark:hover:text-[#3ea6ff] transition-colors"
          title={course.title}
        >
          {course.title}
        </Link>

        <div className="mt-auto pt-2.5">
          {variant === 'dashboard' ? (
            <>
              <div className="flex items-center justify-between text-[11.5px] mb-1">
                <span className="inline-flex items-center gap-1 text-[#495057] dark:text-gray-300 font-medium">
                  {statusIcon}
                  {course.status}
                </span>
                <span className="text-[#495057] dark:text-gray-300 font-medium">
                  {course.progress} %
                </span>
              </div>
              <div className="w-full h-[5px] rounded-full bg-[#e6e8ec] dark:bg-gray-700 overflow-hidden mb-2.5">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${progressBarColor}`}
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </>
          ) : (
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[11px] text-[#6c757d] dark:text-gray-400 truncate max-w-[58%]">
                {course.category}
              </span>
              {course.enrollment === 'enrolled' ? (
                <Link
                  to={`/myCourseModule/${course.id}`}
                  className="text-[11.5px] font-semibold text-[#28a745] hover:underline"
                >
                  Enrolled
                </Link>
              ) : course.enrollment === 'requested' ? (
                <span className="text-[11.5px] font-semibold text-[#17a2b8]">
                  Requested
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => onRequest?.(course.id)}
                  className="text-[11.5px] font-semibold px-3 py-1 rounded bg-[#007bff] text-white hover:bg-[#0069d9] transition-colors"
                >
                  Request
                </button>
              )}
            </div>
          )}

          {/* Footer row: Stars + Reviews + Discussion */}
          <div className="flex items-center justify-between pt-0.5">
            <div className="flex items-center gap-1.5 min-w-0">
              {renderStars(course.rating)}
              <button
                type="button"
                onClick={() => onOpenReviews?.(course)}
                className="text-[11.5px] text-[#2e78a6] dark:text-[#3ea6ff] hover:underline font-medium truncate"
              >
                Reviews
              </button>
            </div>
            <Link
              to={`/myCourseModule/${course.id}?tab=discussion`}
              title="Discussion Board"
              className="text-[#333333] dark:text-gray-300 hover:text-[#1a5799] dark:hover:text-[#3ea6ff] transition-colors shrink-0"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-current" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
