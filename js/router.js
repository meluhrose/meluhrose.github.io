import {registerPage} from "./pages/register.js";
import {loginPage} from "./pages/login.js";
import {listingsPage} from "./pages/listings.js";
import {createPage} from "./pages/create.js";
import {listingDetailsPage} from "./pages/listingDetails.js";
import {profilePage} from "./pages/profile.js";

export function router() {
    const hash = window.location.hash;
    if (hash === "#/register") {
        registerPage();
    } else if (hash === "#/login") {
        loginPage();
    }
    if (hash === "#/listings") {
        listingsPage();
    } else if (hash === "#/create") {
        createPage();
    } else if (hash.startsWith("#/listing/")) {
        const id = hash.split("/")[2];
        listingDetailsPage(id);
    } else if (hash === "#/profile") {
        profilePage();
    }
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);