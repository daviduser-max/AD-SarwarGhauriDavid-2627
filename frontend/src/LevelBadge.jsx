function LevelBadge({ level }) {
  let colorClass = "bg-blue-100 text-blue-800";
  if (level === "Beginner") {
    colorClass = "bg-green-100 text-green-800";
  } else if (level === "Intermediate") {
    colorClass = "bg-yellow-100 text-yellow-800";
  } else if (level === "Advanced") {
    colorClass = "bg-purple-100 text-purple-800";
  }

  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded ${colorClass}`}>
      {level}
    </span>
  );
}

export default LevelBadge;
