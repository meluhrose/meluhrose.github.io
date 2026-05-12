import { registerPage } from "./pages/register.js";
import { loginPage } from "./pages/login.js";
import { listingsPage } from "./pages/listings.js";
import { createPage } from "./pages/create.js";
import { listingDetailsPage } from "./pages/listingDetail.js";
import { profilePage } from "./pages/profile.js";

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
        registerPage();
    } else if (hash === "#/login") {
        loginPage();
    } else if (hash === "#/listings") {
        await listingsPage();
    } else if (hash === "#/create") {
        await createPage();
    } else if (hash.startsWith("#/edit/")) {
        const id = hash.split("/")[2];
        await createPage(id);
    } else if (hash.startsWith("#/listing/")) {
        const id = hash.split("/")[2];
        await listingDetailsPage(id);
    } else if (hash === "#/profile") {
        await profilePage();
    } else {
        await listingsPage(); 
    }
}