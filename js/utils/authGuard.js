import { clearApiKey, clearToken, clearUser, getToken, getUser } from "../utils/storage.js";

export function isAuthenticated() {
	return Boolean(getToken() && getUser());
}

export function requireAuth(redirectTo = "#/login") {
	if (!isAuthenticated()) {
		window.location.hash = redirectTo;
		return false;
	}

	return true;
}

export function requireGuest(redirectTo = "#/listings") {
	if (isAuthenticated()) {
		window.location.hash = redirectTo;
		return false;
	}

	return true;
}

export function getRequiredUser(redirectTo = "#/login") {
	const user = getUser();

	if (!user?.name) {
		window.location.hash = redirectTo;
		return null;
	}

	return user;
}

export function logoutAndRedirect(redirectTo = "#/login") {
	clearToken();
	clearUser();
	clearApiKey();
	window.location.hash = redirectTo;
}
