import { getBidStats, sortBidsByDate } from "../utils/bidHelpers.js";
import { renderBidHistory } from "../ui/renderBidList.js";

export function renderListingDetail(listing) {
    const { bids, startingBidValue, currentBidValue } = getBidStats(listing);
    const sortedBids = sortBidsByDate(bids);
    const media = Array.isArray(listing.media) ? listing.media : [];
    const validMedia = media.filter((item) => item?.url);
    const hasGallery = validMedia.length > 1;
    const image = validMedia[0]?.url ?? "https://placehold.co/600x400";
    const imageAlt = validMedia[0]?.alt || listing.title;
    const currentBidLabel = `${currentBidValue}`;
    const bidHistoryMarkup = renderBidHistory(sortedBids);

  return `
    <div class="max-w-4xl m-6 mx-auto">
      <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div class="w-full order-1 lg:order-none">
          <img id="listing-main-image" src="${image}" alt="${imageAlt}" class="w-full h-96 object-cover rounded-3xl mb-3 border border-2 border-gray-200">

          ${hasGallery ? `
            <div id="listing-gallery" class="grid grid-cols-4 sm:grid-cols-5 gap-2">
              ${validMedia.map((item, index) => `
                <button
                  type="button"
                  class="listing-gallery-thumb overflow-hidden border rounded-3xl border-2 ${index === 0 ? "border-[#77C0D9]" : "border-gray-200"}"
                  data-image-url="${item.url}"
                  data-image-alt="${item.alt || listing.title}"
                  aria-label="View image ${index + 1}"
                >
                  <img src="${item.url}" alt="${item.alt || listing.title}" class="w-full h-20 object-cover rounded-3xl">
                </button>
              `).join("")}
            </div>
          ` : ""}

        </div>

        <div class="container border border-2 rounded-3xl border-gray-200 w-full p-6 flex flex-col order-2 lg:order-none lg:row-span-2">
          <h1 class="text-3xl font-bold font-primary mb-2">${listing.title}</h1>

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

          <div class="mb-6 p-6">
            <div class="mb-4 font-bold text-center">
              <p>Current Bid: <span class="primary-color text-lg">${currentBidLabel} NOK</span></p>
            </div>

            <div class="mb-6 flex flex-col gap-4" id="bid-section">
              <input type="number" id="bid-amount" disabled placeholder="Your bid in NOK" class="w-full p-2 border border-gray-300 rounded-xl mt-4 mb-2">
              <button id="place-bid-btn" class="cta-button w-full" disabled>Bid</button>
              <a href="#/login" id="login-to-bid-link" class="text-sm text-center font-secondary-color block mt-2">Login to place a bid</a>
            </div>
          </div>
        </div>

        <div class="container flex flex-col border border-2 border-gray-200 rounded-3xl p-6 order-3 lg:order-none">
          <h2 class="text-2xl font-syncopate mb-4">Bid History</h2>
          <div class="max-h-80 overflow-y-auto pr-1">
            ${bidHistoryMarkup}
          </div>
        </div>
      </div>

    </div>
  `;
}