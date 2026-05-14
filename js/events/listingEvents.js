// Handles events related to creating, editing, and deleting listings.



import { createListing, updateListing, deleteListing } from "../api/listings.js";
import { showMessage } from "../ui/showMessage.js";

export function handleCreateListing() {
	const form = document.getElementById("create-listing-form");
	const errorMessage = document.getElementById("error-message");
	const imagesContainer = document.getElementById("images-container");
	const addImageBtn = document.getElementById("add-image-btn");

	if (!form || !imagesContainer) {
		return;
	}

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
		const category = form.querySelector("#category")?.value.trim().toLowerCase() || "";

		if (!endsAt) {
			if (errorMessage) errorMessage.textContent = "Please select an end date.";
			return;
		}

		if (!category) {
			if (errorMessage) errorMessage.textContent = "Please select a category.";
			return;
		}

		const imageInputs = imagesContainer.querySelectorAll(".image-url");
		const media = Array.from(imageInputs)
			.map((input) => input.value.trim())
			.filter((url) => url)
			.map((url) => ({ url, alt: title }));

		const listingData = {
			title,
			description,
			endsAt: new Date(endsAt).toISOString(),
			tags: [category],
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
		const category = form.querySelector("#category")?.value.trim().toLowerCase() || "";
		const imageUrl = form.querySelector("#image").value.trim();
		const errorMessage = form.querySelector("#error-message");

		if (!category) {
			if (errorMessage) {
				errorMessage.textContent = "Please select a category.";
			}
			return;
		}

		const listingData = {
			title,
			description,
			endsAt: new Date(endsAt).toISOString(),
			tags: [category],
			media: imageUrl ? [{ url: imageUrl, alt: title }] : []
		};

		try {
			await updateListing(id, listingData);
			window.location.hash = "#/listings";
		} catch (error) {
			if (errorMessage) {
				errorMessage.textContent = error.message || "Failed to update listing.";
			}
		}
	});
}

export function initDeleteButtons(id) {
	const deleteBtn = document.getElementById("delete-listing-btn");

	if (!deleteBtn) {
		return;
	}

	deleteBtn.addEventListener("click", () => {
		const existingModal = document.getElementById("delete-modal");

		if (existingModal) {
			existingModal.remove();
		}

		const modal = document.createElement("div");

		modal.id = "delete-modal";

		modal.innerHTML = `
			<div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
				<div class="bg-white rounded-3xl p-6 max-w-sm w-full border-2 border-gray-200 shadow-lg">

					<h2 class="text-xl font-syncopate uppercase mb-3 text-center">
						Delete Listing
					</h2>

					<p class="text-center font-secondary-color mb-6">
						Are you sure you want to delete this listing?
					</p>

					<div class="flex gap-3 justify-center">
						<button id="cancel-delete" class="px-4 py-2 cta-primary-button uppercase"">
						Cancel
						</button>

						<button id="confirm-delete" class="cta-button uppercase">
							Delete
						</button>
					</div>

				</div>
			</div>
		`;

		document.body.appendChild(modal);

		const cancelBtn = modal.querySelector("#cancel-delete");
		const confirmBtn = modal.querySelector("#confirm-delete");

		cancelBtn.addEventListener("click", () => {
			modal.remove();
		});

		confirmBtn.addEventListener("click", async () => {
			modal.remove();

			deleteBtn.disabled = true;
			deleteBtn.textContent = "Deleting...";

			try {
				await deleteListing(id);
				window.location.hash = "#/listings";
			} catch (error) {
				console.error("Failed to delete listing:", error);

				deleteBtn.disabled = false;
				deleteBtn.innerHTML =
					'<i class="fa-solid fa-trash mr-1"></i> Delete Listing';

				showMessage(error.message || "Failed to delete listing. Please try again.", "error");
			}
		});
	});
}