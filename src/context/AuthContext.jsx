import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  const login = (user, userToken, userRole) => {
    setCustomer(user);
    setToken(userToken);
    setRole(userRole);
  };

  const logout = () => {
    setCustomer(null);
    setToken(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider
      value={{ customer, token, role, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}