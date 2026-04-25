import { fetchListings } from "../api/listings.js";
import { renderListingCard } from "../ui/renderListingCard.js";
import { startCountdown } from "../utils/formatDate.js";

export function listingsPage() {
	const app = document.getElementById("app");
	app.innerHTML = `
	<div class="py-20 flex flex-col items-center justify-center gap-5 text-center px-4">
		<h1 class="text-2xl font-bold">UNLOCK HIDDEN <span class="primary-color">VALUES</span></h1>
		<p class="text-xl tracking-wide">Enter the crypt and discover what's hidden within.</p>
		<div class="search-wrapper">
			<svg class="search-icon" style="width:18px;height:18px;flex-shrink:0;transition:color 0.2s;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
			<input type="search" placeholder="Search within the crypt..." style="border:none!important; background:transparent!important; outline:none; padding:0!important; font-size:16px; width:100%; border-radius:0!important;">
		</div>
	</div>

	<div class="listing-card px-4 sm:px-6 lg:px-8 pb-16">
		<div id="listing-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
			<p class="text-gray-600">Loading listings...</p>
		</div>
	</div>
	`;

	loadListings();
}

export async function loadListings() {
	const listingGrid = document.getElementById("listing-grid");

	try {
		const data = await fetchListings();
		const listings = data.data ?? [];

		if (!listingGrid) {
			return;
		}

		if (listings.length === 0) {
			listingGrid.innerHTML = `<p class="text-gray-600">No listings found.</p>`;
			return;
		}

		listingGrid.innerHTML = listings
			.map(renderListingCard)
			.join("");

		listings.forEach((listing) => {
			startCountdown(listing.endsAt, `countdown-${listing.id}`);
		});
	} catch (error) {
		console.error("Error fetching listings:", error);

		if (listingGrid) {
			listingGrid.innerHTML = `<p class="text-red-500">Unable to load listings right now.</p>`;
		}
	}	
}
