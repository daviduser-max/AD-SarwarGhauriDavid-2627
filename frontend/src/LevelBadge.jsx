function LevelBadge({ level }) {
  let colorClass = "bg-white/90 text-teal-800 ring-1 ring-teal-300/70";
  let dotClass = "bg-teal-500";
  if (level === "Beginner") {
    colorClass = "bg-white/90 text-emerald-800 ring-1 ring-emerald-300/70";
    dotClass = "bg-emerald-500";
  } else if (level === "Intermediate") {
    colorClass = "bg-white/90 text-orange-800 ring-1 ring-orange-300/70";
    dotClass = "bg-orange-500";
  } else if (level === "Advanced") {
    colorClass = "bg-white/90 text-rose-800 ring-1 ring-rose-300/70";
    dotClass = "bg-rose-500";
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${colorClass}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
      {level}
    </span>
  );
}

export default LevelBadge;
