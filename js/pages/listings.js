import { fetchListings } from "../api/listings.js";
import { renderListingCard } from "../ui/renderListingCard.js";
import { startCountdown } from "../utils/formatDate.js";
import { initFilterDropdown, searchListings } from "../events/filterEvents.js";

let currentPage = 1;
const listingsPerPage = 20;

export let allListings = [];
let searchQuery = "";
let selectedCategories = [];
let searchListenerBound = false;
let filterListenerBound = false;

function getFilteredListings() {
	return allListings.filter((listing) => {
		const listingCategory = (listing.category || "other").toLowerCase();
		const matchesCategory =
			selectedCategories.length === 0 ||
			selectedCategories.includes(listingCategory);

		if (!matchesCategory) {
			return false;
		}

		if (!searchQuery) {
			return true;
		}

		const query = searchQuery.toLowerCase();
		const title = listing.title?.toLowerCase() || "";
		const description = listing.description?.toLowerCase() || "";

		return title.includes(query) || description.includes(query);
	});
}

function renderListings() {
	const listingGrid = document.getElementById("listing-grid");
	const paginationControls = document.getElementById("pagination-controls");

	if (!listingGrid || !paginationControls) {
		return;
	}

	const filteredListings = getFilteredListings();

	if (filteredListings.length === 0) {
		listingGrid.innerHTML = searchQuery
			? `<p class="text-gray-600">No listings match your search.</p>`
			: `<p class="text-gray-600">No listings found.</p>`;
		paginationControls.innerHTML = "";
		paginationControls.classList.add("hidden");
		return;
	}

	if (searchQuery) {
		renderListingGrid(filteredListings);
		paginationControls.innerHTML = "";
		paginationControls.classList.add("hidden");
		return;
	}

	const start = (currentPage - 1) * listingsPerPage;
	const end = start + listingsPerPage;
	const paginatedListings = filteredListings.slice(start, end);

	renderListingGrid(paginatedListings);
	paginationControls.classList.remove("hidden");
	paginationControls.innerHTML = renderPaginationControls(filteredListings.length);
	setupPagination(filteredListings.length);
}

function handleListingsSearch(event) {
	searchQuery = event?.detail?.query || "";
	currentPage = 1;
	renderListings();
}

function handleListingsFilterChange(event) {
	selectedCategories = event?.detail?.categories || [];
	currentPage = 1;
	renderListings();
}

export async function listingsPage() {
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
					<label class="block text-md font-syncopate uppercase font-bold mb-3">Category</label>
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
							<option value="lowest-bids">Lowest Bids</option>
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
		<div id="pagination-controls" class="mt-10"></div>
	</div>
	`;

	searchQuery = "";
	currentPage = 1;
	selectedCategories = [];

	if (!searchListenerBound) {
		window.addEventListener("listings-search", handleListingsSearch);
		searchListenerBound = true;
	}

	if (!filterListenerBound) {
		window.addEventListener("listings-filter-change", handleListingsFilterChange);
		filterListenerBound = true;
	}

	await loadListings();

	searchListings();
	initFilterDropdown();
}

async function loadListings() {
	const listingGrid = document.getElementById("listing-grid");

	try {
		const data = await fetchListings();

		allListings = (data.data || []).sort(
			(a, b) => new Date(b.createdAt) - new Date(a.createdAt)
		);

		renderListings();
	} catch (error) {
		console.error("Error fetching listings:", error);

		if (listingGrid) {
			listingGrid.innerHTML = `
				<p class="text-red-500">
					Unable to load listings right now.
				</p>
			`;
		}
	}
}

export function renderListingGrid(listingsToRender) {
	const listingGrid = document.getElementById("listing-grid");

	if (!listingGrid) {
		return;
	}

	listingGrid.innerHTML = listingsToRender
		.map((listing, index) =>
			renderListingCard({
				...listing,
				_renderIndex: index
			})
		)
		.join("");

	listingsToRender.forEach((listing) => {
		startCountdown(listing.endsAt, `countdown-${listing.id}`);
	});
}

function renderPaginationControls(totalListings) {
	const totalPages = Math.ceil(totalListings / listingsPerPage);

	return `
		<div class="flex justify-center items-center gap-4 mt-10">
			<button
				id="prev-page"
				class="cta-button font-size-sm"
				${currentPage === 1 ? "disabled" : ""}
			>
				Previous
			</button>

			<span class="font-bold">
				Page ${currentPage} of ${totalPages}
			</span>

			<button
				id="next-page"
				class="cta-button font-size-sm"
				${currentPage === totalPages ? "disabled" : ""}
			>
				Next
			</button>
		</div>
	`;
}

function setupPagination(totalListings) {
	const totalPages = Math.ceil(totalListings / listingsPerPage);
	const prevBtn = document.getElementById("prev-page");
	const nextBtn = document.getElementById("next-page");

	prevBtn?.addEventListener("click", async () => {
		if (currentPage > 1) {
			currentPage--;
			await loadListings();
		}
	});

	nextBtn?.addEventListener("click", async () => {
		if (currentPage < totalPages) {
			currentPage++;
			await loadListings();
		}
	});
}
