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

  if (loading) return <p className="text-gray-600">Bezig met laden...</p>;
  if (loadError) {
    return <p className="text-red-600">Er ging iets mis: {loadError}</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold text-gray-900">Nieuwe inschrijving</h1>

      <div>
        <label htmlFor="courseId" className="block font-medium">
          Cursus
        </label>
        <select
          id="courseId"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          className="border rounded p-2 w-full bg-white"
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
        <label htmlFor="participantName" className="block font-medium">
          Naam deelnemer
        </label>
        <input
          id="participantName"
          value={participantName}
          onChange={(e) => setParticipantName(e.target.value)}
          className="border rounded p-2 w-full"
        />
      </div>

      {error && <p className="text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {saving ? "Bezig met opslaan..." : "Inschrijven"}
      </button>
    </form>
  );
}

export default NewEnrollmentPage;
