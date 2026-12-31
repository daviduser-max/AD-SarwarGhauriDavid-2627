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

  if (loading) return <p className="text-stone-500">Bezig met laden...</p>;
  if (error) {
    return (
      <p className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-2xl text-sm">
        Er ging iets mis: {error}
      </p>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
            Alle inschrijvingen
          </h2>
          <p className="text-sm text-stone-500 mt-0.5">
            Overzicht van alle deelnemers per cursus.
          </p>
        </div>
        <span className="inline-flex items-center bg-teal-700 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-xs">
          {enrollments.length}{" "}
          {enrollments.length === 1 ? "inschrijving" : "inschrijvingen"}
        </span>
      </div>

      {actionError && (
        <p className="bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-sm">
          {actionError}
        </p>
      )}

      <EnrollmentList
        enrollments={enrollments}
        onRemove={handleRemoveEnrollment}
      />
    </section>
  );
}

export default EnrollmentsPage;
