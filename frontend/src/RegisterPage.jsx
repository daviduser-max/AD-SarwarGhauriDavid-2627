import { useState } from "react";
import { useNavigate } from "react-router";
import { registerUser } from "./api";

function RegisterPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (username.trim() === "") {
      setError("Kies een gebruikersnaam.");
      return;
    }

    if (password.length < 6) {
      setError("Je wachtwoord moet minstens 6 tekens lang zijn.");
      return;
    }

    setError(null);
    setBusy(true);
    try {
      await registerUser(username.trim(), password);
      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-sm">
      <h1 className="text-2xl font-bold">Registreren</h1>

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
          Wachtwoord (minstens 6 tekens)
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
        {busy ? "Bezig..." : "Account aanmaken"}
      </button>
    </form>
  );
}

export default RegisterPage;
