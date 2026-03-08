/**
 * Centralized API URL configuration
 * Ensures the app works in both Local Dev (Port 8000) and Production (Domain/Proxy)
 */
export function getApiBaseUrl() {
    // 1. If explicitly set in environment variables (Best for Hosting)
    if (import.meta.env.VITE_API_URL) {
        return import.meta.env.VITE_API_URL;
    }

    // 2. In Production or Development (Using Vite Proxy)
    // By returning an empty string, the browser will append the request path to
    // the current origin (e.g. http://192.168.x.x:5173/api/...)
    // This perfectly routes through the Vite proxy, bypassing Windows Firewall!
    return "";
}
