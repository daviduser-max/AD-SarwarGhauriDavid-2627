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

  if (loading) return <p className="text-stone-500">Bezig met laden...</p>;
  if (error) {
    return (
      <p className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-2xl text-sm">
        Er ging iets mis: {error}
      </p>
    );
  }
  if (!course) {
    return (
      <div className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-sm space-y-3">
        <p className="text-stone-700">Deze cursus bestaat niet.</p>
        <button
          onClick={() => navigate("/")}
          className="text-sm font-medium text-teal-700 hover:text-teal-800 transition cursor-pointer"
        >
          ← Terug naar het overzicht
        </button>
      </div>
    );
  }

  const enrolledCount = course.enrollments.length;
  const availableSpots = course.capacity - enrolledCount;
  const isFull = availableSpots <= 0;
  const fillPercent = Math.min(
    100,
    Math.round((enrolledCount / course.capacity) * 100)
  );

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate("/")}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 hover:text-stone-900 bg-white border border-stone-200 px-3.5 py-1.5 rounded-xl shadow-xs hover:bg-stone-50 transition cursor-pointer"
      >
        ← Terug naar het overzicht
      </button>

      <div className="bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-3xl overflow-hidden shadow-sm">
        <div
          className="relative overflow-hidden bg-cover bg-center text-white p-5 sm:p-8"
          style={{ backgroundImage: "url('/academy-bg.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-teal-950/85 via-teal-900/75 to-emerald-950/80 pointer-events-none" />
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-orange-400/20 blur-2xl pointer-events-none" />
          <div className="relative flex flex-wrap items-start justify-between gap-3">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight break-words min-w-0">
              {course.name}
            </h2>
            <div className="flex items-center gap-2">
              <LevelBadge level={course.level} />
              {isFull && (
                <span className="inline-flex items-center gap-1.5 bg-orange-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                  Volzet
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-stone-200/70">
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                Startdatum
              </p>
              <p className="font-display text-lg font-bold text-stone-900 mt-1">
                {course.startDate.slice(0, 10)}
              </p>
            </div>
            <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-stone-200/70">
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                Ingeschreven
              </p>
              <p className="font-display text-lg font-bold text-stone-900 mt-1">
                {enrolledCount} / {course.capacity}
              </p>
            </div>
            <div className="bg-[#FAF8F5] rounded-2xl p-4 border border-stone-200/70">
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                Vrije plaatsen
              </p>
              <p
                className={`font-display text-lg font-bold mt-1 ${
                  isFull ? "text-rose-600" : "text-emerald-700"
                }`}
              >
                {availableSpots}
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-stone-500">
              <span>Bezetting</span>
              <span>{fillPercent}%</span>
            </div>
            <div className="w-full bg-stone-100 rounded-full h-2.5 overflow-hidden">
              <div
                className={`h-2.5 rounded-full transition-all ${
                  isFull
                    ? "bg-rose-500"
                    : "bg-gradient-to-r from-teal-600 to-emerald-500"
                }`}
                style={{ width: `${fillPercent}%` }}
              />
            </div>
          </div>

          {isLoggedIn && (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-4 border-t border-stone-100">
              <Link
                to={`/courses/${course.id}/edit`}
                className="w-full sm:w-auto text-center bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm px-4 py-2.5 sm:py-2 rounded-xl shadow-xs transition"
              >
                Cursus bewerken
              </Link>
              <button
                onClick={handleDeleteCourse}
                disabled={deleting}
                className="w-full sm:w-auto text-center bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold text-sm px-4 py-2.5 sm:py-2 rounded-xl transition cursor-pointer disabled:opacity-50"
              >
                {deleting ? "Bezig met verwijderen..." : "Cursus verwijderen"}
              </button>
            </div>
          )}
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <h3 className="font-display text-xl font-bold tracking-tight text-stone-900">
            Ingeschreven deelnemers
          </h3>
          <span className="bg-teal-700 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">
            {enrolledCount}
          </span>
        </div>
        {actionError && (
          <p className="bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-sm">
            {actionError}
          </p>
        )}
        <EnrollmentList
          enrollments={course.enrollments}
          onRemove={handleRemoveEnrollment}
        />
      </section>
    </div>
  );
}

export default CourseDetailPage;
