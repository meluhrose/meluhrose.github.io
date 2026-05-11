import { getToken, getApiKey } from "../utils/storage.js";

export function createAuthHeaders(options = {}) {
	const { json = false } = options;
	const headers = {
		Authorization: `Bearer ${getToken()}`
	};

	const apiKey = getApiKey();

	if (apiKey) {
		headers["X-Noroff-API-Key"] = apiKey;
	}

	if (json) {
		headers["Content-Type"] = "application/json";
	}

	return headers;
}

export async function parseApiError(response, fallbackMessage) {
	const errorData = await response.json().catch(() => ({}));

	throw new Error(
		errorData.errors?.[0]?.message ||
		errorData.message ||
		fallbackMessage
	);
}
