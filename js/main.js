import { router } from "./router.js";
import { getUser } from "./utils/storage.js";
import { isAuthenticated, logoutAndRedirect } from "./utils/authGuard.js";

let hasBoundGlobalMenuClose = false;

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

function setBidCredits() {
  const bidCreditsCount = document.getElementById("bid-credits-count");
  const mobileBidCreditsCount = document.getElementById("mobile-bid-credits-count");
  const user = getUser();

  const credits = user?.credits || "0";

  if (bidCreditsCount) {
    bidCreditsCount.textContent = credits;
  }

  if (mobileBidCreditsCount) {
    mobileBidCreditsCount.textContent = credits;
  }
}

function setupProfileMenuHandlers() {
	const profileMenuButton = document.getElementById("profile-menu-button");
	const profileMenu = document.getElementById("profile-menu");
	const logoutButton = document.getElementById("logout-button");

	if (!profileMenuButton || !profileMenu || !logoutButton) {
		return;
	}

	const menuLinks = profileMenu.querySelectorAll("a");

	profileMenuButton.onclick = (event) => {
		event.stopPropagation();

		const isHidden = profileMenu.classList.contains("hidden");

		profileMenu.classList.toggle("hidden");

		profileMenuButton.setAttribute(
			"aria-expanded",
			String(isHidden)
		);
	};

	menuLinks.forEach((link) => {
		link.addEventListener("click", () => {
			closeProfileMenu();
		});
	});

	if (!hasBoundGlobalMenuClose) {
		document.addEventListener("click", (event) => {
			const profileMenu = document.getElementById("profile-menu");

			const profileMenuButton = document.getElementById(
				"profile-menu-button"
			);

			if (!profileMenu || !profileMenuButton) {
				return;
			}

			if (
				!profileMenu.classList.contains("hidden") &&
				!profileMenu.contains(event.target) &&
				!profileMenuButton.contains(event.target)
			) {
				closeProfileMenu();
			}
		});

		hasBoundGlobalMenuClose = true;
	}

	logoutButton.onclick = () => {
		closeProfileMenu();
		updateNavbar();
		logoutAndRedirect("#/login");
	};
}

function updateNavbar() {
	const guestNav = document.getElementById("guest-nav");
	const userNav = document.getElementById("user-nav");
	const isLoggedIn = isAuthenticated();

	if (!guestNav || !userNav) {
		return;
	}

	if (isLoggedIn) {
		guestNav.classList.add("hidden");
		userNav.classList.remove("hidden");
		setAvatar();
		setupProfileMenuHandlers();
		setBidCredits();
	} else {
		guestNav.classList.remove("hidden");
		userNav.classList.add("hidden");
		setBidCredits();
		closeProfileMenu();
	}
}

export { updateNavbar };

async function initializeApp() {
	await router();
	updateNavbar();
}

window.addEventListener("load", async () => {
	await initializeApp();
});

window.addEventListener("hashchange", async () => {
	await router();
	updateNavbar();
});

window.addEventListener("user-updated", updateNavbar);
