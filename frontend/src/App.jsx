import { useState } from "react";
import Header from "./Header";
import LevelFilter from "./LevelFilter";
import CourseList from "./CourseList";
import EnrollmentList from "./EnrollmentList";
import Footer from "./Footer";

const courses = [
  {
    id: 1,
    name: "C# voor beginners",
    level: "Beginner",
    startDate: "2026-12-16",
    capacity: 15,
  },
  {
    id: 2,
    name: "Webdevelopment met React",
    level: "Intermediate",
    startDate: "2026-12-23",
    capacity: 12,
  },
  {
    id: 3,
    name: "Cloud & DevOps",
    level: "Advanced",
    startDate: "2026-12-30",
    capacity: 10,
  },
  {
    id: 4,
    name: "Databanken in de praktijk",
    level: "Beginner",
    startDate: "2027-01-06",
    capacity: 2,
  },
];

const enrollments = [
  {
    id: 1,
    participantName: "Anke Peeters",
    courseName: "C# voor beginners",
    enrolledAt: "2026-12-09",
  },
  {
    id: 2,
    participantName: "Youssef El Amrani",
    courseName: "C# voor beginners",
    enrolledAt: "2026-12-09",
  },
  {
    id: 3,
    participantName: "Marie Claes",
    courseName: "Databanken in de praktijk",
    enrolledAt: "2026-12-09",
  },
  {
    id: 4,
    participantName: "Tom Willems",
    courseName: "Databanken in de praktijk",
    enrolledAt: "2026-12-09",
  },
];

function App() {
  const [selectedLevel, setSelectedLevel] = useState(null);

  const visibleCourses = selectedLevel
    ? courses.filter((course) => course.level === selectedLevel)
    : courses;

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
