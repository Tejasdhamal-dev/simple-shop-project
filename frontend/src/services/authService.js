import { apiRequest } from "./apiClient";
import {
  getStorageItem,
  setStorageItem,
  removeStorageItem,
} from "../utils/storage";

// [MOCK / LOCALSTORAGE - UNCOMMENT THIS IMPORT WHEN RUNNING WITHOUT BACKEND]
// import { DEFAULT_USERS } from "../data/users";

// const USERS_KEY = "simpleshop_users_v2"; // Uncomment for localStorage mode
const CURRENT_USER_KEY = "simpleshop_current_user";
const TOKEN_KEY = "simpleshop_token";

export const authService = {
  getCurrentUser() {
    return getStorageItem(CURRENT_USER_KEY, null);
  },

  // =========================================================================
  // [PYTHON BACKEND API - ACTIVE]
  // =========================================================================
  async login(email, password) {
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem(TOKEN_KEY, data.access_token);
      setStorageItem(CURRENT_USER_KEY, data.user);
      return { ok: true, user: data.user };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  },

  async signup(name, email, password) {
    try {
      const data = await apiRequest("/auth/signup", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });
      localStorage.setItem(TOKEN_KEY, data.access_token);
      setStorageItem(CURRENT_USER_KEY, data.user);
      return { ok: true, user: data.user };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  },

  async sendOtp(email) {
    try {
      const data = await apiRequest("/auth/send-otp", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      return { ok: true, demoOtp: data.demo_otp };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  },

  async verifyOtp(email, code) {
    try {
      await apiRequest("/auth/verify-otp", {
        method: "POST",
        body: JSON.stringify({ email, code }),
      });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  },

  async resetPassword(email, newPassword, otp) {
    try {
      await apiRequest("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ email, new_password: newPassword, otp }),
      });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  },

  async getAllUsers() {
    return apiRequest("/users");
  },

  async addUser(userData) {
    try {
      await apiRequest("/users", {
        method: "POST",
        body: JSON.stringify(userData),
      });
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  },

  async updateUser(originalEmail, userData) {
    try {
      const updated = await apiRequest(
        `/users/${encodeURIComponent(originalEmail)}`,
        {
          method: "PUT",
          body: JSON.stringify(userData),
        }
      );
      return { ok: true, updatedSession: updated };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  },

  async deleteUser(email) {
    return apiRequest(`/users/${encodeURIComponent(email)}`, {
      method: "DELETE",
    });
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    removeStorageItem(CURRENT_USER_KEY);
  },

  // =========================================================================
  // [MOCK / LOCALSTORAGE - COMMENT BACKEND ABOVE & UNCOMMENT THIS TO RUN LOCAL]
  // =========================================================================
  // login(email, password) {
  //   const users = getStorageItem(USERS_KEY, DEFAULT_USERS);
  //   const normalizedEmail = email.trim().toLowerCase();
  //   const found = users.find(
  //     (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
  //   );
  //   if (!found) return { ok: false, error: "Invalid email or password." };
  //   const sessionUser = { name: found.name, email: found.email, role: found.role || "customer" };
  //   setStorageItem(CURRENT_USER_KEY, sessionUser);
  //   return { ok: true, user: sessionUser };
  // },
  //
  // signup(name, email, password) {
  //   const users = getStorageItem(USERS_KEY, DEFAULT_USERS);
  //   const normalizedEmail = email.trim().toLowerCase();
  //   if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
  //     return { ok: false, error: "An account with this email already exists." };
  //   }
  //   const newUser = { name: name.trim(), email: normalizedEmail, password, role: "customer" };
  //   setStorageItem(USERS_KEY, [...users, newUser]);
  //   const sessionUser = { name: newUser.name, email: newUser.email, role: newUser.role };
  //   setStorageItem(CURRENT_USER_KEY, sessionUser);
  //   return { ok: true, user: sessionUser };
  // },
  //
  // emailExists(email) {
  //   const users = getStorageItem(USERS_KEY, DEFAULT_USERS);
  //   return users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  // },
  //
  // resetPassword(email, newPassword) {
  //   const users = getStorageItem(USERS_KEY, DEFAULT_USERS);
  //   const normalizedEmail = email.trim().toLowerCase();
  //   if (!users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
  //     return { ok: false, error: "No account found with that email." };
  //   }
  //   const updated = users.map((u) =>
  //     u.email.toLowerCase() === normalizedEmail ? { ...u, password: newPassword } : u
  //   );
  //   setStorageItem(USERS_KEY, updated);
  //   return { ok: true };
  // },
  //
  // getAllUsers() {
  //   return getStorageItem(USERS_KEY, DEFAULT_USERS).map(({ name, email, role }) => ({
  //     name, email, role: role || "customer",
  //   }));
  // },
  //
  // addUser({ name, email, password, role }) {
  //   const users = getStorageItem(USERS_KEY, DEFAULT_USERS);
  //   const normalizedEmail = email.trim().toLowerCase();
  //   if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
  //     return { ok: false, error: "A user with this email already exists." };
  //   }
  //   setStorageItem(USERS_KEY, [...users, {
  //     name: name.trim(),
  //     email: normalizedEmail,
  //     password: password || "password123",
  //     role: role === "admin" ? "admin" : "customer",
  //   }]);
  //   return { ok: true };
  // },
  //
  // updateUser(originalEmail, { name, email, password, role }) {
  //   const users = getStorageItem(USERS_KEY, DEFAULT_USERS);
  //   const normalizedEmail = email.trim().toLowerCase();
  //   const conflict = users.some(
  //     (u) => u.email.toLowerCase() === normalizedEmail && u.email.toLowerCase() !== originalEmail.toLowerCase()
  //   );
  //   if (conflict) return { ok: false, error: "Another user already uses that email." };
  //   const next = users.map((u) =>
  //     u.email.toLowerCase() !== originalEmail.toLowerCase()
  //       ? u
  //       : { ...u, name: name.trim(), email: normalizedEmail, password: password || u.password, role: role === "admin" ? "admin" : "customer" }
  //   );
  //   setStorageItem(USERS_KEY, next);
  //   return { ok: true, updatedSession: { name: name.trim(), email: normalizedEmail, role: role === "admin" ? "admin" : "customer" } };
  // },
  //
  // deleteUser(email) {
  //   const users = getStorageItem(USERS_KEY, DEFAULT_USERS);
  //   setStorageItem(USERS_KEY, users.filter((u) => u.email !== email));
  // },
  //
  // resetUsers() {
  //   setStorageItem(USERS_KEY, DEFAULT_USERS);
  // },
  //
  // logout() {
  //   removeStorageItem(CURRENT_USER_KEY);
  // },
};
