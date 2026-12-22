// Base API configuration (ready for a real backend via .env)
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Standard fetch wrapper used when connecting to a real backend server
export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("simpleshop_token");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || errorData.message || "API request failed");
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
