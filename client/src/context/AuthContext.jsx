import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest("/api/auth/me")
      .then(({ user: currentUser }) => setUser(currentUser))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async ({ email, password, role }) => {
    try {
      const { user: authenticatedUser } = await apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password, role }),
      });
      setUser(authenticatedUser);
      return { success: true, user: authenticatedUser };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const register = async ({ name, email, password, role }) => {
    try {
      const {
        user: registeredUser,
        requiresApproval,
      } = await apiRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password, role }),
      });
      if (!requiresApproval) setUser(registeredUser);
      return { success: true, user: registeredUser, requiresApproval };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const logout = () => {
    apiRequest("/api/auth/logout", { method: "POST" }).catch(() => {});
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateSessionUser: setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};