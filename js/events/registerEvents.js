import { registerUser } from "../api/auth.js";
import { showMessage } from "../ui/showMessage.js";

export function handleRegister() {
    const form = document.getElementById("register-form");
    const errorMessage = document.getElementById("error-message");

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (errorMessage) {
            errorMessage.textContent = "";
        }

        if (!email.endsWith("@stud.noroff.no")) {
            if (errorMessage) {
                errorMessage.textContent = "Email must be a valid stud.noroff.no address.";
            }
            return;
        }

        if (password.length < 8) {
            if (errorMessage) {
                errorMessage.textContent = "Password must be at least 8 characters long.";
            }
            return;
        }

        try {
            const userData = { name, email, password };
            await registerUser(userData);

            showMessage("Registration successful! Please log in.", "success", 1200);

            setTimeout(() => {
            window.location.hash = "#/login";
        }, 1200);

        } catch (error) {
            const apiErrors = error.data?.errors || [];
            const apiMessage = apiErrors[0]?.message || error.data?.message || error.message || "";

            console.error("Registration error:", apiMessage, error.data || error);

            if (apiMessage.includes("Profile already exists")) {
                if (errorMessage) {
                    errorMessage.textContent = `The Profile "${name}" is already taken.`;
                }
                return;
            }

            if (apiMessage.includes("Email already exists") || apiMessage.includes("already in use")) {
                if (errorMessage) {
                    errorMessage.textContent = `The email "${email}" is already registered.`;
                }
                return;
            }

            if (errorMessage) {
                errorMessage.textContent = apiMessage || "Registration failed. Please try again.";
            }
        }
    });
}
