import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getCourses } from "./api";
import { useAuth } from "./AuthContext";
import LevelFilter from "./LevelFilter";
import CourseList from "./CourseList";

function CourseListPage() {
  const { isLoggedIn } = useAuth();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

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
    if (onlyAvailable && course.enrollmentCount >= course.capacity) {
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

  if (loading) return <p className="text-stone-500">Bezig met laden...</p>;
  if (error) {
    return (
      <p className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-2xl text-sm">
        Er ging iets mis: {error}
      </p>
    );
  }

  return (
    <section className="space-y-6">
      <div className="grid gap-4 lg:grid-cols-3">
        <div
          className="lg:col-span-2 relative overflow-hidden bg-cover bg-center text-white rounded-3xl p-5 sm:p-8 shadow-lg shadow-teal-900/15 flex flex-col justify-between gap-4"
          style={{ backgroundImage: "url('/academy-bg.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-teal-950/85 via-teal-900/75 to-emerald-950/80 pointer-events-none" />
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-orange-400/20 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 left-12 w-56 h-56 rounded-full bg-emerald-300/15 blur-2xl pointer-events-none" />
          <div className="relative space-y-3">
            <span className="inline-block bg-white/15 backdrop-blur-xs text-amber-200 text-xs font-semibold px-3 py-1 rounded-full">
              Opleidingscentrum · 2026
            </span>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              Ontdek jouw volgende opleiding
            </h1>
            <p className="text-sm text-teal-100/95 max-w-lg">
              Bekijk het volledige cursusaanbod, filter op niveau of zoek
              meteen naar een onderwerp dat bij je past.
            </p>
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Actueel aanbod
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
          </div>
          <div>
            <p className="font-display text-4xl font-extrabold text-stone-900 leading-none">
              {visibleCourses.length}
            </p>
            <p className="text-sm text-stone-500 mt-1.5">
              {visibleCourses.length === 1
                ? "cursus gevonden"
                : "cursussen gevonden"}
              {visibleCourses.length !== courses.length &&
                ` (van ${courses.length} totaal)`}
            </p>
          </div>
          {isLoggedIn ? (
            <Link
              to="/courses/new"
              className="w-full text-center px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-sm shadow-orange-500/20 transition"
            >
              + Nieuwe cursus
            </Link>
          ) : (
            <Link
              to="/enrollments"
              className="w-full text-center px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-sm transition"
            >
              Bekijk inschrijvingen →
            </Link>
          )}
        </div>
      </div>

      <div className="bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-2xl p-4 shadow-sm space-y-3.5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative w-full sm:flex-1">
            <svg
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
              />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Zoek op cursusnaam..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-stone-200 bg-stone-50 focus:bg-white text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition"
            />
          </div>
          <select
            aria-label="Sorteer cursussen"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full sm:w-56 px-3.5 py-2.5 text-sm rounded-xl border border-stone-200 bg-stone-50 focus:bg-white text-stone-700 font-medium focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition"
          >
            <option value="default">Standaard volgorde</option>
            <option value="startDate-asc">Startdatum (oplopend)</option>
            <option value="startDate-desc">Startdatum (aflopend)</option>
            <option value="name-asc">Naam (A-Z)</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <LevelFilter
            selectedLevel={selectedLevel}
            onSelectLevel={setSelectedLevel}
          />
          <label className="inline-flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer select-none bg-stone-100 hover:bg-stone-200/80 px-3.5 py-2 sm:py-1.5 rounded-full transition">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="accent-teal-700 w-3.5 h-3.5 cursor-pointer"
            />
            Alleen met vrije plaatsen
          </label>
        </div>
      </div>

      <CourseList courses={sortedCourses} />
    </section>
  );
}

export default CourseListPage;
