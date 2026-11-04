import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type AuthContextValue = { token: string | null; setToken: (token: string | null) => void };
const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() => localStorage.getItem("accessToken"));
  const setToken = (value: string | null) => {
    if (value) localStorage.setItem("accessToken", value);
    else localStorage.removeItem("accessToken");
    setTokenState(value);
  };
  const value = useMemo(() => ({ token, setToken }), [token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuthContext must be used inside AuthProvider");
  return context;
}
