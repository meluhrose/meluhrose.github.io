export function getBidStats(listing) {
  const bids = listing.bids ?? [];

  const bidAmounts = bids
    .map((bid) => Number(bid?.amount))
    .filter((amount) => Number.isFinite(amount));

  const parsedStartingBid = Number(listing.startingBid);

  const startingBidValue = Number.isFinite(parsedStartingBid)
    ? parsedStartingBid
    : bidAmounts.length > 0
      ? Math.min(...bidAmounts)
      : 0;

  const currentBidValue = bidAmounts.length > 0
    ? Math.max(...bidAmounts)
    : startingBidValue;

  return {
    bids,
    startingBidValue,
    currentBidValue,
  };
}

export function getBidDateValue(bid) {
  return bid?.createdAt || bid?.created || bid?.updatedAt || bid?.updated || 0;
}

export function formatBidDate(dateValue) {
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return date.toLocaleString();
}

export function getBidListingId(bid) {
  return (
    bid?.listing?.id ||
    bid?.listingId ||
    bid?.listing_id ||
    bid?.auctionListing?.id ||
    bid?.item?.id ||
    null
  );
}

export function getBidListingTitle(bid) {
  return (
    bid?.listing?.title ||
    bid?.listing?.name ||
    bid?.listing?.productName ||
    bid?.listingTitle ||
    bid?.listing_name ||
    bid?.auctionListing?.title ||
    bid?.auctionListing?.name ||
    bid?.item?.title ||
    bid?.item?.name ||
    null
  );
}

export function sortBidsByDate(bids) {
  return [...bids].sort(
    (a, b) => new Date(getBidDateValue(b)) - new Date(getBidDateValue(a))
  );
}