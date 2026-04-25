import { loginUser } from "../api/auth.js";

export function loginPage() {
	const app = document.getElementById("app");
	app.innerHTML = `<div class="container flex flex-col items-center m-60 mx-auto p-5 bg-white border-radius rounded-xl shadow max-w-md">
<h1 class="text-2xl font-syncopate font-bold mb-4">Login</h1>
    <form id="login-form" class="space-y-4">
        <label for="email" class="block">Email:</label>
        <input type="email" id="email" name="email" placeholder="jane.doe@stud.noroff.no" required class="w-full p-2 border border-gray-300 border-radius rounded-xl">
        <label for="password" class="block">Password:</label>
        <input type="password" id="password" name="password" placeholder="********" required class="w-full p-2 border border-gray-300 border-radius rounded-xl">
        <button type="submit" class="w-full p-2 bg-yellow-500 text-white border-radius rounded-xl">Login</button>
        <p id="error-message" class="text-sm text-center text-red-500"></p>
        <p class="text-sm text-center text-gray-600">Don't have an account? <a href="#/register" class="font-bold text-blue-500">Register here</a></p>
        </form>
</div>`;
	handleLogin();
}

function handleLogin() {
	const form = document.getElementById("login-form");
	const errorMessage = document.getElementById("error-message");

	form.addEventListener("submit", async (event) => {
		event.preventDefault();

		const email = document.getElementById("email").value.trim();
		const password = document.getElementById("password").value.trim();

		try {
			await loginUser({ email, password });
			window.location.hash = "#/listings";
		} catch (error) {
			errorMessage.textContent = error.message;
		}
	});
}
