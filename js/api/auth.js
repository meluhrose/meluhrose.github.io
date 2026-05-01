import { API_BASE } from "../config.js";
import { saveToken, saveUser } from "../utils/storage.js";

export async function registerUser({name, email, password}) {
    const response = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, email, password })
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.errors?.[0]?.message || data.message || "Failed to register");
  }
    return data;
}

export async function loginUser({email, password}) {
    const response = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.errors?.[0]?.message || data.message || "Failed to login");
    }
    saveToken(data.data.accessToken);
    saveUser(data.data);
    return data;
}
