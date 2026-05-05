import {registerPage} from "./pages/register.js";
import {loginPage} from "./pages/login.js";
import {listingsPage} from "./pages/listings.js";
import {createPage} from "./pages/create.js";
import {listingDetailsPage} from "./pages/listingDetail.js";
import {profilePage} from "./pages/profile.js";


export function router() {
    const hash = window.location.hash;
    if (hash === "#/register") {
        registerPage();
    } else if (hash === "#/login") {
        loginPage();
    } else if (hash === "#/listings") {
        listingsPage();
    } else if (hash === "#/create") {
        createPage();
    } 
    else if (hash.startsWith("#/edit/")) {
        const id = hash.split("/")[2];
        createPage(id);
    }
    else if (hash.startsWith("#/listing/")) {
        const id = hash.split("/")[2];
        listingDetailsPage(id);
    } else if (hash === "#/profile") {
        profilePage();
    } else {
        listingsPage();
    }
}
