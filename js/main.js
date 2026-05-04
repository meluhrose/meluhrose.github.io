import { router } from "./router.js";
import { clearToken, clearUser, clearApiKey, getToken, getUser } from "./utils/storage.js";

function closeProfileMenu() {
	const profileMenu = document.getElementById("profile-menu");
	const profileMenuButton = document.getElementById("profile-menu-button");

	if (!profileMenu || !profileMenuButton) {
		return;
	}

	profileMenu.classList.add("hidden");
	profileMenuButton.setAttribute("aria-expanded", "false");
}

function setAvatar() {
	const profileAvatar = document.getElementById("profile-avatar");
	const user = getUser();

	if (!profileAvatar) {
		return;
	}

	const avatarUrl = user?.avatar?.url || user?.avatar || "https://placehold.co/80x80";
	profileAvatar.src = avatarUrl;
	profileAvatar.alt = user?.name ? `${user.name} avatar` : "Profile avatar";
}

function setupProfileMenuHandlers() {
	const profileMenuButton = document.getElementById("profile-menu-button");
	const profileMenu = document.getElementById("profile-menu");
	const logoutButton = document.getElementById("logout-button");

	if (!profileMenuButton || !profileMenu || !logoutButton) {
		return;
	}

	profileMenuButton.onclick = (event) => {
		event.stopPropagation();
		const isHidden = profileMenu.classList.contains("hidden");
		profileMenu.classList.toggle("hidden");
		profileMenuButton.setAttribute("aria-expanded", String(isHidden));
	};

	document.onclick = (event) => {
		if (!profileMenu.classList.contains("hidden") && !profileMenu.contains(event.target)) {
			closeProfileMenu();
		}
	};

	logoutButton.onclick = () => {
		clearToken();
		clearUser();
		clearApiKey();
		closeProfileMenu();
		updateNavbar();
		window.location.hash = "#/login";
	};
}

function updateNavbar() {
	const guestNav = document.getElementById("guest-nav");
	const userNav = document.getElementById("user-nav");
	const isLoggedIn = Boolean(getToken() && getUser());

	if (!guestNav || !userNav) {
		return;
	}

	if (isLoggedIn) {
		guestNav.classList.add("hidden");
		userNav.classList.remove("hidden");
		setAvatar();
		setupProfileMenuHandlers();
	} else {
		guestNav.classList.remove("hidden");
		userNav.classList.add("hidden");
		closeProfileMenu();
	}
}

window.addEventListener("load", () => {
	updateNavbar();
	router();
});

window.addEventListener("hashchange", () => {
	updateNavbar();
	router();
});