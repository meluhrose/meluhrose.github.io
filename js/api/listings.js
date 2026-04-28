import { API_BASE } from "../config.js";

const CATEGORIES = ["electronics", "collectibles", "antiques", "art", "toys", "books", "music", "clothing", "other"];

function assignCategory(listing) {
    // Use listing ID to deterministically assign a category
    const id = listing.id;
    const hash = id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const categoryIndex = hash % CATEGORIES.length;
    return CATEGORIES[categoryIndex];
}

export async function fetchListings() {
  const response = await fetch(`${API_BASE}/auction/listings?_bids=true`);

    if (!response.ok) {
        throw new Error(`Failed to fetch listings: ${response.status}`);
    }

    const data = await response.json();
    const now = new Date();

    const activeListings = data.data
      .filter((listing) => new Date(listing.endsAt) > now)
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