import { useState } from "react";
import { Link } from "react-router";
import LevelBadge from "./LevelBadge";

function CourseCard({
  id,
  name,
  level,
  startDate,
  capacity,
  enrollmentCount = 0,
}) {
  const [saved, setSaved] = useState(false);

  const availableSpots = capacity - enrollmentCount;
  const isFull = availableSpots <= 0;

  let bannerClass = "from-teal-50 to-cyan-100/70 border-teal-200/60";
  if (level === "Beginner") {
    bannerClass = "from-emerald-50 to-teal-100/70 border-emerald-200/60";
  } else if (level === "Intermediate") {
    bannerClass = "from-amber-50 to-orange-100/70 border-orange-200/60";
  } else if (level === "Advanced") {
    bannerClass = "from-rose-50 to-pink-100/70 border-rose-200/60";
  }

  return (
    <div
      className={`group rounded-3xl p-4 sm:p-5 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/5 flex flex-col justify-between ${
        saved
          ? "border-orange-300 bg-orange-50/60 shadow-md"
          : "border-stone-200/80 bg-white/95 backdrop-blur-xs shadow-sm hover:border-teal-300/70"
      }`}
    >
      <div>
        <div
          className={`rounded-2xl p-4 mb-4 bg-gradient-to-br border ${bannerClass} flex items-center justify-between gap-3`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <LevelBadge level={level} />
            {isFull && (
              <span className="inline-flex items-center text-xs font-semibold bg-rose-600 text-white px-2.5 py-1 rounded-full">
                Volzet
              </span>
            )}
          </div>
          <button
            onClick={() => setSaved(!saved)}
            aria-label={saved ? "Verwijder uit bewaard" : "Bewaar cursus"}
            title={saved ? "Verwijder uit bewaard" : "Bewaar cursus"}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition cursor-pointer ${
              saved
                ? "bg-orange-500 text-white shadow-sm"
                : "bg-white/90 text-stone-500 hover:text-orange-500 hover:bg-white"
            }`}
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4"
              fill={saved ? "currentColor" : "none"}
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
              />
            </svg>
          </button>
        </div>

        <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-stone-900 min-w-0 break-words">
          <Link
            to={`/courses/${id}`}
            className="hover:text-teal-700 transition"
          >
            {name}
          </Link>
        </h2>

        <div className="flex flex-wrap gap-2 mt-3.5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-stone-100 text-stone-700 px-2.5 py-1.5 rounded-lg">
            <svg
              aria-hidden="true"
              className="w-3.5 h-3.5 text-stone-500"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"
              />
            </svg>
            {startDate.slice(0, 10)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-stone-100 text-stone-700 px-2.5 py-1.5 rounded-lg">
            <svg
              aria-hidden="true"
              className="w-3.5 h-3.5 text-stone-500"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"
              />
            </svg>
            {enrollmentCount} / {capacity} plaatsen
          </span>
          <span
            className={`inline-flex items-center text-xs font-semibold px-2.5 py-1.5 rounded-lg ${
              isFull
                ? "bg-rose-50 text-rose-700"
                : "bg-emerald-50 text-emerald-700"
            }`}
          >
            {isFull ? "Volzet" : `${availableSpots} vrij`}
          </span>
          {saved && (
            <span className="inline-flex items-center text-xs font-semibold bg-orange-500 text-white px-2.5 py-1.5 rounded-lg">
              Bewaard
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-5 pt-4 border-t border-stone-100">
        <button
          onClick={() => setSaved(!saved)}
          className={`text-xs font-semibold transition cursor-pointer ${
            saved
              ? "text-orange-600 hover:text-orange-700"
              : "text-stone-500 hover:text-stone-800"
          }`}
        >
          {saved ? "Bewaard ★" : "Bewaar cursus"}
        </button>
        <Link
          to={`/courses/${id}`}
          className="inline-flex items-center gap-1 text-xs font-semibold px-3.5 py-2 rounded-xl bg-stone-100 text-stone-800 group-hover:bg-teal-700 group-hover:text-white transition"
        >
          Bekijk cursus →
        </Link>
      </div>
    </div>
  );
}

export default CourseCard;
