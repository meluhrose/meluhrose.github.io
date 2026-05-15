import { fetchListingById } from "../api/listings.js";
import { editListing } from "../events/listingEvents.js";

export async function editPage(id) {
    const app = document.getElementById("app");

    try {
        const data = await fetchListingById(id);
        const listing = data.data;

        const categories = ["electronics", "collectibles", "antiques", "art", "toys", "books", "music", "clothing", "other"];
        const selectedCategory = Array.isArray(listing.tags)
            ? listing.tags
                .map((tag) => String(tag).toLowerCase())
                .find((tag) => categories.includes(tag)) || ""
            : "";
        const image = listing.media?.[0]?.url || "";

        app.innerHTML = `
            <h1 class="text-2xl font-bold mb-4">Edit Listing</h1>
            <form id="edit-listing-form" class="space-y-4">
                <label for="title" class="block font-bold">Title:</label>
                <input type="text" id="title" name="title" value="${listing.title}" required class="w-full p-2 border border-gray-300 rounded-xl">
                <label for="description" class="block font-bold">Description:</label>
                <textarea id="description" name="description" required class="w-full p-2 border border-gray-300 rounded-xl">${listing.description}</textarea>
                <label for="date" class="block font-bold">End Date:</label>
                <input type="datetime-local" id="date" name="date" value="${new Date(listing.endsAt).toISOString().slice(0, 16)}" required class="w-full p-2 border border-gray-300 rounded-xl">
                <label for="category" class="block font-bold">Category:</label>
                
                <select id="category" name="category" required class="w-full p-2 border border-gray-300 border-radius rounded-3xl bg-white">
                <option value="">Select category</option>
                <option value="electronics" ${selectedCategory === "electronics" ? "selected" : ""}>Electronics</option>
                <option value="collectibles" ${selectedCategory === "collectibles" ? "selected" : ""}>Collectibles</option>
                <option value="antiques" ${selectedCategory === "antiques" ? "selected" : ""}>Antiques</option>
                <option value="art" ${selectedCategory === "art" ? "selected" : ""}>Art</option>
                <option value="toys" ${selectedCategory === "toys" ? "selected" : ""}>Toys</option>
                <option value="books" ${selectedCategory === "books" ? "selected" : ""}>Books</option>
                <option value="music" ${selectedCategory === "music" ? "selected" : ""}>Music</option>
                <option value="clothing" ${selectedCategory === "clothing" ? "selected" : ""}>Clothing</option>
                <option value="other" ${selectedCategory === "other" ? "selected" : ""}>Other</option>
		        </select> 
                
                <label for="image" class="block font-bold">Image URL:</label>
                <input type="url" id="image" name="image" value="${image}" class="w-full p-2 rounded-3xl">
                <button type="submit" class="cta-button w-full">SAVE CHANGES</button>
                <p id="error-message" class="text-sm text-center text-red-500"></p>
            </form>
        `;

        editListing(id);

    } catch (error) {
        app.innerHTML = `<p class="text-red-500 font-bold text-center">Failed to load listing for editing</p>`;
    } 
}