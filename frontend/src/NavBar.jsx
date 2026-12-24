import { Link } from "react-router";
import { useAuth } from "./AuthContext";

function NavBar() {
  const { isLoggedIn, username, logout } = useAuth();

  return (
    <nav className="flex flex-wrap items-center gap-4 mt-3 text-sm font-medium">
      <Link to="/" className="hover:underline">
        Cursussen
      </Link>
      <Link to="/enrollments" className="hover:underline">
        Inschrijvingen
      </Link>
      {isLoggedIn && (
        <>
          <Link to="/courses/new" className="hover:underline">
            Cursus toevoegen
          </Link>
          <Link to="/enrollments/new" className="hover:underline">
            Nieuwe inschrijving
          </Link>
        </>
      )}

      <div className="ml-auto flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <span>
              Ingelogd als <strong>{username}</strong>
            </span>
            <button onClick={logout} className="hover:underline">
              Uitloggen
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">
              Inloggen
            </Link>
            <Link to="/register" className="hover:underline">
              Registreren
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
