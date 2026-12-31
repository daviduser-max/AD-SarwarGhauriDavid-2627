import { Link } from "react-router";
import { useAuth } from "./AuthContext";

function NavBar({ mobile = false, onNavigate }) {
  const { isLoggedIn, username, logout } = useAuth();

  function handleLogout() {
    logout();
    if (onNavigate) onNavigate();
  }

  if (mobile) {
    return (
      <nav className="flex flex-col gap-3 text-sm font-medium">
        <div className="flex flex-col gap-1.5">
          <Link
            to="/"
            onClick={onNavigate}
            className="w-full px-3.5 py-2.5 rounded-xl text-stone-700 hover:text-stone-900 hover:bg-stone-100 transition"
          >
            Cursussen
          </Link>
          <Link
            to="/enrollments"
            onClick={onNavigate}
            className="w-full px-3.5 py-2.5 rounded-xl text-stone-700 hover:text-stone-900 hover:bg-stone-100 transition"
          >
            Inschrijvingen
          </Link>
          {isLoggedIn && (
            <>
              <Link
                to="/courses/new"
                onClick={onNavigate}
                className="w-full px-3.5 py-2.5 rounded-xl text-stone-700 hover:text-stone-900 hover:bg-stone-100 transition"
              >
                Cursus toevoegen
              </Link>
              <Link
                to="/enrollments/new"
                onClick={onNavigate}
                className="w-full px-3.5 py-2.5 rounded-xl text-stone-700 hover:text-stone-900 hover:bg-stone-100 transition"
              >
                Nieuwe inschrijving
              </Link>
            </>
          )}
        </div>

        <div className="pt-3 border-t border-stone-200/80 flex flex-col gap-2">
          {isLoggedIn ? (
            <>
              <span className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200/70 px-3 py-2 rounded-xl text-xs text-teal-900">
                <span className="w-6 h-6 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center uppercase">
                  {username.slice(0, 1)}
                </span>
                <span>
                  Ingelogd als <strong className="font-semibold">{username}</strong>
                </span>
              </span>
              <button
                onClick={handleLogout}
                className="w-full px-3.5 py-2.5 rounded-xl text-left text-rose-600 bg-rose-50 hover:bg-rose-100 font-semibold transition cursor-pointer"
              >
                Uitloggen
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={onNavigate}
                className="w-full text-center px-3.5 py-2.5 rounded-xl text-stone-700 bg-stone-100 hover:bg-stone-200 transition"
              >
                Inloggen
              </Link>
              <Link
                to="/register"
                onClick={onNavigate}
                className="w-full text-center px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-sm shadow-orange-500/25 transition"
              >
                Registreren
              </Link>
            </>
          )}
        </div>
      </nav>
    );
  }

  return (
    <nav className="flex-1 flex items-center gap-2 text-sm font-medium">
      <div className="flex items-center gap-1 bg-stone-100/80 p-1 rounded-xl">
        <Link
          to="/"
          onClick={onNavigate}
          className="px-3 py-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-white hover:shadow-xs transition"
        >
          Cursussen
        </Link>
        <Link
          to="/enrollments"
          onClick={onNavigate}
          className="px-3 py-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-white hover:shadow-xs transition"
        >
          Inschrijvingen
        </Link>
        {isLoggedIn && (
          <>
            <Link
              to="/courses/new"
              onClick={onNavigate}
              className="px-3 py-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-white hover:shadow-xs transition"
            >
              Cursus toevoegen
            </Link>
            <Link
              to="/enrollments/new"
              onClick={onNavigate}
              className="px-3 py-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-white hover:shadow-xs transition"
            >
              Nieuwe inschrijving
            </Link>
          </>
        )}
      </div>

      <div className="ml-auto flex items-center gap-2">
        {isLoggedIn ? (
          <>
            <span className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200/70 pl-1.5 pr-3 py-1 rounded-full text-xs text-teal-900">
              <span className="w-6 h-6 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center uppercase">
                {username.slice(0, 1)}
              </span>
              <strong className="font-semibold">{username}</strong>
            </span>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-xl text-stone-600 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
            >
              Uitloggen
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              onClick={onNavigate}
              className="px-3.5 py-1.5 rounded-xl text-stone-700 hover:bg-stone-100 transition"
            >
              Inloggen
            </Link>
            <Link
              to="/register"
              onClick={onNavigate}
              className="px-4 py-1.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-sm shadow-orange-500/25 transition"
            >
              Registreren
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default NavBar;
