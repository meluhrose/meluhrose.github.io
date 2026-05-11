import { loginUser } from "../api/auth.js";
import { fetchProfile } from "../api/profiles.js";
import { saveUser, getUser } from "../utils/storage.js";
import { updateNavbar } from "../main.js";

export function handleLogin() {
	const form = document.getElementById("login-form");
	const errorMessage = document.getElementById("error-message");

	form.addEventListener("submit", async (event) => {
		event.preventDefault();

		const email = document.getElementById("email").value.trim();
		const password = document.getElementById("password").value;

		try {
			await loginUser({ email, password });
			
			// Fetch Profile after login
			const user = getUser();
			if (user?.name) {
				const profileResult = await fetchProfile(user.name);
				if (profileResult?.data) {
					saveUser(profileResult.data);
				}
			}
			
			updateNavbar();
			
			window.location.hash = "#/listings";
		} catch (error) {
			errorMessage.textContent = error.message;
		}
	});
}
