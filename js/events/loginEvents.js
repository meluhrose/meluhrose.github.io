import { loginUser } from "../api/auth.js";
import { fetchProfile } from "../api/profiles.js";
import { saveUser, getUser } from "../utils/storage.js";
import { updateNavbar } from "../main.js";
import { showMessage } from "../ui/showMessage.js";

export function handleLogin() {
	const form = document.getElementById("login-form");
	const errorMessage = document.getElementById("error-message");

	form.addEventListener("submit", async (event) => {
		event.preventDefault();

		const email = document.getElementById("email").value.trim();
		const password = document.getElementById("password").value;

		if (errorMessage) {
			errorMessage.textContent = "";
		}

		try {
			await loginUser({ email, password });
			showMessage("Login successful!", "success", 900);
			updateNavbar();
			window.location.hash = "#/listings";

			// Enrich stored user profile without blocking navigation.
			const user = getUser();
			if (user?.name) {
				fetchProfile(user.name)
					.then((profileResult) => {
						if (profileResult?.data) {
							saveUser(profileResult.data);
							updateNavbar();
						}
					})
					.catch((profileError) => {
						console.error("Unable to refresh profile after login:", profileError);
					});
			}
		} catch (error) {
			if (errorMessage) {
				errorMessage.textContent = error.message || "Login failed.";
			}
		}
	});
}
