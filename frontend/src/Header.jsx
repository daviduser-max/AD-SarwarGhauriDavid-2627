import { Link } from "react-router";
import NavBar from "./NavBar";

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
        <NavBar />
      </div>
    </header>
  );
}

export default Header;
