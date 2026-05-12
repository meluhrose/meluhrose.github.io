export function renderListingCard(listing) {
  const image =
    listing.media?.[0]?.url ??
    "https://placehold.co/600x400?text=No+Image";

  const alt = listing.media?.[0]?.alt || listing.title;
  const description = listing.description || "No description available.";
  const bids = listing._count?.bids ?? 0;
  const renderIndex = listing._renderIndex ?? 0;
  const category = listing.category ?? "other";
  const hasCurrentBid = listing.currentBid !== null && listing.currentBid !== undefined;
  const currentBidLabel = hasCurrentBid ? `${listing.currentBid} NOK` : "N/A";

  return `
    <a href="#/listing/${listing.id}" class="listing-item block cursor-pointer rounded-xl shadow overflow-hidden bg-white" data-title="${listing.title}" data-bids="${bids}" data-ends-at="${listing.endsAt}" data-created-at="${listing.createdAt || ""}" data-index="${renderIndex}" data-category="${category}">

      <img src="${image}" alt="${alt}" 
        class="block w-full h-56 object-cover"
        style="border-top-left-radius: 0.75rem; border-top-right-radius: 0.75rem;">

      <div class="p-4 flex flex-col">
      <h2 class="font-bold text-lg text-left mb-2">${listing.title}</h2>

      <p class="font-secondary-color text-left mb-4 line-clamp-2">${description}</p>

      <div class="flex justify-between text-sm font-secondary-color w-full mb-2 py-2">
        <div>
          Current Bid 
          <span class="primary-color text-lg font-bold block text-left">
            ${currentBidLabel}
          </span>
        </div>

        <div class="font-secondary-color text-right">
          Bids 
          <span class="font-primary-color font-bold text-lg block text-right">${bids}</span>
        </div>
      </div>

      <div class="font-secondary-color mt-auto flex justify-start items-center gap-2 w-full">
        <svg style="width:14px;height:14px;flex-shrink:0;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <span id="countdown-${listing.id}"></span>
      </div>
        </div>

    </a>
  `;
}