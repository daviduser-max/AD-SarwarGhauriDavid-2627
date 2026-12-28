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

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Zoek op cursusnaam..."
        className="border rounded p-2 w-full max-w-sm bg-white"
      />

      <LevelFilter
        selectedLevel={selectedLevel}
        onSelectLevel={setSelectedLevel}
      />

      <CourseList courses={visibleCourses} />
    </section>
  );
}

export default CourseListPage;
