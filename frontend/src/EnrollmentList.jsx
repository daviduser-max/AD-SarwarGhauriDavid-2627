import EnrollmentCard from "./EnrollmentCard";

function EnrollmentList() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">
        Recente inschrijvingen
      </h2>
      <div className="space-y-3">
        <EnrollmentCard
          participantName="Anke Peeters"
          courseName="C# voor beginners"
          enrolledAt="2026-12-09"
        />
        <EnrollmentCard
          participantName="Youssef El Amrani"
          courseName="C# voor beginners"
          enrolledAt="2026-12-09"
        />
        <EnrollmentCard
          participantName="Marie Claes"
          courseName="Databanken in de praktijk"
          enrolledAt="2026-12-09"
        />
        <EnrollmentCard
          participantName="Tom Willems"
          courseName="Databanken in de praktijk"
          enrolledAt="2026-12-09"
        />
      </div>
    </section>
  );
}

export default EnrollmentList;
