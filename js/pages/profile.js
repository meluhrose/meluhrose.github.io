import { fetchProfile } from "../api/profiles.js";
import { getUser, saveUser } from "../utils/storage.js";
import { renderProfile } from "../ui/renderProfile.js";
import { initProfileEvents } from "../events/profileEvents.js";

export async function profilePage() {
  const app = document.getElementById("app");

  const currentUser = getUser();

  if (!currentUser?.name) {
    window.location.hash = "#/login";
    return;
  }

  app.innerHTML = `
    <p class="text-center p-6">
      Loading profile...
    </p>
  `;

  try {
    const result = await fetchProfile(currentUser.name);

    const profile = result.data;

    const renderAndUpdateProfile = (profileData) => {
      app.innerHTML = renderProfile(profileData);
      initProfileEvents(profileData, renderAndUpdateProfile);
    };

    // Update stored user with latest profile data
    saveUser({ ...currentUser, ...profile });

    renderAndUpdateProfile(profile);

  } catch (error) {
    console.error(error);

    app.innerHTML = `
      <p class="text-red-500 text-center p-6">
        Failed to load profile
      </p>
    `;
  }
}