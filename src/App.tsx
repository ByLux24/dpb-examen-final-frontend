import {BrowserRoutes, Routes, Route, Navigate} from "react-router-dom";

import {LoginPage} from "./pages/LoginPage";
import {ProtectedRoute} from "./components/ProtectedRoute";
import {RegisterPage} from "./pages/RegisterPage";
import {LocationsDetailPage} from "./pages/LocationsDetailPage";
import {LocationsListPage} from "./pages/LocationsListPage";

export default function App(){
  return(
    <BrowserRoutes>
    <Routes>
      <Route path="/login" element={<Loginpage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/xxx" element={<LocationsListPage />} />
      <Route path="/xxx/:id" element={<LocationsDetailPage />} />
      <Route element={<ProtectedRoute />}>

try {
  await register({name: name.trim(), email, password});
  navigate("/login");
  } catch (err) {
  setError("Error al registrar usuario");
  } finally {
  setLoading(false);
}

return (
  <form onSubmit={handleSubmit}>
    <h1>Registro</h1>

    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      placeholder="Nombre"
      maxLength={100}
      required
    />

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
      minLength={8}
      maxLength={72}
      required
    />
    {error && <p>{error}</p>}
    <button type="submit" disabled={loading}>
      {loading ? "Registrando..." : "Registrarse"}
    </button>
);
