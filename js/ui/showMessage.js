export function showMessage(message, type = "success", duration = 1400) {
	const existingMessage = document.getElementById("global-message");

	if (existingMessage) {
		existingMessage.remove();
	}

	const colorClasses =
		type === "error"
			? "border-red-200 text-red-500"
			: "border-green-200 text-green-600";

	const messageDiv = document.createElement("div");
	const card = document.createElement("div");
	const title = document.createElement("h2");
	const body = document.createElement("p");

	messageDiv.id = "global-message";
	messageDiv.className = "fixed inset-0 z-50 px-4 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-150";

	card.className = `bg-white rounded-3xl p-6 max-w-sm w-full shadow-lg transition-transform duration-150 scale-95 ${colorClasses}`;
	title.className = "text-xl font-syncopate uppercase mb-3 text-center";
	title.textContent = type === "error" ? "Error" : "Success";
	body.className = "text-center mb-6 text-black";
	body.textContent = String(message || "");
	card.append(title, body);
	messageDiv.appendChild(card);

	document.body.appendChild(messageDiv);

	requestAnimationFrame(() => {
		messageDiv.classList.remove("opacity-0");
		messageDiv.classList.add("opacity-100");
		if (card) {
			card.classList.remove("scale-95");
			card.classList.add("scale-100");
		}
	});

	setTimeout(() => {
		messageDiv.classList.remove("opacity-100");
		messageDiv.classList.add("opacity-0");
		if (card) {
			card.classList.remove("scale-100");
			card.classList.add("scale-95");
		}

		setTimeout(() => {
			messageDiv.remove();
		}, 150);
	}, duration);
}