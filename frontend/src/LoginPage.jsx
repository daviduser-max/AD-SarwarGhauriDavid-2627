import { useState } from "react";
import { useNavigate } from "react-router";
import { loginUser } from "./api";
import { useAuth } from "./AuthContext";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (username.trim() === "" || password === "") {
      setError("Vul je gebruikersnaam en je wachtwoord in.");
      return;
    }

    setError(null);
    setBusy(true);
    try {
      const token = await loginUser(username.trim(), password);
      login(token, username.trim());
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white/95 backdrop-blur-xs border border-stone-200/80 rounded-3xl p-5 sm:p-8 shadow-lg shadow-stone-900/5 space-y-5"
    >
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-stone-900">
          Inloggen
        </h1>
        <p className="text-sm text-stone-500 mt-1">
          Meld je aan om cursussen en inschrijvingen te beheren.
        </p>
      </div>

      <div>
        <label
          htmlFor="username"
          className="block text-sm font-medium text-stone-700 mb-1.5"
        >
          Gebruikersnaam
        </label>
        <input
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border border-stone-200 rounded-xl px-3.5 py-2.5 w-full bg-stone-50 focus:bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-stone-700 mb-1.5"
        >
          Wachtwoord
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-stone-200 rounded-xl px-3.5 py-2.5 w-full bg-stone-50 focus:bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600 transition"
        />
      </div>

      {error && (
        <p className="bg-rose-50 border border-rose-200 text-rose-700 px-3.5 py-2.5 rounded-xl text-sm">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={busy}
        className="w-full bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer disabled:opacity-50"
      >
        {busy ? "Bezig..." : "Inloggen"}
      </button>
    </form>
  );
}

export default LoginPage;
