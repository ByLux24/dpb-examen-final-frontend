import { api } from "./api";

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  email: string;
  firstName: string;
  lastName: string;
  password: string;
}

export async function login(data: LoginData) {
  const response = await api.post("/auth/login", data);
  localStorage.setItem("token", response.data.token);
  return response.data;
}

export async function register(data: RegisterData) {
  const response = await api.post("/users/register", data);
  return response.data;
}

export function logout() {
  localStorage.removeItem("token");
}