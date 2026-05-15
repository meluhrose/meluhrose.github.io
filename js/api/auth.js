import { API_BASE } from "../config.js";
import { saveToken, saveUser, saveApiKey } from "../utils/storage.js";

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
        const error = new Error(data.errors?.[0]?.message || data.message || "Failed to register");
        error.data = data;
        error.status = response.status;
        throw error;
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
        const error = new Error(data.errors?.[0]?.message || data.message || "Failed to login");
        error.data = data;
        error.status = response.status;
        throw error;
    }
    saveToken(data.data.accessToken);
    saveUser(data.data);

// Save API key after login
    const apiKeyResponse = await fetch(`${API_BASE}/auth/create-api-key`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.data.accessToken}`
        },
        body: JSON.stringify({ name: "default" })
    });
    const apiKeyData = await apiKeyResponse.json();
    if (!apiKeyResponse.ok) {
        const error = new Error(apiKeyData.errors?.[0]?.message || apiKeyData.message || "Failed to create API key");
        error.data = apiKeyData;
        error.status = apiKeyResponse.status;
        throw error;
    }
    saveApiKey(apiKeyData.data.key);

    return data;
}
