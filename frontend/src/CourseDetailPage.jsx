import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { getCourse, deleteCourse, deleteEnrollment } from "./api";
import { useAuth } from "./AuthContext";
import LevelBadge from "./LevelBadge";
import EnrollmentList from "./EnrollmentList";

function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, isLoggedIn } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function loadCourse() {
      setLoading(true);
      setError(null);
      setActionError(null);
      try {
        const data = await getCourse(id);
        setCourse(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCourse();
  }, [id]);

  async function handleDeleteCourse() {
    setActionError(null);
    setDeleting(true);
    try {
      await deleteCourse(course.id, token);
      navigate("/");
    } catch (err) {
      setActionError(err.message);
      setDeleting(false);
    }
  }

  async function handleRemoveEnrollment(enrollmentId) {
    setActionError(null);
    try {
      await deleteEnrollment(course.id, enrollmentId, token);
      setCourse({
        ...course,
        enrollments: course.enrollments.filter((e) => e.id !== enrollmentId),
      });
    } catch (err) {
      setActionError(err.message);
    }
  }

  if (loading) return <p className="text-gray-600">Bezig met laden...</p>;
  if (error) return <p className="text-red-600">Er ging iets mis: {error}</p>;
  if (!course) {
    return (
      <div className="space-y-3">
        <p className="text-gray-700">Deze cursus bestaat niet.</p>
        <button
          onClick={() => navigate("/")}
          className="text-blue-600 hover:underline"
        >
          Terug naar het overzicht
        </button>
      </div>
    );
  }

  const enrolledCount = course.enrollments.length;
  const availableSpots = course.capacity - enrolledCount;
  const isFull = availableSpots <= 0;

  return (
    <div className="space-y-6">
      <div className="border border-gray-200 rounded-lg p-6 shadow-sm bg-white space-y-2">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-2xl font-bold text-gray-900">{course.name}</h2>
          <div className="flex items-center gap-2">
            <LevelBadge level={course.level} />
            {isFull && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-red-100 text-red-800">
                Volzet
              </span>
            )}
          </div>
        </div>
        <p className="text-sm text-gray-600">
          Startdatum: {course.startDate.slice(0, 10)}
        </p>
        <p className="text-sm text-gray-600">
          Capaciteit: {enrolledCount} / {course.capacity} ingeschreven (
          {availableSpots} vrije plaatsen)
        </p>
        {isLoggedIn && (
          <div className="flex items-center gap-3 pt-2">
            <Link
              to={`/courses/${course.id}/edit`}
              className="bg-blue-600 text-white text-sm px-3 py-1.5 rounded"
            >
              Cursus bewerken
            </Link>
            <button
              onClick={handleDeleteCourse}
              disabled={deleting}
              className="bg-red-600 text-white text-sm px-3 py-1.5 rounded disabled:opacity-50"
            >
              {deleting ? "Bezig met verwijderen..." : "Cursus verwijderen"}
            </button>
          </div>
        )}
      </div>

      <section className="space-y-3">
        <h3 className="text-xl font-semibold text-gray-800">
          Ingeschreven deelnemers
        </h3>
        {actionError && <p className="text-red-600">{actionError}</p>}
        <EnrollmentList
          enrollments={course.enrollments}
          onRemove={handleRemoveEnrollment}
        />
      </section>

      <button
        onClick={() => navigate("/")}
        className="text-blue-600 hover:underline"
      >
        Terug naar het overzicht
      </button>
    </div>
  );
}

export default CourseDetailPage;
