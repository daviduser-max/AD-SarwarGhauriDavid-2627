import { useState } from "react";
import { useNavigate } from "react-router";
import { createCourse } from "./api";
import { useAuth } from "./AuthContext";
import { levels } from "./levels";

function AddCoursePage() {
  const [name, setName] = useState("");
  const [capacity, setCapacity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const { token } = useAuth();
  const navigate = useNavigate();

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
      const created = await createCourse(
        {
          name: name.trim(),
          capacity: capacityNumber,
          startDate,
          level,
        },
        token
      );
      navigate(`/courses/${created.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-3xl p-5 sm:p-8 shadow-lg shadow-stone-900/5 space-y-5"
    >
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-stone-900">
          Cursus toevoegen
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Vul de gegevens van de nieuwe opleiding in.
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

      <button
        type="submit"
        disabled={saving}
        className="w-full bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer disabled:opacity-50"
      >
        {saving ? "Bezig met opslaan..." : "Opslaan"}
      </button>
    </form>
  );
}

export default AddCoursePage;
