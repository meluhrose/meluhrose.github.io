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

export function sortBidsByDate(bids) {
  return [...bids].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
}