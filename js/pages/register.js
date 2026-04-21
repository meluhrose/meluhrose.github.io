import { registerUser } from "../api/auth.js";

export function registerPage() {
    const app = document.getElementById("app");
    app.innerHTML = `<div class="flex flex-col items-center mt-16 mx-auto p-5 bg-white rounded-xl shadow max-w-md">
<h1 class="text-2xl font-bold mb-4">Register</h1>
    <form id="register-form" class="space-y-4">
        <label for="name" class="block">Name:</label>
        <input type="text" id="name" name="name" placeholder="Jane Doe" required class="w-full p-2 border border-gray-300 rounded-xl">
        <label for="email" class="block">Email:</label>
        <input type="email" id="email" name="email" placeholder="jane.doe@stud.noroff.no" required class="w-full p-2 border border-gray-300 rounded-xl">
        <label for="password" class="block">Password:</label>
        <input type="password" id="password" name="password" placeholder="********" required class="w-full p-2 border border-gray-300 rounded-xl">
        <button type="submit" class="w-full p-2 bg-yellow-500 text-white rounded-xl">Register</button>
        <p id="error-message" class="text-sm text-center text-red-500"></p>
        <p class="text-sm text-center text-gray-600">Already have an account? <a href="#/login" class="font-bold text-blue-500">Login here</a></p>
        </form>
</div>`;
    handleRegister();
}

function handleRegister() {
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

        try {
            await registerUser({ name, email, password });
            window.location.hash = "#/login";
        } catch (error) {
            errorMessage.textContent = error.message;
        }
    });
}
