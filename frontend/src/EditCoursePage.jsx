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

  if (loading) return <p className="text-stone-500">Bezig met laden...</p>;
  if (loadError) {
    return (
      <p className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-2xl text-sm">
        Er ging iets mis: {loadError}
      </p>
    );
  }
  if (notFound) {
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

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-3xl p-5 sm:p-8 shadow-lg shadow-stone-900/5 space-y-5"
    >
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-stone-900">
          Cursus bewerken
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Pas de gegevens van deze opleiding aan.
        </p>
      </div>

      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-stone-700 mb-1.5"
        >
          Naam
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-stone-200 rounded-xl px-3.5 py-2.5 w-full bg-stone-50 focus:bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition"
        />
      </div>

      <div>
        <label
          htmlFor="level"
          className="block text-sm font-medium text-stone-700 mb-1.5"
        >
          Niveau
        </label>
        <select
          id="level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="border border-stone-200 rounded-xl px-3.5 py-2.5 w-full bg-stone-50 focus:bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition"
        >
          {levels.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="startDate"
          className="block text-sm font-medium text-stone-700 mb-1.5"
        >
          Startdatum
        </label>
        <input
          id="startDate"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="border border-stone-200 rounded-xl px-3.5 py-2.5 w-full bg-stone-50 focus:bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition"
        />
      </div>

      <div>
        <label
          htmlFor="capacity"
          className="block text-sm font-medium text-stone-700 mb-1.5"
        >
          Capaciteit
        </label>
        <input
          id="capacity"
          type="number"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
          className="border border-stone-200 rounded-xl px-3.5 py-2.5 w-full sm:w-36 bg-stone-50 focus:bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition"
        />
      </div>

      {error && (
        <p className="bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-sm">
          {error}
        </p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="w-full sm:w-auto bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer disabled:opacity-50"
        >
          {saving ? "Bezig met opslaan..." : "Wijzigingen opslaan"}
        </button>
        <button
          type="button"
          onClick={() => navigate(`/courses/${id}`)}
          className="w-full sm:w-auto text-sm font-medium text-stone-600 hover:text-stone-900 px-3 py-2 rounded-xl hover:bg-stone-100 transition cursor-pointer"
        >
          Annuleren
        </button>
      </div>
    </form>
  );
}

export default EditCoursePage;
