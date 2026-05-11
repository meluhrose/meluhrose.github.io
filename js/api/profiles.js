import { API_BASE } from "../config.js";
import { createAuthHeaders, parseApiError } from "./httpClient.js";

export async function fetchProfile(name) {
  const params = new URLSearchParams({
    _listings: "true",
    _bids: "true",
    _ts: String(Date.now())
  });

  const response = await fetch(
    `${API_BASE}/auction/profiles/${encodeURIComponent(name)}?${params.toString()}`,
    {
      headers: createAuthHeaders(),
      cache: "no-store"
    }
  );

  if (!response.ok) {
    await parseApiError(response, "Failed to fetch profile");
  }

  return response.json();
}

export async function updateProfile(name, profileData) {
  const response = await fetch(
    `${API_BASE}/auction/profiles/${encodeURIComponent(name)}`,
    {
      method: "PUT",
      headers: createAuthHeaders({ json: true }),
      body: JSON.stringify(profileData)
    }
  );

  if (!response.ok) {
    await parseApiError(response, "Failed to update profile");
  }

  return response.json();
}

export async function fetchProfileBids(name) {
  const params = new URLSearchParams({
    _listing: "true",
    _listings: "true",
    _seller: "true",
    _ts: String(Date.now())
  });

  const response = await fetch(
    `${API_BASE}/auction/profiles/${encodeURIComponent(name)}/bids?${params.toString()}`,
    {
      headers: createAuthHeaders(),
      cache: "no-store"
    }
  );

  if (!response.ok) {
    await parseApiError(response, "Failed to fetch profile bids");
  }

  return response.json();
}