//Utility function to have a countdown timer for the listings page

export function startCountdown(endDate, elementId = "countdown") {
  const countdownElement = document.getElementById(elementId);

  if (!countdownElement) {
    return () => {};
  }

  function updateCountdown() {
    const now = new Date().getTime();
    const end = new Date(endDate).getTime();
    const distance = end - now;

    if (distance <= 0) {
      countdownElement.textContent = "Auction ended";
      clearInterval(intervalId);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    countdownElement.textContent = `Ends in ${days} days ${hours} hrs. ${minutes} min. ${seconds} sec.`;
  }

  const intervalId = setInterval(updateCountdown, 1000);
  updateCountdown();

  return () => clearInterval(intervalId);
}