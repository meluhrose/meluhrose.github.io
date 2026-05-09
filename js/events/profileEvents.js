import { showMessage } from "../ui/showMessage.js";

export function initProfileEvents(profile) {
  const editBtn = document.getElementById("edit-profile-btn");

  if (!editBtn) return;

  editBtn.addEventListener("click", () => {
    showMessage("Edit profile coming soon", "info");
  });
}