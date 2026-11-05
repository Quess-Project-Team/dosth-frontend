import { tokenStorage } from "../utils/tokenStorage";

export function useAuth() {
  const token = tokenStorage.getAccessToken();
  const isAuthenticated = Boolean(token && tokenStorage.getUserRole() === "ADMIN");
  return { isAuthenticated, token: isAuthenticated ? token : null };
}
