// Centralized API Base URL configuration
export const API_BASE_URL = import.meta.env.PROD
    ? "https://newsxpose-backend.onrender.com" // Update to your actual LIVE backend domain
    : `http://${window.location.hostname}:8000`; // Dynamic Localhost & Mobile Phone IP Support!
