import { Link } from "react-router";

function EnrollmentCard({ participantName, courseId, courseName, enrolledAt }) {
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
      <p className="text-xs text-gray-500">
        Ingeschreven op: {enrolledAt.slice(0, 10)}
      </p>
    </div>
  );
}

export default EnrollmentCard;
