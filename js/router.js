import { registerPage } from "./pages/register.js";
import { loginPage } from "./pages/login.js";
import { listingsPage } from "./pages/listings.js";
import { createPage } from "./pages/create.js";
import { listingDetailsPage } from "./pages/listingDetail.js";
import { profilePage } from "./pages/profile.js";
import { requireAuth, requireGuest } from "./utils/authGuard.js";

export async function router() {
    const hash = window.location.hash;

    if (!hash) {
        const path = window.location.pathname;
        const supported = ["/register", "/login", "/listings", "/create", "/profile"];

        if (
            supported.includes(path) ||
            path.startsWith("/edit/") ||
            path.startsWith("/listing/")
        ) {
            const newHash = `#${path}`;
            if (hash !== newHash) {
                window.location.hash = newHash;
                return; 
            }
        }
    }

    if (hash === "#/register") {
        if (!requireGuest("#/listings")) {
            return;
        }
        registerPage();
    } else if (hash === "#/login") {
        if (!requireGuest("#/listings")) {
            return;
        }
        loginPage();
    } else if (hash === "#/listings") {
        await listingsPage();
    } else if (hash === "#/create") {
        if (!requireAuth("#/login")) {
            return;
        }
        await createPage();
    } else if (hash.startsWith("#/edit/")) {
        if (!requireAuth("#/login")) {
            return;
        }
        const id = hash.split("/")[2];
        await createPage(id);
    } else if (hash.startsWith("#/listing/")) {
        const id = hash.split("/")[2];
        await listingDetailsPage(id);
    } else if (hash === "#/profile") {
        if (!requireAuth("#/login")) {
            return;
        }
        await profilePage();
    } else {
        await listingsPage(); 
    }
}