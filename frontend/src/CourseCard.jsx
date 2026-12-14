import LevelBadge from "./LevelBadge";

function CourseCard({ name, level, startDate, capacity }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white">
      <div className="flex items-center justify-between gap-2 mb-2">
        <h2 className="text-lg font-bold text-gray-900">{name}</h2>
        <LevelBadge level={level} />
      </div>
      <p className="text-sm text-gray-600">Startdatum: {startDate}</p>
      <p className="text-sm text-gray-600">Capaciteit: {capacity} plaatsen</p>
    </div>
  );
}

export default CourseCard;
