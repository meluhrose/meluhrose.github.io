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
    const response = await fetch(`${API_BASE}/auction/listings`);

    if (!response.ok) {
        throw new Error(`Failed to fetch listings: ${response.status}`);
    }

    const data = await response.json();
    const now = new Date();

    const activeListings = data.data.filter(listing => new Date(listing.endsAt) > now).map(listing => ({
        ...listing,
        category: assignCategory(listing)
    }));

    return { data: activeListings };
}
