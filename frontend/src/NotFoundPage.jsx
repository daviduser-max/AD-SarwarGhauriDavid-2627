import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="max-w-md mx-auto bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-3xl p-6 sm:p-8 shadow-lg shadow-stone-900/5 text-center space-y-4">
      <p className="font-display text-5xl font-extrabold tracking-tight text-orange-500">
        404
      </p>
      <div className="space-y-1">
        <h1 className="font-display text-xl font-bold text-stone-900">
          Pagina niet gevonden
        </h1>
        <p className="text-sm text-stone-500">
          De pagina die je zoekt bestaat niet of werd verplaatst.
        </p>
      </div>
      <Link
        to="/"
        className="inline-block bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm transition"
      >
        Terug naar het overzicht
      </Link>
    </div>
  );
}

export default NotFoundPage;
