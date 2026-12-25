import EnrollmentCard from "./EnrollmentCard";

function EnrollmentList({ enrollments, onRemove }) {
  if (enrollments.length === 0) {
    return <p className="text-gray-600">Nog geen inschrijvingen.</p>;
  }

  return (
    <div className="space-y-3">
      {enrollments.map((enrollment) => (
        <EnrollmentCard
          key={enrollment.id}
          id={enrollment.id}
          participantName={enrollment.participantName}
          courseId={enrollment.courseId}
          courseName={enrollment.courseName}
          enrolledAt={enrollment.enrolledAt}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
}

export default EnrollmentList;
