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

  return (
    <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white flex items-center justify-between gap-4">
      <div>
        <h3 className="font-semibold text-gray-900">{participantName}</h3>
        {courseName && (
          <p className="text-sm text-gray-600">
            Cursus:{" "}
            <Link
              to={`/courses/${courseId}`}
              className="text-blue-600 hover:underline"
            >
              {courseName}
            </Link>
          </p>
        )}
      </div>
      <div className="text-right space-y-1">
        <p className="text-xs text-gray-500">
          Ingeschreven op: {enrolledAt.slice(0, 10)}
        </p>
        {isLoggedIn && onRemove && (
          <button
            onClick={() => onRemove(id, courseId)}
            className="text-sm text-red-600 hover:underline"
          >
            Verwijder
          </button>
        )}
      </div>
    </div>
  );
}

export default EnrollmentCard;
