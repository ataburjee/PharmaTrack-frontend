import { create } from "zustand";

export const useAuth = create((set, get) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  isAuthenticated: !!localStorage.getItem("token"),

  // ✅ Login
  login: (userData, token) => {
    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.setItem("token", token);

    set({
      user: userData,
      token: token,
      isAuthenticated: true,
    });
  },

  // ✅ Logout
  logout: () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    set({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  },

  // ✅ Refresh authentication (called on app load or route change)
  refreshAuth: () => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser && storedToken) {
      set({
        user: JSON.parse(storedUser),
        token: storedToken,
        isAuthenticated: true,
      });
    } else {
      set({
        user: null,
        token: null,
        isAuthenticated: false,
      });
    }
  },

  // ✅ Explicit function to check auth status
  isAuthenticatedUser: () => {
    const { token } = get();
    return !!token && !!localStorage.getItem("token");
  },
}));
