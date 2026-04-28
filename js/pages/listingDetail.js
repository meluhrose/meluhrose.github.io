import { fetchListingById } from "../api/listings.js";
import { renderListingDetail } from "../ui/renderListingDetail.js";
import { startCountdown } from "../utils/formatDate.js";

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

export async function listingDetailsPage(id) {
  const app = document.getElementById("app");

  app.innerHTML = `<p class="text-center font-bold">Loading...</p>`;

  try {
    const data = await fetchListingById(id);
    const listing = data.data;

    app.innerHTML = renderListingDetail(listing);
    initListingGallery();

    startCountdown(listing.endsAt, `countdown-${listing.id}`);

  } catch (error) {
    app.innerHTML = `<p class="text-red-500 font-bold text-center">Failed to load listing</p>`;
  }
}