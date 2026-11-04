export function useAuth() {
  const token = localStorage.getItem("accessToken");
  return { isAuthenticated: Boolean(token), token };
}
