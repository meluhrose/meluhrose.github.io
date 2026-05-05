import { fetchListingById } from "../api/listings.js";
import { editListing } from "../events/listingEvents.js";

export async function editPage(id) {
    const app = document.getElementById("app");

    try {
        const data = await fetchListingById(id);
        const listing = data.data;

        const image = listing.media && listing.media.length > 0 ? listing.media[0] : "";

        app.innerHTML = `
            <h1 class="text-2xl font-bold mb-4">Edit Listing</h1>
            <form id="edit-listing-form" class="space-y-4">
                <label for="title" class="block font-bold">Title:</label>
                <input type="text" id="title" name="title" value="${listing.title}" required class="w-full p-2 border border-gray-300 rounded-xl">
                <label for="description" class="block font-bold">Description:</label>
                <textarea id="description" name="description" required class="w-full p-2 border border-gray-300 rounded-xl">${listing.description}</textarea>
                <label for="date" class="block font-bold">End Date:</label>
                <input type="datetime-local" id="date" name="date" value="${new Date(listing.endsAt).toISOString().slice(0, 16)}" required class="w-full p-2 border border-gray-300 rounded-xl">
                <label for="image" class="block font-bold">Image URL:</label>
                <input type="url" id="image" name="image" value="${image}" class="w-full p-2 border border-gray-300 rounded-xl">
                <button type="submit" class="cta-button w-full">SAVE CHANGES</button>
                <p id="error-message" class="text-sm text-center text-red-500"></p>
            </form>
        `;

        editListing(id);

    } catch (error) {
        app.innerHTML = `<p class="text-red-500 font-bold text-center">Failed to load listing for editing</p>`;
    } 
}