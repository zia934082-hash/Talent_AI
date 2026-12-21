import { createContext, useContext, useEffect, useState } from "react";
import { MOCK_USERS } from "../data/mockUsers";
import { ROLE_META } from "../utils/roleConfig";

const AuthContext = createContext();
const STORAGE_KEY = "talent_ai_user";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore user from localStorage on page refresh
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  const login = ({ email, password, role }) => {
    const found = MOCK_USERS.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase().trim() &&
        u.password === password &&
        u.role === role
    );

    if (!found) {
      // Give a helpful error
      const byEmail = MOCK_USERS.find(
        (u) => u.email.toLowerCase() === email.toLowerCase().trim()
      );
      if (!byEmail)
        return { success: false, message: "No account found with this email." };
      if (byEmail.password !== password)
        return { success: false, message: "Incorrect password. Try again." };
      return {
        success: false,
        message: `This account is a ${byEmail.role}. Please select the correct role.`,
      };
    }

    const safe = { ...found };
    delete safe.password;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
    setUser(safe);
    return { success: true, user: safe };
  };

  const register = ({ name, email, password, role }) => {
    const exists = MOCK_USERS.some(
      (u) => u.email.toLowerCase() === email.toLowerCase().trim()
    );
    if (exists) {
      return { success: false, message: "Email already registered. Try logging in." };
    }

    const newUser = {
      id: `u_${Date.now()}`,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      role,
      title: ROLE_META[role].label,
    };

    MOCK_USERS.push(newUser);
    const safe = { ...newUser };
    delete safe.password;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(safe));
    setUser(safe);
    return { success: true, user: safe };
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};