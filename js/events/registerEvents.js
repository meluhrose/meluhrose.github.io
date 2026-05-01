import { registerUser } from "../api/auth.js";

export function handleRegister() {
    const form = document.getElementById("register-form");
    const errorMessage = document.getElementById("error-message");

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (!email.endsWith("@stud.noroff.no")) {
            errorMessage.textContent = "Email must be a valid stud.noroff.no address.";
            return;
        }

        if (password.length < 8) {
            errorMessage.textContent = "Password must be at least 8 characters long.";
            return;
        }

        try {
            await registerUser({ name, email, password });
            window.location.hash = "#/login";
        } catch (error) {
            errorMessage.textContent = error.message;
        }
    });
}
