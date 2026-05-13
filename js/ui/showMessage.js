export function showMessage(message, type = "info") {
	const messageDiv = document.createElement("div");

	const colorClass =
		type === "error"
			? "bg-red-500"
			: type === "success"
				? "bg-green-500"
				: "primary-color";

	messageDiv.className = `fixed top-4 right-4 px-4 py-3 rounded-xl text-white shadow-lg z-50 ${colorClass}`;
	messageDiv.textContent = String(message || "");

	document.body.appendChild(messageDiv);

	setTimeout(() => {
		messageDiv.remove();
	}, 3000);
}
