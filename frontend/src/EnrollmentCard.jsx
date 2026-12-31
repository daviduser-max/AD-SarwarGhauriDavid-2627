import { Link } from "react-router";
import { useAuth } from "./AuthContext";

function EnrollmentCard({
  id,
  participantName,
  courseId,
  courseName,
  enrolledAt,
  onRemove,
}) {
  const { isLoggedIn } = useAuth();

  const initials = participantName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div className="bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-2xl p-4 shadow-sm hover:shadow-md hover:border-teal-200 transition flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-600 to-emerald-500 text-white font-bold text-sm flex items-center justify-center shrink-0">
          {initials}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-stone-900 break-words">
            {participantName}
          </h3>
          {courseName && (
            <Link
              to={`/courses/${courseId}`}
              className="inline-block mt-1 text-xs font-medium bg-teal-50 text-teal-800 hover:bg-teal-100 px-2.5 py-0.5 rounded-full transition"
            >
              {courseName}
            </Link>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t border-stone-100 sm:border-t-0">
        <span className="text-xs font-medium bg-stone-100 text-stone-600 px-2.5 py-1 rounded-lg">
          {enrolledAt.slice(0, 10)}
        </span>
        {isLoggedIn && onRemove && (
          <button
            onClick={() => onRemove(id, courseId)}
            className="text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-lg transition cursor-pointer"
          >
            Verwijder
          </button>
        )}
      </div>
    </div>
  );
}

export default EnrollmentCard;
