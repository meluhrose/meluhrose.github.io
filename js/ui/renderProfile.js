import {
  formatBidDate, getBidDateValue, getBidListingId, getBidListingTitle, sortBidsByDate } from "../utils/bidHelpers.js";

export function renderProfile(profile) {
  const avatar =
    profile?.avatar?.url || "https://placehold.co/100";

  const banner =
    profile?.banner?.url || "https://placehold.co/1200x300";

  const listings = profile?.listings || [];
  const bids = profile?.bids || [];
  const bidHistory = sortBidsByDate(bids);

  return `
    <div class="max-w-6xl mx-auto p-6">

      <div class="relative mb-8">
        <img src="${banner}" alt="Banner" class="w-full h-56 object-cover rounded-3xl border border-gray-200">

        <div class="sm:block absolute -bottom-14 left-6">
          <img src="${avatar}" alt="${profile.name}" class="w-28 h-28 rounded-full border-4 primary-color object-cover">

          <button id="edit-profile-btn" class="mt-2 w-full text-center text-sm primary-color">
            <i class="fa-solid fa-pen"></i>
          </button>
          <!--Edit form -->
          <div id="edit-profile-modal" class="hidden fixed inset-0 flex items-center justify-center z-50">
            <form id="edit-profile-form" class="container w-full max-w-md">
              <h2 class="font-syncopate uppercase text-xl font-bold mb-6">Edit Profile</h2>
              <div class="mb-4">
                <label for="edit-avatar" class="block font-bold mb-2">Avatar URL</label>
                <input type="text" id="edit-avatar" class="w-full" placeholder="https://example.com/avatar.jpg" value="${avatar}">
              </div>
              <div class="mb-4">
                <label for="edit-banner" class="block font-bold mb-2">Banner URL</label>
                <input type="text" id="edit-banner" class="w-full" placeholder="https://example.com/banner.jpg" value="${banner}">
              </div>
              <div class="mb-6">
                <label for="edit-bio" class="block font-bold mb-2">Bio</label>
                <textarea id="edit-bio" class="w-full" rows="4" placeholder="Tell us about yourself...">${profile.bio || ""}</textarea>
              </div>
              <div class="flex justify-center gap-3">
                <button type="button" id="close-profile-modal" class="cta-primary-button text-center">Cancel</button>
                <button type="submit" class="cta-button">Save</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div class="ml-36 mb-10">
        <h1 class="text-2xl font-bold">${profile.name}</h1>

        <p class="text-gray-600 mt-2">
          ${profile.bio || "No bio yet."}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div class="container border border-gray-200 rounded-3xl p-6">
          <h2 class="text-xl font-bold font-syncopate mb-4">LISTINGS</h2>

          <div class="space-y-3">
            ${listings.length === 0
              ? `<p>No listings yet.</p>`
              : listings.map((listing) => `
                <a href="#/listing/${listing.id}" class="block bg-white font-bold rounded-2xl p-4">
                  ${listing.title}
                </a>
              `).join("")
            }
          </div>
        </div>

        <div class="container border border-gray-200 rounded-3xl p-6">
          <h2 class="text-xl font-bold font-syncopate mb-1">BID HISTORY</h2>

          <div class="space-y-3">
            ${bidHistory.length === 0
              ? `<p>No bids yet.</p>`
              : bidHistory.map((bid) => {
                const listingId = getBidListingId(bid);
                const listingTitle = getBidListingTitle(bid) || (listingId ? `Listing ${listingId}` : "Listing");
                const bidCardContent = `
                  <div>
                    <p class="font-bold">${listingTitle}</p>
                    <p class="text-sm font-secondary-color mt-1">${formatBidDate(getBidDateValue(bid))}</p>
                  </div>

                  <span class="primary-color font-bold whitespace-nowrap">
                    ${bid.amount} NOK
                  </span>
                `;

                return ` ${listingId? `
                  <a href="#/listing/${listingId}" class="block bg-white rounded-2xl p-4 flex items-start justify-between gap-3 hover:shadow-md transition-shadow">${bidCardContent}</a>
                  `
                  : `
      <div class="bg-white rounded-2xl p-4 flex items-start justify-between gap-3">
        ${bidCardContent}
      </div>
    `}
                `;
              }).join("")
            }
          </div>
        </div>

      </div>
    </div>
  `;
}