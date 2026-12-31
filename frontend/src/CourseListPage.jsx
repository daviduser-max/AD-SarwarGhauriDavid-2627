import { useState, useEffect } from "react";
import { getCourses } from "./api";
import LevelFilter from "./LevelFilter";
import CourseList from "./CourseList";

function CourseListPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    async function loadCourses() {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadCourses();
  }, []);

  const visibleCourses = courses.filter((course) => {
    if (selectedLevel && course.level !== selectedLevel) {
      return false;
    }
    if (
      search.trim() !== "" &&
      !course.name.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const sortedCourses = [...visibleCourses].sort((a, b) => {
    if (sortBy === "startDate-asc") {
      return a.startDate.localeCompare(b.startDate);
    }
    if (sortBy === "startDate-desc") {
      return b.startDate.localeCompare(a.startDate);
    }
    if (sortBy === "name-asc") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  if (loading) return <p className="text-gray-600">Bezig met laden...</p>;
  if (error) return <p className="text-red-600">Er ging iets mis: {error}</p>;

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-gray-800">
          Beschikbare cursussen
        </h2>
        <p className="text-sm text-gray-600">
          {visibleCourses.length}{" "}
          {visibleCourses.length === 1 ? "cursus" : "cursussen"}
        </p>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Zoek op cursusnaam..."
          className="border rounded p-2 w-full sm:max-w-sm bg-white"
        />
        <select
          aria-label="Sorteer cursussen"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded p-2 bg-white"
        >
          <option value="default">Standaard volgorde</option>
          <option value="startDate-asc">Startdatum (oplopend)</option>
          <option value="startDate-desc">Startdatum (aflopend)</option>
          <option value="name-asc">Naam (A-Z)</option>
        </select>
      </div>

      <LevelFilter
        selectedLevel={selectedLevel}
        onSelectLevel={setSelectedLevel}
      />

      <CourseList courses={sortedCourses} />
    </section>
  );
}

export default CourseListPage;
