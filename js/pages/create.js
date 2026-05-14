import { handleCreateListing } from "../events/listingEvents.js";

export function createPage() {
	const app = document.getElementById("app");
	app.innerHTML = `<div class="text-2xl font-syncopate font-bold text-center mb-4"><h1>Create Listing</h1></div>
	<div class="container flex flex-col items-center m-10 mx-auto p-5 bg-white border-radius rounded-xl shadow max-w-md">
	<form id="create-listing-form" class="space-y-4 w-full">
		<label for="title" class="block font-bold">Title:</label>
		<input type="text" id="title" name="title" placeholder="Enter listing title" required class="w-full p-2 border border-gray-300 border-radius rounded-3xl">
		<label for="description" class="block font-bold">Description:</label>
		<textarea id="description" name="description" placeholder="Enter listing description" required class="w-full p-2 border border-gray-300 border-radius rounded-3xl"></textarea>
		
		<label for="category" class="block font-bold">Category:</label>
		<select id="category" name="category" required class="w-full p-2 border border-gray-300 border-radius rounded-3xl bg-white font-secondary-color font-family-familjen">
			<option value="">Select category</option>
			<option value="electronics">Electronics</option>
			<option value="collectibles">Collectibles</option>
			<option value="antiques">Antiques</option>
			<option value="art">Art</option>
			<option value="toys">Toys</option>
			<option value="books">Books</option>
			<option value="music">Music</option>
			<option value="clothing">Clothing</option>
			<option value="other">Other</option>
			</select>
			
			<div class="flex justify-row items-center gap-5">
			<div class="flex-1 space-y-4">
			<label for="startingBid" class="block font-bold">Starting Bid (NOK):</label>
			<input type="number" id="startingBid" name="startingBid" placeholder="Enter starting bid value" required class="w-full p-2 border border-gray-300 border-radius rounded-3xl">
			</div>
			<div class="flex-1 ml-4 space-y-4">
			<label for="date" class="block font-bold">End Date:</label>
			<input type="datetime-local" id="date" name="date" required class="w-full p-2 border border-gray-300 border-radius rounded-3xl font-muted-color">
			</div>
			</div>
			
			<label class="block font-bold">Images:</label>
			<div id="images-container" class="space-y-2">
			<div class="flex gap-2 image-url-group">
			<input type="url" placeholder="https://example.com/image.jpg" class="image-url flex-1 p-2 border border-gray-300 border-radius rounded-3xl">
			</div>
			</div>
			<button type="button" id="add-image-btn" class="cta-primary-button font-syncopate">+ ADD IMAGE</button>
			<button type="submit" class="cta-button w-full">CREATE</button>
			<p id="error-message" class="text-sm text-center"></p>
	</form>
</div>`;

handleCreateListing();

}
