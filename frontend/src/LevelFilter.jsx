import { levels } from "./levels";

function LevelFilter({ selectedLevel, onSelectLevel }) {
  function buttonClass(level) {
    return level === selectedLevel
      ? "px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-semibold bg-teal-700 text-white shadow-sm shadow-teal-700/20 transition cursor-pointer"
      : "px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-semibold bg-stone-100 text-stone-600 hover:bg-stone-200/80 hover:text-stone-900 transition cursor-pointer";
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
