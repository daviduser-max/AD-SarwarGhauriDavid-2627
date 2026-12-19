import { useState, useEffect } from "react";
import { getCourses, getEnrollments } from "./api";
import Header from "./Header";
import LevelFilter from "./LevelFilter";
import CourseList from "./CourseList";
import EnrollmentList from "./EnrollmentList";
import Footer from "./Footer";

function App() {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedLevel, setSelectedLevel] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const coursesData = await getCourses();
        const allEnrollments = [];
        for (const course of coursesData) {
          const courseEnrollments = await getEnrollments(course.id);
          if (courseEnrollments) {
            for (const enrollment of courseEnrollments) {
              allEnrollments.push({ ...enrollment, courseName: course.name });
            }
          }
        }
        setCourses(coursesData);
        setEnrollments(allEnrollments);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const visibleCourses = selectedLevel
    ? courses.filter((course) => course.level === selectedLevel)
    : courses;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="max-w-4xl w-full mx-auto p-6 flex-1">
          <p className="text-gray-600">Bezig met laden...</p>
        </main>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="max-w-4xl w-full mx-auto p-6 flex-1">
          <p className="text-red-600">Er ging iets mis: {error}</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <main className="max-w-4xl w-full mx-auto p-6 flex-1 space-y-8">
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
          <LevelFilter
            selectedLevel={selectedLevel}
            onSelectLevel={setSelectedLevel}
          />
          <CourseList courses={visibleCourses} />
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Recente inschrijvingen
          </h2>
          <EnrollmentList enrollments={enrollments} />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
