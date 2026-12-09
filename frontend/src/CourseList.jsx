import CourseCard from "./CourseCard";

function CourseList() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">
        Beschikbare cursussen
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        <CourseCard
          name="C# voor beginners"
          level="Beginner"
          startDate="2026-12-16"
          capacity={15}
        />
        <CourseCard
          name="Webdevelopment met React"
          level="Intermediate"
          startDate="2026-12-23"
          capacity={12}
        />
        <CourseCard
          name="Cloud & DevOps"
          level="Advanced"
          startDate="2026-12-30"
          capacity={10}
        />
        <CourseCard
          name="Databanken in de praktijk"
          level="Beginner"
          startDate="2027-01-06"
          capacity={2}
        />
      </div>
    </section>
  );
}

export default CourseList;
