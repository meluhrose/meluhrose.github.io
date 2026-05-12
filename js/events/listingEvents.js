import { createListing, updateListing, deleteListing } from "../api/listings.js";

export function handleCreateListing() {
    const form = document.getElementById("create-listing-form");
    const errorMessage = document.getElementById("error-message");
    const imagesContainer = document.getElementById("images-container");
    const addImageBtn = document.getElementById("add-image-btn");

    if (!form || !imagesContainer) {
        return;
    }

    // Add image URL input
    if (addImageBtn) {
        addImageBtn.addEventListener("click", (event) => {
            event.preventDefault();
            addImageInput();
        });
    }

    function addImageInput() {
        const group = document.createElement("div");
        group.className = "flex gap-2 image-url-group";
        group.innerHTML = `
            <input type="url" placeholder="https://example.com/image.jpg" class="image-url flex-1 p-2 border border-gray-300 border-radius rounded-xl">
            <button type="button" class="remove-image-btn font-muted-color font-syncopate" style="width: auto; min-width: auto; height: auto; padding: 8px 16px;">X</button>
        `;
        imagesContainer.appendChild(group);

        // Add remove functionality
        group.querySelector(".remove-image-btn").addEventListener("click", (event) => {
            event.preventDefault();
            group.remove();
            updateRemoveButtons();
        });

        updateRemoveButtons();
    }

    function updateRemoveButtons() {
        const groups = imagesContainer.querySelectorAll(".image-url-group");
        groups.forEach((group) => {
            const btn = group.querySelector(".remove-image-btn");
            btn.style.display = groups.length > 1 ? "block" : "none";
        });
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const title = form.querySelector("#title").value.trim();
        const description = form.querySelector("#description").value.trim();
        const endsAt = form.querySelector("#date").value;

        if (!endsAt) {
            if (errorMessage) errorMessage.textContent = "Please select an end date.";
            return;
        }

        // Collect all image URLs
        const imageInputs = imagesContainer.querySelectorAll(".image-url");
        const media = Array.from(imageInputs)
            .map((input) => input.value.trim())
            .filter((url) => url)
            .map((url) => ({ url, alt: title }));

        const listingData = {
            title,
            description,
            endsAt: new Date(endsAt).toISOString(),
            media
        };

        try {
            await createListing(listingData);
            window.location.hash = "#/listings";
        } catch (error) {
            if (errorMessage) {
                errorMessage.textContent = error.message || "Failed to create listing.";
            }
        }
    });
}

export function editListing(id) {
    const form = document.getElementById("edit-listing-form");

    if (!form) {
        return;
    }
    form.addEventListener("submit", async (event) => {
        event.preventDefault();

            const title = form.querySelector("#title").value.trim();
            const description = form.querySelector("#description").value.trim();
            const endsAt = form.querySelector("#date").value;
            const imageUrl = form.querySelector("#image").value.trim();

            const listingData = {
                title,
                description,
                endsAt: new Date(endsAt).toISOString(),
                media: imageUrl ? [{ url: imageUrl, alt: title }] : []
            };

            try {
                await updateListing(id, listingData);
                window.location.hash = "#/listings";
            } catch (error) {
                const errorMessage = form.querySelector("#error-message");
                if (errorMessage) {
                    errorMessage.textContent = error.message || "Failed to update listing.";
                }
            }
        });

}



export function searchListings() {
    const searchInput = document.getElementById("search-input");
    const paginationControls = document.getElementById("pagination-controls");

    if (!searchInput) {
        return;
    }

    function updateSearchAndPagination() {
        const query = searchInput.value.toLowerCase();
        const listingCards = document.querySelectorAll(".listing-item");
        const searchValue = searchInput.value.trim();

        if (paginationControls) {
            paginationControls.classList.toggle("hidden", searchValue !== "");
        }

        listingCards.forEach(card => {
            const title = card.querySelector("h2")?.textContent.toLowerCase() ?? "";
            const description = card.querySelector("p")?.textContent.toLowerCase() ?? "";

            if (title.includes(query) || description.includes(query)) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });
    }

    searchInput.addEventListener("input", updateSearchAndPagination);
    updateSearchAndPagination();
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

        if (sortValue === "lowest-bids") {
            return Number(a.dataset.bids || 0) - Number(b.dataset.bids || 0);
        }

        const aCreated = new Date(a.dataset.createdAt || 0).getTime();
        const bCreated = new Date(b.dataset.createdAt || 0).getTime();

        if (aCreated !== bCreated) {
            return bCreated - aCreated;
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

export function initDeleteButtons(id) {
    const deleteBtn = document.getElementById("delete-listing-btn");

    if (!deleteBtn) {
        return;
    }

    deleteBtn.addEventListener("click", async () => {
        const confirmDelete = confirm("Are you sure you want to delete this listing?");

        if (!confirmDelete) {
            return;
        }

        deleteBtn.disabled = true;
        deleteBtn.textContent = "Deleting...";

        try {
            await deleteListing(id);
            window.location.hash = "#/listings";
        } catch (error) {
            console.error("Failed to delete listing:", error);
            deleteBtn.disabled = false;
            deleteBtn.innerHTML = '<i class="fa-solid fa-trash mr-1"></i> Delete Listing';
            const app = document.getElementById("app");
            const errEl = document.createElement("p");
            errEl.className = "text-red-500 text-sm text-center mt-2";
            errEl.textContent = error.message || "Failed to delete listing. Please try again.";
            deleteBtn.insertAdjacentElement("afterend", errEl);
        }
    });
}