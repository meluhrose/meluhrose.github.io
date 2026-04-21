export function listingDetailsPage(id) {
	const app = document.getElementById("app");
	app.innerHTML = `<div><h1>Listing Detail</h1><p>ID: ${id}</p></div>`;
}
