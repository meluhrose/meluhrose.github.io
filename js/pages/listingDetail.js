import { fetchListingById, updateListing } from "../api/listings.js";
import { renderListingDetail } from "../ui/renderListingDetail.js";
import { startCountdown } from "../utils/formatDate.js";
import { initDeleteButtons } from "../events/listingEvents.js";
import { initBidEvents } from "../events/bidEvents.js";

function initListingGallery() {
  const mainImage = document.getElementById("listing-main-image");
  const thumbnails = Array.from(document.querySelectorAll(".listing-gallery-thumb"));

  if (!mainImage || thumbnails.length === 0) {
    return;
  }

  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      const nextUrl = thumbnail.dataset.imageUrl;
      const nextAlt = thumbnail.dataset.imageAlt;

      if (!nextUrl) {
        return;
      }

      mainImage.src = nextUrl;
      if (nextAlt) {
        mainImage.alt = nextAlt;
      }

      thumbnails.forEach((item) => {
        item.classList.remove("border-[#77C0D9]");
        item.classList.add("border-gray-200");
      });

      thumbnail.classList.remove("border-gray-200");
      thumbnail.classList.add("border-[#77C0D9]");
    });
  });
}

function editListing(listing) {
  const editBtn = document.getElementById("edit-listing-btn");
  const modal = document.getElementById("edit-listing-modal");
  const closeBtn = document.getElementById("close-edit-modal");
  const form = document.getElementById("edit-listing-form");
  const addImageBtn = document.getElementById("add-edit-image-btn");
  const imagesContainer = document.getElementById("edit-images-container");
  const errorMessage = document.getElementById("edit-error-message");

  if (!editBtn || !modal || !form) return;

  const openModal = () => {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  };

  const closeModal = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  };

  editBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

  // Dynamic image rows
  function updateRemoveBtns() {
    const groups = imagesContainer.querySelectorAll(".edit-image-url-group");
    groups.forEach((g) => {
      g.querySelector(".remove-edit-image-btn").style.display = groups.length > 1 ? "block" : "none";
    });
  }

  function addImageRow(url = "") {
    const group = document.createElement("div");
    group.className = "flex gap-2 edit-image-url-group";
    group.innerHTML = `
      <input type="url" value="${url}" placeholder="https://example.com/image.jpg" class="edit-image-url flex-1 p-2 border border-gray-300 rounded-xl">
      <button type="button" class="remove-edit-image-btn font-muted-color font-syncopate" style="width:auto;min-width:auto;height:auto;padding:8px 12px;">X</button>
    `;
    group.querySelector(".remove-edit-image-btn").addEventListener("click", () => {
      group.remove();
      updateRemoveBtns();
    });
    imagesContainer.appendChild(group);
    updateRemoveBtns();
  }

  // Edit existing images
  imagesContainer.querySelectorAll(".remove-edit-image-btn").forEach((btn) => {
    btn.addEventListener("click", () => { btn.closest(".edit-image-url-group").remove(); updateRemoveBtns(); });
  });
  updateRemoveBtns();

  addImageBtn.addEventListener("click", (e) => { e.preventDefault(); addImageRow(); });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (errorMessage) errorMessage.textContent = "";

    const title = form.querySelector("#edit-title").value.trim();
    const description = form.querySelector("#edit-description").value.trim();
    const category = form.querySelector("#edit-category")?.value.trim().toLowerCase() || "";
    const media = Array.from(imagesContainer.querySelectorAll(".edit-image-url"))
      .map((i) => i.value.trim())
      .filter((url) => url)
      .map((url) => ({ url, alt: title }));

    if (!category) {
      if (errorMessage) {
        errorMessage.textContent = "Please select a category.";
      }
      return;
    }

    try {
      await updateListing(listing.id, {
        title,
        description,
        tags: [category],
        media
      });
      closeModal();
      window.location.reload();
    } catch (error) {
      if (errorMessage) errorMessage.textContent = error.message || "Failed to update listing.";
    }
  });
}

export async function listingDetailsPage(id) {
  const app = document.getElementById("app");

  app.innerHTML = `<p class="text-center font-bold">Loading...</p>`;

  try {
    const data = await fetchListingById(id);
    const listing = data.data;

    app.innerHTML = renderListingDetail(listing);
    initListingGallery();
    editListing(listing);
    initDeleteButtons(listing.id);
    startCountdown(listing.endsAt, `countdown-${listing.id}`);
    initBidEvents(listing.id, () => {
      
      listingDetailsPage(listing.id);
    });
  } catch (error) {
    app.innerHTML = `<p class="text-red-500 font-bold text-center">Failed to load listing</p>`;
  }
}