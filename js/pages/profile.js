import { fetchProfile, fetchProfileBids } from "../api/profiles.js";
import { fetchListingById } from "../api/listings.js";
import { saveUser } from "../utils/storage.js";
import { getRequiredUser } from "../utils/authGuard.js";
import { getBidListingId, getBidListingTitle } from "../utils/bidHelpers.js";
import { renderProfile } from "../ui/renderProfile.js";
import { initProfileEvents } from "../events/profileEvents.js";

export async function profilePage() {
  const app = document.getElementById("app");

  const currentUser = getRequiredUser("#/login");

  if (!currentUser) {
    return;
  }

  app.innerHTML = `
    <p class="text-center p-6">
      Loading profile...
    </p>
  `;

  try {
    // Fetch profile
    const profileResult = await fetchProfile(currentUser.name);
    const profile = profileResult.data;

    // Fetch bids separately
    const bidsResult = await fetchProfileBids(currentUser.name);

    profile.bids = Array.isArray(bidsResult?.data)
      ? bidsResult.data
      : [];

    // Add missing listing titles if needed
    if (profile.bids.length > 0) {
      const bidsWithListings = await Promise.all(
        profile.bids.map(async (bid) => {
          let listingId = getBidListingId(bid);
          let listingTitle = getBidListingTitle(bid);

          // If title is missing, fetch listing
          if (listingId && !listingTitle) {
            try {
              const listingResult = await fetchListingById(listingId);

              listingTitle = listingResult?.data?.title || "Listing";
            } catch (error) {
              console.warn("Failed to fetch listing title", error);
            }
          }

          return {
            ...bid,
            listing: {
              id: listingId,
              title: listingTitle || "Listing"
            }
          };
        })
      );

      profile.bids = bidsWithListings;
    }

    function renderAndUpdateProfile(profileData) {
      app.innerHTML = renderProfile(profileData);

      initProfileEvents(profileData, renderAndUpdateProfile);
    }

    // Save latest profile
    saveUser({
      ...currentUser,
      ...profile
    });

    renderAndUpdateProfile(profile);

  } catch (error) {
    console.error(error);

    app.innerHTML = `
      <p class="text-red-500 text-center p-6">
        Failed to load profile
      </p>
    `;
  }
}