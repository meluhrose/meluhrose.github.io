export function searchListings() {
    const searchInput = document.getElementById("search-input");

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase();
        const listingCards = document.querySelectorAll(".listing-item");

        listingCards.forEach(card => {
            const title = card.querySelector("h2")?.textContent.toLowerCase() ?? "";
            const description = card.querySelector("p")?.textContent.toLowerCase() ?? "";

            if (title.includes(query) || description.includes(query)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    });
}

let selectedCategories = [];

function applyFilters() {
    const listingCards = document.querySelectorAll(".listing-item");
    
    listingCards.forEach(card => {
        const cardCategory = (card.dataset.category || "other").toLowerCase();
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(cardCategory);
        card.style.display = matchesCategory ? "" : "none";
    });
}

function renderSelectedFilters() {
    const selectedFiltersDiv = document.getElementById("selected-filters");
    
    if (!selectedFiltersDiv) {
        return;
    }

    if (selectedCategories.length === 0) {
        selectedFiltersDiv.innerHTML = "";
        return;
    }

    selectedFiltersDiv.innerHTML = selectedCategories.map(category => `
        <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm" style="background-color: #ffffff; color: #051F26; border: 2px solid #E5E7EB;">
            ${category.charAt(0).toUpperCase() + category.slice(1)}
            <button type="button" class="remove-filter-btn font-semibold" data-category="${category}" aria-label="Remove ${category} filter" style="color: #77C0D9; background: none; border: none; cursor: pointer; padding: 0; font-size: 18px; line-height: 1;">×</button>
        </span>
    `).join("");

    document.querySelectorAll(".remove-filter-btn").forEach(btn => {
        btn.addEventListener("click", (event) => {
            event.stopPropagation();
            const categoryToRemove = btn.dataset.category;
            selectedCategories = selectedCategories.filter(c => c !== categoryToRemove);
            
            const checkbox = document.querySelector(`.category-filter-checkbox[value="${categoryToRemove}"]`);
            if (checkbox) {
                checkbox.checked = false;
            }
            
            applyFilters();
            renderSelectedFilters();
        });
    });
}

function sortCards(sortValue) {
    const listingGrid = document.getElementById("listing-grid");

    if (!listingGrid) {
        return;
    }

    const cards = Array.from(listingGrid.querySelectorAll(".listing-item"));

    cards.sort((a, b) => {
        if (sortValue === "ending-soon") {
            return new Date(a.dataset.endsAt).getTime() - new Date(b.dataset.endsAt).getTime();
        }

        if (sortValue === "highest-bids") {
            return Number(b.dataset.bids || 0) - Number(a.dataset.bids || 0);
        }

        if (sortValue === "title-az") {
            return (a.dataset.title || "").localeCompare(b.dataset.title || "");
        }

        if (sortValue === "title-za") {
            return (b.dataset.title || "").localeCompare(a.dataset.title || "");
        }

        return Number(a.dataset.index || 0) - Number(b.dataset.index || 0);
    });

    cards.forEach((card) => listingGrid.appendChild(card));
}

export function initFilterDropdown() {
    const filterToggle = document.getElementById("filter-toggle");
    const filterDropdown = document.getElementById("filter-dropdown");
    const categoryCheckboxes = document.querySelectorAll(".category-filter-checkbox");
    const sortSelect = document.getElementById("sort-select");

    if (!filterToggle || !filterDropdown || categoryCheckboxes.length === 0) {
        return;
    }

    filterToggle.addEventListener("click", (event) => {
        event.stopPropagation();
        filterDropdown.classList.toggle("hidden");
    });

    categoryCheckboxes.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            const category = checkbox.value;
            
            if (checkbox.checked) {
                if (!selectedCategories.includes(category)) {
                    selectedCategories.push(category);
                }
            } else {
                selectedCategories = selectedCategories.filter(c => c !== category);
            }
            
            applyFilters();
            renderSelectedFilters();
        });
    });

    if (sortSelect) {
        sortSelect.addEventListener("change", () => {
            sortCards(sortSelect.value);
        });
    }

    document.addEventListener("click", (event) => {
        if (!filterDropdown.contains(event.target) && !filterToggle.contains(event.target)) {
            filterDropdown.classList.add("hidden");
        }
    });
}

export function clearSearch() {
    const searchInput = document.getElementById("search-input");

    if (!searchInput) {
        return;
    }

    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input"));
}