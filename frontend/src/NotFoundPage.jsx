import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="space-y-3">
      <h1 className="text-xl font-bold text-gray-900">Pagina niet gevonden</h1>
      <Link to="/" className="inline-block text-blue-600 hover:underline">
        Terug naar het overzicht
      </Link>
    </div>
  );
}

export default NotFoundPage;
