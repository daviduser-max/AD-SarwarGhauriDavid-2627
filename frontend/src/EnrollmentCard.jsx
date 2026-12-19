function EnrollmentCard({ participantName, courseName, enrolledAt }) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white flex items-center justify-between gap-4">
      <div>
        <h3 className="font-semibold text-gray-900">{participantName}</h3>
        <p className="text-sm text-gray-600">Cursus: {courseName}</p>
      </div>
      <p className="text-xs text-gray-500">Ingeschreven op: {enrolledAt.slice(0, 10)}</p>
    </div>
  );
}

export default EnrollmentCard;
