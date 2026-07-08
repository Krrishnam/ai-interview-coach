import { apiRequest } from "@/lib/api";

// 🔐 Token helpers
export const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
};

export const setToken = (token: string) => {
  localStorage.setItem("token", token);
};

export const logout = () => {
  localStorage.removeItem("token");
};

// 🔹 Register API
export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
}) {
  return apiRequest<{ token: string }>("/auth/register", {
    method: "POST",
    json: data,
  });
}

// 🔹 Login API
export async function loginUser(data: {
  email: string;
  password: string;
}) {
  return apiRequest<{ token: string }>("/auth/login", {
    method: "POST",
    json: data,
  });
}