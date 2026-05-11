import { API_BASE } from "../config.js";
import { createAuthHeaders, parseApiError } from "./httpClient.js";

export async function fetchBids(listingId, amount) {
    const response = await fetch(
        `${API_BASE}/auction/listings/${encodeURIComponent(listingId)}/bids`,
        {
            method: "POST",
            headers: createAuthHeaders({ json: true }),
            body: JSON.stringify({ amount: Number(amount) })
        }
    );
    
    if (!response.ok) {
        await parseApiError(response, "Failed to place bid");
    }

    return response.json();
}