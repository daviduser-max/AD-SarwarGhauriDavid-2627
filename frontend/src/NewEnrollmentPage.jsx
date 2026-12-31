import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { getCourses, addEnrollment } from "./api";
import { useAuth } from "./AuthContext";

function NewEnrollmentPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [courseId, setCourseId] = useState("");
  const [participantName, setParticipantName] = useState("");
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (err) {
        setLoadError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCourses();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    if (courseId === "") {
      setError("Kies een cursus.");
      return;
    }

    if (participantName.trim() === "") {
      setError("Vul de naam van de deelnemer in.");
      return;
    }

    setError(null);
    setSaving(true);
    try {
      await addEnrollment(Number(courseId), participantName.trim(), token);
      navigate(`/courses/${courseId}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-stone-500">Bezig met laden...</p>;
  if (loadError) {
    return (
      <p className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-2xl text-sm">
        Er ging iets mis: {loadError}
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-3xl p-5 sm:p-8 shadow-lg shadow-stone-900/5 space-y-5"
    >
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-stone-900">
          Nieuwe inschrijving
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Schrijf een deelnemer in voor een beschikbare cursus.
        </p>
      </div>

      <div>
        <label
          htmlFor="courseId"
          className="block text-sm font-medium text-stone-700 mb-1.5"
        >
          Cursus
        </label>
        <select
          id="courseId"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          className="border border-stone-200 rounded-xl px-3.5 py-2.5 w-full bg-stone-50 focus:bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition"
        >
          <option value="">-- Kies een cursus --</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.name} ({course.level})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="participantName"
          className="block text-sm font-medium text-stone-700 mb-1.5"
        >
          Naam deelnemer
        </label>
        <input
          id="participantName"
          value={participantName}
          onChange={(e) => setParticipantName(e.target.value)}
          className="border border-stone-200 rounded-xl px-3.5 py-2.5 w-full bg-stone-50 focus:bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition"
        />
      </div>

      {error && (
        <p className="bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-sm">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm shadow-orange-500/20 transition cursor-pointer disabled:opacity-50"
      >
        {saving ? "Bezig met opslaan..." : "Inschrijven"}
      </button>
    </form>
  );
}

export default NewEnrollmentPage;
