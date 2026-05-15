import { handleRegister } from "../events/registerEvents.js";

export function registerPage() {
    const app = document.getElementById("app");
    app.innerHTML = `<div class="container flex flex-col justify-center items-center mt-16 mx-auto p-5 bg-white rounded-3xl shadow max-w-md">
<h1 class="font-syncopate text-2xl font-bold mb-4">Register</h1>
    <form id="register-form" class="space-y-4">
        <label for="name" class="block font-bold">Name:</label>
        <input type="text" id="name" name="name" placeholder="Your_Name" required class="w-full p-2 rounded-3xl">
        <label for="email" class="block font-bold">Email:</label>
        <input type="email" id="email" name="email" placeholder="email@stud.noroff.no" required class="w-full p-2 rounded-3xl">
        <label for="password" class="block font-bold">Password:</label>
        <input type="password" id="password" name="password" placeholder="********" required class="w-full p-2 rounded-3xl">
        <button type="submit" class="cta-button w-full">Register</button>
        <p id="error-message" class="text-sm text-center text-red-500"></p>
        <p class="text-sm text-center text-gray-600">Already have an account? <a href="#/login" class="font-bold primary-color">Login here</a></p>
        </form>
</div>`;
    handleRegister();
}

