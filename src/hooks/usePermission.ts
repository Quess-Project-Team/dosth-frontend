export function usePermission(permission: string) {
  const permissions: string[] = [];
  return permissions.includes(permission);
}
