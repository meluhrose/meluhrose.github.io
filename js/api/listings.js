import { API_BASE } from "../config.js";
import { createAuthHeaders, parseApiError } from "./httpClient.js";

export async function deleteListing(id) {
    const response = await fetch(`${API_BASE}/auction/listings/${id}`, {
        method: "DELETE",
        headers: createAuthHeaders(),
    });

    if (!response.ok) {
      await parseApiError(response, "Failed to delete listing");
    }

    if (response.status === 204) {
      return null;
    }

    return response.json().catch(() => null);
}

const CATEGORIES = ["electronics", "collectibles", "antiques", "art", "toys", "books", "music", "clothing", "other"];

const CATEGORY_KEYWORDS = {
  electronics: ["camera", "phone", "iphone", "android", "laptop", "keyboard", "tablet", "headphone", "earbuds", "tv", "monitor", "console", "playstation", "xbox", "nintendo", "gopro", "drone", "smartwatch"],
  collectibles: ["collectible", "rare", "limited edition", "trading card", "pokemon", "comic", "memorabilia", "vintage card"],
  antiques: ["antique", "victorian", "retro", "heirloom", "old clock", "vintage furniture", "bronze", "ceramic"],
  art: ["art", "painting", "print", "canvas", "illustration", "drawing", "sculpture", "watercolor", "acrylic"],
  toys: ["toy", "lego", "doll", "action figure", "puzzle", "board game", "plush", "rc car"],
  books: ["book", "novel", "paperback", "hardcover", "comic", "manga", "textbook", "author", "first edition"],
  music: ["music", "guitar", "piano", "violin", "drum", "record", "vinyl", "cd", "cassette", "album"],
  clothing: ["shirt", "hoodie", "jacket", "dress", "jeans", "sneakers", "shoes", "coat", "hat", "bag", "jewelry", "necklace", "earring", "fashion"]
};

function assignCategory(listing) {
  const tags = Array.isArray(listing.tags)
    ? listing.tags.map((tag) => String(tag).toLowerCase())
    : [];

  const directTagCategory = tags.find((tag) => CATEGORIES.includes(tag));
  if (directTagCategory) {
    return directTagCategory;
  }

  const searchableText = [listing.title, listing.description, ...tags]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some((keyword) => searchableText.includes(keyword))) {
      return category;
    }
  }

  return "other";
}

export async function fetchListings() {
  const response = await fetch(`${API_BASE}/auction/listings?_bids=true&_active=true&sort=created&sortOrder=desc`);

    if (!response.ok) {
        throw new Error(`Failed to fetch listings: ${response.status}`);
    }

    const data = await response.json();

    const activeListings = (data.data || [])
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
    headers: createAuthHeaders({ json: true }),
    body: JSON.stringify(listingData)
  });

  if (!response.ok) {
    await parseApiError(response, "Failed to create listing");
  }

  return response.json();
}

export async function updateListing(id, listingData) {
    const response = await fetch(`${API_BASE}/auction/listings/${id}`, {
        method: "PUT",
    headers: createAuthHeaders({ json: true }),
        body: JSON.stringify(listingData)
    });

    if (!response.ok) {
      await parseApiError(response, "Failed to update listing");
    }

    return response.json();
}