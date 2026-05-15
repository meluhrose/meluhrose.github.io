import { fetchListings } from "../api/listings.js";
import { renderListingCard } from "../ui/renderListingCard.js";
import { startCountdown } from "../utils/formatDate.js";
import { initFilterDropdown, searchListings } from "../events/filterEvents.js";
import { renderListingsLayout } from "../ui/renderListingsLayout.js";


const listingState = {
	currentSort: "default",
	currentPage: 1,
	searchQuery: "",
	selectedCategories: []
};

const listingsPerPage = 20;

export let allListings = [];
let searchListenerBound = false;
let filterListenerBound = false;
let sortListenerBound = false;

function getFilteredListings() {
	let filtered = allListings.filter((listing) => {
		const listingCategory = (listing.category || "other").toLowerCase();

		const matchesCategory =
				listingState.selectedCategories.length === 0 ||
				listingState.selectedCategories.includes(listingCategory);

		if (!matchesCategory) {
			return false;
		}

		if (!listingState.searchQuery) {
			return true;
		}

		const query = listingState.searchQuery.toLowerCase();
		const title = listing.title?.toLowerCase() || "";
		const description = listing.description?.toLowerCase() || "";

		return title.includes(query) || description.includes(query);
	});

	filtered.sort((a, b) => {
		if (listingState.currentSort === "ending-soon") {
			return new Date(a.endsAt) - new Date(b.endsAt);
		}

		if (listingState.currentSort === "highest-bids") {
			return Number(b._count?.bids || 0) - Number(a._count?.bids || 0);
		}

		if (listingState.currentSort === "lowest-bids") {
			return Number(a._count?.bids || 0) - Number(b._count?.bids || 0);
		}

		return new Date(b.createdAt) - new Date(a.createdAt);
	});

	return filtered;
}

export function renderListings() {
	const listingGrid = document.getElementById("listing-grid");
	const paginationControls = document.getElementById("pagination-controls");

	if (!listingGrid || !paginationControls) {
		return;
	}

	const filteredListings = getFilteredListings();

	if (filteredListings.length === 0) {
		listingGrid.innerHTML = listingState.searchQuery
			? `<p class="text-gray-600">No listings match your search.</p>`
			: `<p class="text-gray-600">No listings found.</p>`;
		paginationControls.innerHTML = "";
		paginationControls.classList.add("hidden");
		return;
	}

	if (listingState.searchQuery) {
		renderListingGrid(filteredListings);
		paginationControls.innerHTML = "";
		paginationControls.classList.add("hidden");
		return;
	}

	const start = (listingState.currentPage - 1) * listingsPerPage;
	const end = start + listingsPerPage;
	const paginatedListings = filteredListings.slice(start, end);

	renderListingGrid(paginatedListings);
	paginationControls.classList.remove("hidden");
	paginationControls.innerHTML = renderPaginationControls(filteredListings.length);
	setupPagination(filteredListings.length);
}

function handleListingsSearch(event) {
	listingState.searchQuery = event?.detail?.query || "";
	listingState.currentPage = 1;
	renderListings();
}

function handleListingsFilterChange(event) {
	listingState.selectedCategories = event?.detail?.categories || [];
	listingState.currentPage = 1;
	renderListings();
}

function handleListingsSortChange(event) {
	listingState.currentSort = event?.detail?.sort || "default";
	listingState.currentPage = 1;
	renderListings();
}

export async function listingsPage() {
	const app = document.getElementById("app");

	app.innerHTML = renderListingsLayout();


	listingState.currentSort = "default";
	listingState.searchQuery = "";
	listingState.currentPage = 1;
	listingState.selectedCategories = [];

	if (!searchListenerBound) {
		window.addEventListener("listings-search", handleListingsSearch);
		searchListenerBound = true;
	}

	if (!filterListenerBound) {
		window.addEventListener("listings-filter-change", handleListingsFilterChange);
		filterListenerBound = true;
	}

	if (!sortListenerBound) {
		window.addEventListener("listings-sort-change", handleListingsSortChange);
		sortListenerBound = true;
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
				${listingState.currentPage === 1 ? "disabled" : ""}
			>
				Previous
			</button>

			<span class="font-bold">
				Page ${listingState.currentPage} of ${totalPages}
			</span>

			<button
				id="next-page"
				class="cta-button font-size-sm"
				${listingState.currentPage === totalPages ? "disabled" : ""}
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

	prevBtn?.addEventListener("click", () => {
		if (listingState.currentPage > 1) {
			listingState.currentPage--;
			renderListings();
		}
	});

	nextBtn?.addEventListener("click", () => {
		if (listingState.currentPage < totalPages) {
			listingState.currentPage++;
			renderListings();
		}
	});
}
