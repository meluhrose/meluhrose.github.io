import { API_BASE } from "../config.js";
import { getToken, getApiKey } from "../utils/storage.js";

export async function deleteListing(id) {
    const response = await fetch(`${API_BASE}/auction/listings/${id}`, {
        method: "DELETE",
        headers: {
      Authorization: `Bearer ${getToken()}`,
      "X-Noroff-API-Key": getApiKey(),
        },
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.errors?.[0]?.message || errorData.message || "Failed to delete listing");
    }

    if (response.status === 204) {
      return null;
    }

    return response.json().catch(() => null);
}

function authHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
    "X-Noroff-API-Key": getApiKey()
  };
}

const CATEGORIES = ["electronics", "collectibles", "antiques", "art", "toys", "books", "music", "clothing", "other"];

function assignCategory(listing) {
    // Use listing ID to deterministically assign a category
    const id = listing.id;
    const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const categoryIndex = hash % CATEGORIES.length;
    return CATEGORIES[categoryIndex];
}

export async function fetchListings() {
  const response = await fetch(`${API_BASE}/auction/listings?_bids=true&_active=true`);

    if (!response.ok) {
        throw new Error(`Failed to fetch listings: ${response.status}`);
    }

    const data = await response.json();

    const activeListings = data.data
      .map((listing) => {
        const bids = Array.isArray(listing.bids) ? listing.bids : [];
        const highestBid = bids.reduce((max, bid) => {
          const amount = Number(bid?.amount) || 0;
          return amount > max ? amount : max;
        }, 0);

        const startingBid = Number(listing.startingBid);
        const hasStartingBid = Number.isFinite(startingBid);
        const currentBid = bids.length > 0
          ? highestBid
          : hasStartingBid
            ? startingBid
            : null;

        return {
            ...listing,
          category: assignCategory(listing),
          currentBid
        };
      });

    return { data: activeListings };
}

export async function fetchListingById(id) {
  const response = await fetch(`${API_BASE}/auction/listings/${id}?_bids=true&_seller=true`);

  if (!response.ok) {
    throw new Error("Failed to fetch listing");
  }

  return response.json();
}

export async function createListing(listingData) {
  const response = await fetch(`${API_BASE}/auction/listings`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify(listingData)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.errors?.[0]?.message || errorData.message || "Failed to create listing");
  }

  return response.json();
}

export async function updateListing(id, listingData) {
    const response = await fetch(`${API_BASE}/auction/listings/${id}`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify(listingData)
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.errors?.[0]?.message || errorData.message || "Failed to update listing");
    }

    return response.json();
}