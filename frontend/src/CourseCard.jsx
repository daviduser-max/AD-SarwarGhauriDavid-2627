import { useState } from "react";
import LevelBadge from "./LevelBadge";

function CourseCard({ name, level, startDate, capacity }) {
  const [saved, setSaved] = useState(false);

  return (
    <div
      className={`border border-gray-200 rounded-lg p-4 shadow-sm ${
        saved ? "bg-blue-50" : "bg-white"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <h2 className="text-lg font-bold text-gray-900">{name}</h2>
        <LevelBadge level={level} />
      </div>
      <p className="text-sm text-gray-600">Startdatum: {startDate.slice(0, 10)}</p>
      <p className="text-sm text-gray-600">Capaciteit: {capacity} plaatsen</p>
      {saved && (
        <span className="inline-block mt-2 text-xs font-semibold px-2 py-0.5 rounded bg-blue-600 text-white">
          Bewaard
        </span>
      )}
      <button
        onClick={() => setSaved(!saved)}
        className="block mt-3 text-sm text-blue-600 hover:underline"
      >
        {saved ? "Verwijder uit bewaard" : "Bewaar cursus"}
      </button>
    </div>
  );
}

export default CourseCard;
