import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getCourse, updateCourse } from "./api";
import { useAuth } from "./AuthContext";
import { levels } from "./levels";

function EditCoursePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadCourse() {
      setLoading(true);
      setLoadError(null);
      setNotFound(false);
      try {
        const data = await getCourse(id);
        if (!data) {
          setNotFound(true);
        } else {
          setName(data.name);
          setCapacity(String(data.capacity));
          setStartDate(data.startDate.slice(0, 10));
          setLevel(data.level);
        }
      } catch (err) {
        setLoadError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCourse();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();

    const capacityNumber = Number(capacity);

    if (name.trim() === "") {
      setError("Een cursusnaam is verplicht.");
      return;
    }

    if (!Number.isInteger(capacityNumber) || capacityNumber < 1) {
      setError("De capaciteit moet een geheel getal groter dan 0 zijn.");
      return;
    }

    if (startDate === "") {
      setError("Kies een startdatum.");
      return;
    }

    setError(null);
    setSaving(true);
    try {
      await updateCourse(
        id,
        {
          name: name.trim(),
          capacity: capacityNumber,
          startDate,
          level,
        },
        token
      );
      navigate(`/courses/${id}`);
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
  if (notFound) {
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

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold text-gray-900">Cursus bewerken</h1>

      <div>
        <label htmlFor="name" className="block font-medium">
          Naam
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded p-2 w-full"
        />
      </div>

      <div>
        <label htmlFor="level" className="block font-medium">
          Niveau
        </label>
        <select
          id="level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="border rounded p-2 w-full bg-white"
        >
          {levels.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="startDate" className="block font-medium">
          Startdatum
        </label>
        <input
          id="startDate"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border rounded p-2 w-full"
        />
      </div>

      <div>
        <label htmlFor="capacity" className="block font-medium">
          Capaciteit
        </label>
        <input
          id="capacity"
          type="number"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          className="border rounded p-2 w-32"
        />
      </div>

      {error && <p className="text-red-600">{error}</p>}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {saving ? "Bezig met opslaan..." : "Wijzigingen opslaan"}
        </button>
        <button
          type="button"
          onClick={() => navigate(`/courses/${id}`)}
          className="text-gray-600 hover:underline"
        >
          Annuleren
        </button>
      </div>
    </form>
  );
}

export default EditCoursePage;
