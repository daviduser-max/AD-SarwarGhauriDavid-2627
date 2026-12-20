import { useState, useEffect } from "react";
import { getCourses, getEnrollments } from "./api";
import EnrollmentList from "./EnrollmentList";

function EnrollmentsPage() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

      <EnrollmentList enrollments={enrollments} />
    </section>
  );
}

export default EnrollmentsPage;
