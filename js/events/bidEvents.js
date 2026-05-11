import { fetchBids } from "../api/bids.js";

export function initBidEvents(listingId, onBidPlaced = () => {}) {
    const bidForm = document.getElementById("bid-form");
    const bidInput = document.getElementById("bid-amount");
    const errorMsg = document.getElementById("bid-error");

    if (!bidForm || !bidInput || !errorMsg) {
        return;
    }

    bidForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const amount = bidInput.value.trim();
        const amountNumber = Number(amount);
        const minBid = Number(bidForm.dataset.minBid || 1);

        if (!amount || Number.isNaN(amountNumber) || amountNumber <= 0) {
            errorMsg.textContent = "Please enter a valid bid amount";
            return;
        }

        if (amountNumber < minBid) {
            errorMsg.textContent = `Bid must be at least ${minBid} NOK`;
            return;
        }

        try {
            await fetchBids(listingId, amountNumber);
            errorMsg.textContent = "";
            onBidPlaced();
        } catch (error) {
            errorMsg.textContent = error.message;
        }
    });
}

