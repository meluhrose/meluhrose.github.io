import { getBidStats, sortBidsByDate } from "../utils/bidHelpers.js";
import { renderBidHistory } from "../ui/renderBidList.js";
import { getUser } from "../utils/storage.js";

export function renderListingDetail(listing) {
    const { bids, startingBidValue, currentBidValue } = getBidStats(listing);
    const sortedBids = sortBidsByDate(bids);
    const media = Array.isArray(listing.media) ? listing.media : [];
    const validMedia = media.filter((item) => item?.url);
    const hasGallery = validMedia.length > 1;
    const image = validMedia[0]?.url ?? "https://placehold.co/600x400";
    const imageAlt = validMedia[0]?.alt || listing.title;
    const currentBidLabel = `${currentBidValue}`;
    const minBidAmount = Number.isFinite(Number(currentBidValue))
      ? Number(currentBidValue) + 1 : 1;
    const currentUser = getUser();
    const isOwner = currentUser && listing.seller?.name === currentUser.name;
    const canBid = Boolean(currentUser) && !isOwner;
    const categories = ["electronics", "collectibles", "antiques", "art", "toys", "books", "music", "clothing", "other"];
    const selectedCategory = Array.isArray(listing.tags)
      ? listing.tags
        .map((tag) => String(tag).toLowerCase())
        .find((tag) => categories.includes(tag)) || ""
      : "";
    const editEndsAt = listing.endsAt
      ? new Date(listing.endsAt).toISOString().slice(0, 16)
      : "";

  return `
    <div class="max-w-6xl px-4 py-6 mx-auto">
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-2 justify-items-center">
        <div class="w-full max-w-xl order-1 lg:order-none">
          <img id="listing-main-image" src="${image}" alt="${imageAlt}" class="w-full h-96 object-cover rounded-3xl mb-3 border border-2 border-gray-200">

          ${hasGallery ? `
            <div id="listing-gallery" class="grid grid-cols-4 sm:grid-cols-5 gap-2">
              ${validMedia.map((item, index) => `
                <button type="button" class="listing-gallery-thumb overflow-hidden border rounded-3xl border-2 ${index === 0 ? "border-[#77C0D9]" : "border-gray-200"}" data-image-url="${item.url}" data-image-alt="${item.alt || listing.title}" aria-label="View image ${index + 1}">
                  <img src="${item.url}" alt="${item.alt || listing.title}" class="w-full h-20 object-cover rounded-3xl">
                </button>
              `).join("")}
            </div>
          ` : ""}

        </div>

        <div class="container border border-2 rounded-3xl border-gray-200 w-full max-w-xl p-4 flex flex-col order-2 lg:order-none lg:row-span-2">
          <h1 class="text-3xl font-bold font-primary mb-2">${listing.title}</h1>

          ${isOwner ? `<button id="edit-listing-btn" type="button" class="cta-primary-button mb-4 uppercase"><i class="fa-solid fa-pen-to-square mr-1"></i>Edit Listing</button><button id="delete-listing-btn" type="button" class="cta-primary-button mb-4 uppercase"><i class="fa-solid fa-trash mr-1"></i> Delete Listing</button>` : ""}

          <p class="font-secondary-color mb-4">${listing.description}</p>

          <div class="space-y-2 text-sm font-secondary-color mb-4">
          <div class="flex justify-between">
          <p>Seller</p>
          <p class="font-md font-bold font-primary">${listing.seller?.name}</p>
          </div>
          
          <div class="flex justify-between">
          <p>Starting Bid</p>
          <p class="font-md font-bold font-primary">${startingBidValue} NOK</p>
          </div>
          
          <div class="flex justify-between">
            <p>Bids</p>
            <p class="font-md font-bold font-primary">${bids.length}</p>
          </div>
            </div>

          <div class="font-secondary-color flex justify-start items-center gap-2 w-full pt-6 border-t border-gray-200">
            <svg style="width:14px;height:14px;flex-shrink:0;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span id="countdown-${listing.id}"></span>
          </div>

          <div class="mb-6 p-4">
            <div class="mb-4 font-bold text-center">
              <p>Current Bid: <span class="primary-color text-lg">${currentBidLabel} NOK</span></p>
            </div>

            <form id="bid-form" class="mb-6 flex flex-col gap-3" novalidate data-min-bid="${minBidAmount}">
              <input type="number" id="bid-amount" min="${minBidAmount}" step="1" ${canBid ? "" : "disabled"} placeholder="Your bid in NOK" class="w-full p-2 border border-gray-300 rounded-xl mt-4 mb-1">
              <button id="place-bid-btn" type="submit" class="cta-button w-full" ${canBid ? "" : "disabled"}>Bid</button>
              <p id="bid-error" class="text-sm text-center text-red-500 min-h-5"></p>
              ${!currentUser
                ? `<a href="#/login" id="login-to-bid-link" class="text-md font-bold underline text-center font-secondary-color block">Login to place a bid</a>`
                : isOwner
                  ? `<p class="text-sm text-center font-bold font-secondary-color ">You cannot bid on your own listing.</p>`
                  : ""
              }
            </form>
          </div>
        </div>

        <div class="container flex flex-col border border-2 border-gray-200 rounded-3xl p-6 w-full max-w-xl order-3 lg:order-none">
          <h2 class="text-2xl font-syncopate uppercase mb-4">Bid History</h2>
          <div class="max-h-80 overflow-y-auto pr-1">
            ${sortedBids.length === 0
              ? `<p class="text-center text-gray-500">No bids yet. Be the first to bid!</p>`
              : renderBidHistory(sortedBids)}
          </div>
        </div>
      </div>

    </div>

  ${isOwner ? `
  <div id="edit-listing-modal" class="fixed inset-0 z-50 hidden items-center justify-center">
    <div class="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md mx-4 relative">
      <button id="close-edit-modal" type="button" class="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl">&times;</button>
      <h2 class="text-xl font-syncopate uppercase font-bold mb-4">Edit Listing</h2>
      <form id="edit-listing-form" class="space-y-4">
        <label class="block font-bold">Title:</label>
        <input type="text" id="edit-title" value="${listing.title.replace(/"/g, '&quot;')}" required class="w-full p-2 border border-gray-300 rounded-xl">
        <label class="block font-bold">Description:</label>
        <textarea id="edit-description" class="w-full h-24 p-2 border border-gray-300 rounded-xl">${listing.description || ""}</textarea>
        <label class="block font-bold" for="edit-category">Category:</label>
        <select id="edit-category" required class="w-full p-2 border border-gray-300 rounded-xl bg-white">
          <option value="">Select category</option>
          <option value="electronics" ${selectedCategory === "electronics" ? "selected" : ""}>Electronics</option>
          <option value="collectibles" ${selectedCategory === "collectibles" ? "selected" : ""}>Collectibles</option>
          <option value="antiques" ${selectedCategory === "antiques" ? "selected" : ""}>Antiques</option>
          <option value="art" ${selectedCategory === "art" ? "selected" : ""}>Art</option>
          <option value="toys" ${selectedCategory === "toys" ? "selected" : ""}>Toys</option>
          <option value="books" ${selectedCategory === "books" ? "selected" : ""}>Books</option>
          <option value="music" ${selectedCategory === "music" ? "selected" : ""}>Music</option>
          <option value="clothing" ${selectedCategory === "clothing" ? "selected" : ""}>Clothing</option>
          <option value="other" ${selectedCategory === "other" ? "selected" : ""}>Other</option>
        </select>
        <label class="block font-bold" for="edit-date">End Date:</label>
        <input type="datetime-local" id="edit-date" value="${editEndsAt}" disabled class="w-full p-2 border border-gray-300 rounded-xl bg-gray-100 text-gray-500 cursor-not-allowed">
        <p class="text-xs text-gray-500">End date cannot be changed after listing is created.</p>
        <label class="block font-bold">Images:</label>
        <div id="edit-images-container" class="space-y-2">
          ${validMedia.length > 0 ? validMedia.map((item) => `
            <div class="flex gap-2 edit-image-url-group">
              <input type="url" value="${item.url}" class="edit-image-url flex-1 p-2 border border-gray-300 rounded-xl">
              <button type="button" class="remove-edit-image-btn font-muted-color font-syncopate">X</button>
            </div>
          `).join("") : `
            <div class="flex gap-2 edit-image-url-group">
              <input type="url" placeholder="https://example.com/image.jpg" class="edit-image-url flex-1 p-2 border border-gray-300 rounded-xl">
              <button type="button" class="remove-edit-image-btn font-muted-color font-syncopate" style="display:none;">X</button>
            </div>
          `}
        </div>
        <button type="button" id="add-edit-image-btn" class="cta-primary-button uppercase">+ Add Image</button>
        <p id="edit-error-message" class="text-sm text-center text-red-500"></p>
        <button type="submit" class="cta-button w-full">Save Changes</button>
      </form>
    </div>
  </div>
  ` : ""}
`;
}