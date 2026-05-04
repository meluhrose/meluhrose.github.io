export function saveToken(token) {
    localStorage.setItem("token", token);
}

export function getToken() {
    return localStorage.getItem("token");
}

export function clearToken() {
    localStorage.removeItem("token");
}

export function clearUser() {
    localStorage.removeItem("user");
}

export function saveUser(user) {
    localStorage.setItem("user", JSON.stringify(user));
}

export function getUser() {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
}

export function saveApiKey(key) {
    localStorage.setItem("apiKey", key);
}

export function getApiKey() {
    return localStorage.getItem("apiKey");
}

export function clearApiKey() {
    localStorage.removeItem("apiKey");
}
