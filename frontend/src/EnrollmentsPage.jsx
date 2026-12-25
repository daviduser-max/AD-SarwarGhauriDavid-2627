import { useState, useEffect } from "react";
import { getCourses, getEnrollments, deleteEnrollment } from "./api";
import { useAuth } from "./AuthContext";
import EnrollmentList from "./EnrollmentList";

function EnrollmentsPage() {
  const { token } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);

  useEffect(() => {
    async function loadEnrollments() {
      try {
        const courses = await getCourses();
        const allEnrollments = [];
        for (const course of courses) {
          const courseEnrollments = await getEnrollments(course.id);
          if (courseEnrollments) {
            for (const enrollment of courseEnrollments) {
              allEnrollments.push({ ...enrollment, courseName: course.name });
            }
          }
        }
        setEnrollments(allEnrollments);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadEnrollments();
  }, []);

  async function handleRemoveEnrollment(enrollmentId, courseId) {
    setActionError(null);
    try {
      await deleteEnrollment(courseId, enrollmentId, token);
      setEnrollments(enrollments.filter((e) => e.id !== enrollmentId));
    } catch (err) {
      setActionError(err.message);
    }
  }

  if (loading) return <p className="text-gray-600">Bezig met laden...</p>;
  if (error) return <p className="text-red-600">Er ging iets mis: {error}</p>;

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Alle inschrijvingen
        </h2>
        <p className="text-sm text-gray-600">
          {enrollments.length}{" "}
          {enrollments.length === 1 ? "inschrijving" : "inschrijvingen"}
        </p>
      </div>

      {actionError && <p className="text-red-600">{actionError}</p>}

      <EnrollmentList
        enrollments={enrollments}
        onRemove={handleRemoveEnrollment}
      />
    </section>
  );
}

export default EnrollmentsPage;
