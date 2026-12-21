import React, { useState } from 'react';
import { Star, X } from 'lucide-react';
import { Course } from '../types';
import { useLMS } from '../context/LMSContext';

interface ReviewModalProps {
  course: Course | null;
  onClose: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({ course, onClose }) => {
  const { addCourseReview } = useLMS();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  if (!course) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;
    addCourseReview(course.id, rating, comment.trim());
    setComment('');
    setRating(5);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="lxp-card w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden">
        <div className="px-5 py-3.5 border-b border-gray-200 dark:border-neutral-700 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-[#333] dark:text-white">
              Reviews & Ratings
            </h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-sm">
              {course.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-neutral-700"
            aria-label="Close reviews"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-neutral-800">
            <div className="text-2xl font-bold text-[#1a5799] dark:text-[#3ea6ff]">
              {course.rating.toFixed(1)}
            </div>
            <div>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i <= Math.round(course.rating)
                        ? 'fill-[#f5a623] text-[#f5a623]'
                        : 'fill-gray-300 text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Based on {course.reviewCount} ratings
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-2.5">
            <div className="text-xs font-semibold text-gray-700 dark:text-gray-200">
              Rate this course
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setRating(i)}
                  className="p-0.5"
                  aria-label={`Rate ${i} stars`}
                >
                  <Star
                    className={`w-5 h-5 ${
                      i <= rating
                        ? 'fill-[#f5a623] text-[#f5a623]'
                        : 'fill-gray-200 text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={2}
              placeholder="Share your feedback on this learning module..."
              className="w-full px-3 py-2 text-xs rounded-md border border-gray-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-[#1a5799]"
            />
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-semibold rounded bg-[#1a5799] text-white hover:bg-[#14467c]"
            >
              Submit Review
            </button>
          </form>

          <div className="border-t border-gray-200 dark:border-neutral-700 pt-3 space-y-3">
            {course.reviews.length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                No written reviews yet. Be the first to share feedback.
              </p>
            ) : (
              course.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="p-3 rounded-lg border border-gray-100 dark:border-neutral-700"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-[#333] dark:text-white">
                      {rev.author}
                    </span>
                    <span className="text-[11px] text-gray-400">{rev.date}</span>
                  </div>
                  <div className="flex items-center gap-0.5 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i <= rev.rating
                            ? 'fill-[#f5a623] text-[#f5a623]'
                            : 'fill-gray-200 text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-300">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
