/**
 * Get the base URL for the application
 * Uses network IP when available for mobile access
 */
export function getBaseUrl() {
    // For production, use the actual domain
    if (import.meta.env.PROD) {
        return window.location.origin;
    }

    // For development, check if we're on localhost
    const hostname = window.location.hostname;

    // If accessing via a network IP, public domain, or tunnel (e.g. ngrok), use that origin.
    // This allows the QR code to work globally without code changes.
    if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
        return window.location.origin;
    }

    // Only fallback to hardcoded IP if generating QR code from localhost
    // (so the mobile device can reach it)
    const NETWORK_IP = '192.168.43.218'; // Your computer's network IP
    const port = window.location.port;

    return `http://${NETWORK_IP}:${port}`;
}
