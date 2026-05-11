import { formatBidDate, getBidDateValue } from "../utils/bidHelpers.js";

export function renderBidHistory(bids) {
  if (!Array.isArray(bids) || bids.length === 0) {
    return `<p class="font-primary-color">No bids placed yet.</p>`;
  }

  return `
    <ul class="space-y-3">
      ${bids.map((bid) => `
        <li class="bg-white border border-gray-200 rounded-xl p-4 flex justify-between items-center gap-4">
          <div class="flex items-center gap-3 min-w-0">
            ${bid.bidder?.avatar?.url
              ? `<img src="${bid.bidder.avatar.url}" alt="${bid.bidder?.name || "Bidder"}'s avatar" class="w-8 h-8 rounded-full object-cover border border-gray-200">`
              : `<div class="w-8 h-8 rounded-full bg-gray-300 flex-shrink-0"></div>`}
            <div class="min-w-0">
              <p class="font-semibold text-sm truncate">${bid.bidder?.name || "Unknown Bidder"}</p>
              <p class="text-xs font-secondary-color">${formatBidDate(getBidDateValue(bid))}</p>
            </div>
          </div>
          <p class="font-semibold text-sm whitespace-nowrap">${bid.amount} NOK</p>
        </li>
      `).join("")}
    </ul>
  `;
}
