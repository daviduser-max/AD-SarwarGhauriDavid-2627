const levels = ["Beginner", "Intermediate", "Advanced"];

function LevelFilter({ selectedLevel, onSelectLevel }) {
  function buttonClass(level) {
    return level === selectedLevel
      ? "px-3 py-1 rounded bg-blue-600 text-white"
      : "px-3 py-1 rounded bg-gray-200 text-gray-800";
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={() => onSelectLevel(null)} className={buttonClass(null)}>
        Alle
      </button>
      {levels.map((level) => (
        <button
          key={level}
          onClick={() => onSelectLevel(level)}
          className={buttonClass(level)}
        >
          {level}
        </button>
      ))}
    </div>
  );
}

export default LevelFilter;
