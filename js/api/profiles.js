import { API_BASE } from "../config.js";
import { getToken, getApiKey } from "../utils/storage.js";

function authHeaders() {
  const headers = {
    Authorization: `Bearer ${getToken()}`
  };

  const apiKey = getApiKey();

  if (apiKey) {
    headers["X-Noroff-API-Key"] = apiKey;
  }

  return headers;
}

export async function fetchProfile(name) {
  const response = await fetch(
    `${API_BASE}/auction/profiles/${encodeURIComponent(name)}?_listings=true&_bids=true`,
    {
      headers: authHeaders()
    }
  );

  if (!response.ok) {
    const error = await response.json();

    throw new Error(
      error.errors?.[0]?.message || "Failed to fetch profile"
    );
  }

  return response.json();
}

export async function updateProfile(name, profileData) {
  const response = await fetch(
    `${API_BASE}/auction/profiles/${encodeURIComponent(name)}`,
    {
      method: "PUT",
      headers: {
        ...authHeaders(),
        "Content-Type": "application/json"
      },
      body: JSON.stringify(profileData)
    }
  );

  if (!response.ok) {
    const error = await response.json();

    throw new Error(
      error.errors?.[0]?.message || "Failed to update profile"
    );
  }

  return response.json();
}