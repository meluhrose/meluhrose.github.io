//Events related to profile editiing and updating.

import { updateProfile } from "../api/profiles.js";
import { getUser, saveUser } from "../utils/storage.js";

export function initProfileEvents(profile, onProfileUpdated = () => {}) {
  const editBtn = document.getElementById("edit-profile-btn");
  const modal = document.getElementById("edit-profile-modal");
  const closeBtn = document.getElementById("close-profile-modal");
  const form = document.getElementById("edit-profile-form");

  const bioInput = document.getElementById("edit-bio");
  const avatarInput = document.getElementById("edit-avatar");
  const bannerInput = document.getElementById("edit-banner");

  if (!editBtn || !modal || !closeBtn || !form || !bioInput || !avatarInput || !bannerInput) {
    return;
  }

  function openModal() {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  }

  function closeModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    }
    
    editBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      const result = await updateProfile(profile.name, {
        bio: bioInput.value.trim(),
        avatar: {
          url: avatarInput.value.trim(),
        },
        banner: {
          url: bannerInput.value.trim(),
        },
      });

      const currentUser = getUser() || {};
      const updatedUser = { ...currentUser, ...result.data };
      saveUser(updatedUser);

      const updatedProfileForView = {
        ...profile,
        ...result.data,
        listings: profile?.listings || [],
        bids: profile?.bids || []
      };

      closeModal();

      onProfileUpdated(updatedProfileForView);

    } catch (error) {
      console.error(error);
      alert(error.message || "Failed to update profile");
    }
  });
}