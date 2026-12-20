import { useState } from "react";
import { Link } from "react-router";
import LevelBadge from "./LevelBadge";

function CourseCard({ id, name, level, startDate, capacity }) {
  const [saved, setSaved] = useState(false);

  return (
    <div
      className={`border border-gray-200 rounded-lg p-4 shadow-sm ${
        saved ? "bg-blue-50" : "bg-white"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <h2 className="text-lg font-bold text-gray-900">
          <Link to={`/courses/${id}`} className="hover:underline">
            {name}
          </Link>
        </h2>
        <LevelBadge level={level} />
      </div>
      <p className="text-sm text-gray-600">Startdatum: {startDate.slice(0, 10)}</p>
      <p className="text-sm text-gray-600">Capaciteit: {capacity} plaatsen</p>
      {saved && (
        <span className="inline-block mt-2 text-xs font-semibold px-2 py-0.5 rounded bg-blue-600 text-white">
          Bewaard
        </span>
      )}
      <div className="flex items-center gap-4 mt-3">
        <button
          onClick={() => setSaved(!saved)}
          className="text-sm text-blue-600 hover:underline"
        >
          {saved ? "Verwijder uit bewaard" : "Bewaar cursus"}
        </button>
        <Link
          to={`/courses/${id}`}
          className="text-sm text-blue-600 hover:underline"
        >
          Bekijk details →
        </Link>
      </div>
    </div>
  );
}

export default CourseCard;
