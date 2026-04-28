import { fetchListings } from "../api/listings.js";
import { renderListingCard } from "../ui/renderListingCard.js";
import { startCountdown } from "../utils/formatDate.js";
import { searchListings } from "../events/listingEvents.js";
import { initFilterDropdown } from "../events/listingEvents.js";

export function listingsPage() {
	const app = document.getElementById("app");
	app.innerHTML = `
	<div class="py-20 flex flex-col items-center justify-center gap-5 text-center px-4">
		<h1 class="text-2xl font-bold">UNLOCK HIDDEN <span class="primary-color">VALUES</span></h1>
		<p class="text-xl tracking-wide">Enter the crypt and discover what's hidden within.</p>
	</div>

	<div class="flex flex-col items-center justify-center gap-3 ">
		<div class="search-filter flex items-center gap-3 w-full max-w-md px-4 sm:px-6 lg:px-8">
			<div class="relative">
				<button id="filter-toggle" type="button" aria-label="Open listing filters" class="primary-color flex items-center justify-center">
					<svg style="width:18px;height:18px;flex-shrink:0" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>
				</button>
				<div id="filter-dropdown" class="hidden absolute left-0 top-8 z-10 bg-white border border-gray-200 rounded-3xl shadow-md p-4 min-w-64">
					<label class="block text-md font-syncopate font-bold mb-3">CATEGORIES</label>
					<div id="category-checkboxes" class="space-y-2 mb-4">
						<label class="flex items-center gap-2 cursor-pointer">
							<input type="checkbox" value="electronics" class="category-filter-checkbox" />
							<span class="font-familjen text-md">Electronics</span>
						</label>
						<label class="flex items-center gap-2 cursor-pointer">
							<input type="checkbox" value="collectibles" class="category-filter-checkbox" />
							<span class="font-familjen text-md">Collectibles</span>
						</label>
						<label class="flex items-center gap-2 cursor-pointer">
							<input type="checkbox" value="antiques" class="category-filter-checkbox" />
							<span class="font-familjen text-md">Antiques</span>
						</label>
						<label class="flex items-center gap-2 cursor-pointer">
							<input type="checkbox" value="art" class="category-filter-checkbox" />
							<span class="font-familjen text-md">Art</span>
						</label>
						<label class="flex items-center gap-2 cursor-pointer">
							<input type="checkbox" value="toys" class="category-filter-checkbox" />
							<span class="font-familjen text-md">Toys</span>
						</label>
						<label class="flex items-center gap-2 cursor-pointer">
							<input type="checkbox" value="books" class="category-filter-checkbox" />
							<span class="font-familjen text-md">Books</span>
						</label>
						<label class="flex items-center gap-2 cursor-pointer">
							<input type="checkbox" value="music" class="category-filter-checkbox" />
							<span class="font-familjen text-md">Music</span>
						</label>
						<label class="flex items-center gap-2 cursor-pointer">
							<input type="checkbox" value="clothing" class="category-filter-checkbox" />
							<span class="font-familjen text-md">Clothing</span>
						</label>
						<label class="flex items-center gap-2 cursor-pointer">
							<input type="checkbox" value="other" class="category-filter-checkbox" />
							<span class="font-familjen text-md">Other</span>
						</label>
					</div>
					<div class="pt-3 border-t border-gray-200">
						<label for="sort-select" class="block text-md font-syncopate font-bold mb-2">SORT</label>
						<select id="sort-select" class="w-full p-2 border border-gray-300 text-sm font-familjen">
							<option value="default">Default</option>
							<option value="ending-soon">Ending Soon</option>
							<option value="highest-bids">Highest Bids</option>
							<option value="title-az">Title A-Z</option>
							<option value="title-za">Title Z-A</option>
						</select>
					</div>
				</div>
			</div>
			<div class="search-wrapper">
				<svg class="search-icon" style="width:18px;height:18px;flex-shrink:0;transition:color 0.2s;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
				<input id="search-input" type="search" placeholder="Search within the crypt..." style="border:none!important; background:transparent!important; outline:none; padding:0!important; font-size:16px; width:100%; border-radius:0!important;">
			</div>
		</div>
		<div id="selected-filters" class="flex flex-wrap gap-2 justify-center w-full max-w-md"></div>
	</div>

	<div class="listing-card px-4 sm:px-6 lg:px-8 pb-16">
		<div id="listing-grid" class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
			<p class="text-gray-600">Loading listings...</p>
		</div>
	</div>
	`;

	loadListings();
	searchListings();
	initFilterDropdown();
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
			.map((listing, index) => renderListingCard({ ...listing, _renderIndex: index }))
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
