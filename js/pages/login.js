import { handleLogin } from "../events/loginEvents.js";

export function loginPage() {
	const app = document.getElementById("app");
	app.innerHTML = `<div class="container flex flex-col items-center m-60 mx-auto p-5 bg-white border-radius rounded-xl shadow max-w-md">
<h1 class="text-2xl font-syncopate font-bold mb-4">Login</h1>
    <form id="login-form" class="space-y-4">
        <label for="email" class="block font-bold">Email:</label>
        <input type="email" id="email" name="email" placeholder="jane.doe@stud.noroff.no" required class="w-full p-2 border border-gray-300 border-radius rounded-xl">
        <label for="password" class="block font-bold">Password:</label>
        <input type="password" id="password" name="password" placeholder="********" required class="w-full p-2 border border-gray-300 border-radius rounded-xl">
        <button type="submit" class="cta-button w-full">Login</button>
        <p id="error-message" class="text-sm text-center text-red-500"></p>
        <p class="text-sm text-center text-gray-600">Don't have an account? <a href="#/register" class="font-bold primary-color">Register here</a></p>
        </form>
</div>`;
	handleLogin();
}

