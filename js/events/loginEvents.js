import { loginUser } from "../api/auth.js";

export function handleLogin() {
	const form = document.getElementById("login-form");
	const errorMessage = document.getElementById("error-message");

	form.addEventListener("submit", async (event) => {
		event.preventDefault();

		const email = document.getElementById("email").value.trim();
		const password = document.getElementById("password").value;

		try {
			await loginUser({ email, password });
			window.location.hash = "#/listings";
		} catch (error) {
			errorMessage.textContent = error.message;
		}
	});
}
