import { router } from "./router.js";
import { clearToken, clearUser, clearApiKey, getToken, getUser } from "./utils/storage.js";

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

	profileMenuButton.onclick = (event) => {
		event.stopPropagation();
		const isHidden = profileMenu.classList.contains("hidden");
		profileMenu.classList.toggle("hidden");
		profileMenuButton.setAttribute("aria-expanded", String(isHidden));
	};

	if (!hasBoundGlobalMenuClose) {
		document.addEventListener("click", (event) => {
			if (
	!profileMenu.classList.contains("hidden") &&
	!profileMenu.contains(event.target) &&
	!profileMenuButton.contains(event.target)
) {
	closeProfileMenu();
}
				closeProfileMenu();
		}	);
		hasBoundGlobalMenuClose = true;
	}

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
		setBidCredits();
	} else {
		guestNav.classList.remove("hidden");
		userNav.classList.add("hidden");
		setBidCredits();
		closeProfileMenu();
	}
}

export { updateNavbar };

window.addEventListener("load", async () => {
	await router();
	updateNavbar();
});

window.addEventListener("hashchange", async () => {
	await router();
	updateNavbar();
});

window.addEventListener("user-updated", updateNavbar);
