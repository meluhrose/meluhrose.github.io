import { API_BASE } from "../config.js";

export async function fetchListings() {
    const response = await fetch(`${API_BASE}/auction/listings`);

    if (!response.ok) {
        throw new Error(`Failed to fetch listings: ${response.status}`);
    }

    const data = await response.json();
    const now = new Date();

    const activeListings = data.data.filter(listing => new Date(listing.endsAt) > now);

    return { data: activeListings };
}
