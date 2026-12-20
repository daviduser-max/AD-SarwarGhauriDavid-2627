import { Link } from "react-router";

function Header() {
  return (
    <header className="bg-blue-600 text-white p-6 shadow">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="text-2xl font-bold hover:underline">
          Cursusbeheer
        </Link>
        <p className="text-blue-100">
          Opleidingscentrum — Overzicht van onze cursussen
        </p>
        <nav className="flex gap-4 mt-3 text-sm font-medium">
          <Link to="/" className="hover:underline">
            Cursussen
          </Link>
          <Link to="/enrollments" className="hover:underline">
            Inschrijvingen
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
