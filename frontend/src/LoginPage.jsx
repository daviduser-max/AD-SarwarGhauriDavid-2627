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
    <form onSubmit={handleSubmit} className="space-y-3 max-w-sm">
      <h1 className="text-2xl font-bold">Inloggen</h1>

      <div>
        <label htmlFor="username" className="block font-medium">
          Gebruikersnaam
        </label>
        <input
          id="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border rounded p-2 w-full"
        />
      </div>

      <div>
        <label htmlFor="password" className="block font-medium">
          Wachtwoord
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border rounded p-2 w-full"
        />
      </div>

      {error && <p className="text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={busy}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {busy ? "Bezig..." : "Inloggen"}
      </button>
    </form>
  );
}

export default LoginPage;
