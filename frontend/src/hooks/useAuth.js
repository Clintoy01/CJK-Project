import { useState } from "react";

export function useAuth() {
  // Check if a valid session already exists on load
  const [user, setUser] = useState(() => {
    try {
      const token = sessionStorage.getItem("auth_token");
      const saved = sessionStorage.getItem("auth_user");
      if (token && saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return null;
  });

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    sessionStorage.removeItem("auth_token");
    sessionStorage.removeItem("auth_user");
    setUser(null);
  };

  return { user, login, logout };
}
