import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EXPLORE_CATEGORIES } from '../data/mockData';
import { useLMS } from '../context/LMSContext';
import { Course } from '../types';
import { CourseCard } from '../components/CourseCard';
import { ReviewModal } from '../components/ReviewModal';

export const ExplorePage: React.FC = () => {
  const { courses, requestCourse } = useLMS();
  const [catPage, setCatPage] = useState(0);
  const [reviewCourse, setReviewCourse] = useState<Course | null>(null);

  const visibleCategories = EXPLORE_CATEGORIES.slice(catPage, catPage + 6);
  const trending = courses.filter((c) => c.trending);
  const topRated = [...courses].sort((a, b) => b.rating - a.rating).slice(0, 6);
  const newAdditions = courses.filter((c) => c.isNew);

  return (
    <div className="space-y-5">
      {/* Categorization 2x3 Carousel */}
      <section className="lxp-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-[18px] font-bold text-[#333] dark:text-white">
            Categorization
          </h1>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={catPage === 0}
              onClick={() => setCatPage((p) => Math.max(0, p - 2))}
              className="w-8 h-8 rounded-full border border-gray-300 dark:border-neutral-600 flex items-center justify-center disabled:opacity-30 hover:bg-gray-100 dark:hover:bg-[#333]"
              aria-label="Previous categories"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={catPage + 6 >= EXPLORE_CATEGORIES.length}
              onClick={() =>
                setCatPage((p) => Math.min(EXPLORE_CATEGORIES.length - 6, p + 2))
              }
              className="w-8 h-8 rounded-full border border-gray-300 dark:border-neutral-600 flex items-center justify-center disabled:opacity-30 hover:bg-gray-100 dark:hover:bg-[#333]"
              aria-label="Next categories"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleCategories.map((cat) => (
            <Link
              key={cat.name}
              to={`/coursecatalogue?category=${encodeURIComponent(cat.name)}`}
              className="group relative h-[128px] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 flex flex-col justify-end p-4 text-white"
                style={{
                  background: `linear-gradient(135deg, ${cat.color}CC 0%, rgba(0,0,0,0.68) 100%)`,
                }}
              >
                <div className="text-[15px] font-bold leading-tight">{cat.name}</div>
                <div className="text-[11.5px] opacity-90 mt-0.5">{cat.count} Courses</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Courses */}
      <section className="lxp-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-bold text-[#333] dark:text-white">
            Trending Courses
          </h2>
          <Link to="/coursecatalogue" className="text-xs font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline">
            View All
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-3 lxp-scrollbar">
          {trending.map((c) => (
            <div key={c.id} className="w-[235px] shrink-0">
              <CourseCard
                course={c}
                variant="catalog"
                onRequest={requestCourse}
                onOpenReviews={setReviewCourse}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Top Rated Courses */}
      <section className="lxp-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[16px] font-bold text-[#333] dark:text-white">
            Top Rated Courses
          </h2>
          <Link to="/coursecatalogue" className="text-xs font-semibold text-[#1a5799] dark:text-[#3ea6ff] hover:underline">
            View All
          </Link>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-3 lxp-scrollbar">
          {topRated.map((c) => (
            <div key={c.id} className="w-[235px] shrink-0">
              <CourseCard
                course={c}
                variant="catalog"
                onRequest={requestCourse}
                onOpenReviews={setReviewCourse}
              />
            </div>
          ))}
        </div>
      </section>

      {/* New Additions */}
      <section className="lxp-card p-5">
        <h2 className="text-[16px] font-bold text-[#333] dark:text-white mb-3">
          New Additions
        </h2>
        {newAdditions.length === 0 ? (
          <div className="py-10 text-center text-sm text-gray-500">No Records Found</div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-3 lxp-scrollbar">
            {newAdditions.map((c) => (
              <div key={c.id} className="w-[235px] shrink-0">
                <CourseCard
                  course={c}
                  variant="catalog"
                  onRequest={requestCourse}
                  onOpenReviews={setReviewCourse}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      <ReviewModal course={reviewCourse} onClose={() => setReviewCourse(null)} />
    </div>
  );
};
