import CourseCard from "./CourseCard";

function CourseList({ courses }) {
  if (courses.length === 0) {
    return <p className="text-gray-600">Geen cursussen gevonden.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          id={course.id}
          name={course.name}
          level={course.level}
          startDate={course.startDate}
          capacity={course.capacity}
        />
      ))}
    </div>
  );
}

export default CourseList;
