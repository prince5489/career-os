import { createContext, useContext, useState, useRef } from "react";
import {
  getStoredAuthUser,
  setStoredAuthUser,
  clearStoredAuthUser,
  isAuthRemembered
} from "../utils/storage";
import { defaultUser } from "../data/initialData";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getStoredAuthUser());
  const [loading, setLoading] = useState(false);
  const rememberMeRef = useRef(isAuthRemembered());

  const login = async (email, _password, rememberMe = true) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 450));

    const cleanEmail = (email || defaultUser.email).trim();
    const formattedName =
      cleanEmail.toLowerCase() === defaultUser.email.toLowerCase()
        ? defaultUser.name
        : cleanEmail
            .split("@")[0]
            .replace(/[._-]+/g, " ")
            .replace(/(^\w|\s\w)/g, (m) => m.toUpperCase());

    const loggedUser = {
      ...defaultUser,
      email: cleanEmail,
      name: formattedName
    };

    rememberMeRef.current = rememberMe;
    setUser(loggedUser);
    setStoredAuthUser(loggedUser, rememberMe);
    setLoading(false);
    return { success: true, user: loggedUser };
  };

  const loginDemo = async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    rememberMeRef.current = true;
    setUser(defaultUser);
    setStoredAuthUser(defaultUser, true);
    setLoading(false);
    return { success: true, user: defaultUser };
  };

  const signup = async ({ name, email }) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const newUser = {
      ...defaultUser,
      id: `usr_${Date.now()}`,
      name: (name || "New Member").trim(),
      email: (email || "member@example.com").trim()
    };

    rememberMeRef.current = true;
    setUser(newUser);
    setStoredAuthUser(newUser, true);
    setLoading(false);
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    clearStoredAuthUser();
  };

  const updateProfile = (updatedFields) => {
    const updated = { ...user, ...updatedFields };
    setUser(updated);
    setStoredAuthUser(updated, rememberMeRef.current);
    return updated;
  };

  const forgotPassword = async (email) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true, message: `Password reset link sent to ${email}` };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        login,
        loginDemo,
        signup,
        logout,
        updateProfile,
        forgotPassword
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
