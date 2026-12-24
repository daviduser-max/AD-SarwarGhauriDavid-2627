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
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <h1 className="text-2xl font-bold text-gray-900">Cursus toevoegen</h1>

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

      <button
        type="submit"
        disabled={saving}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {saving ? "Bezig met opslaan..." : "Opslaan"}
      </button>
    </form>
  );
}

export default AddCoursePage;
