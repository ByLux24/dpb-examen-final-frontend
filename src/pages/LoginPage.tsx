
import { useState } from "react";
import { login } from "../services/authService";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if(!email.trim() || !password)
    {setError("Complete todos los campos") 
      return;
    }

    try {
      setLoading(true);
      await login({ email, password });
      alert("Login exitoso");
    } catch (err) {
      setError("Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Iniciar sesion</h1>

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Correo"
        required
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Contrasena"
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Ingresando..." : "Iniciar sesion"}
      </button>

      {error && <p>{error}</p>}
    </form>
  );
}
