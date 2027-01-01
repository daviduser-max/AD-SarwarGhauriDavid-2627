import CourseCard from "./CourseCard";

function CourseList({ courses }) {
  if (courses.length === 0) {
    return (
      <p className="bg-white border border-dashed border-stone-300 rounded-3xl p-12 text-center text-stone-500 text-sm">
        Geen cursussen gevonden.
      </p>
    );
  }

  return (
    <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          id={course.id}
          name={course.name}
          level={course.level}
          startDate={course.startDate}
          capacity={course.capacity}
          enrollmentCount={course.enrollmentCount}
        />
      ))}
    </div>
  );
}

export default CourseList;
