export const USER_ROLES = [
  "user",
  "admin",
  "clerk",
  "operator",
] as const;

export const ADMIN_ROLES = [
  "admin",
  "clerk",
  "operator",
] as const;

export type UserRole =
  (typeof USER_ROLES)[number];

export type AdminRole =
  (typeof ADMIN_ROLES)[number];

export type Permission =
  | "contact:read"
  | "contact:update"
  | "contact:delete"
  | "grievance:read"
  | "grievance:update"
  | "grievance:delete"
  | "user:read"
  | "user:update"
  | "user:delete"
  | "role:read"
  | "role:create"
  | "role:update-permissions";

export const ROLE_LABELS: Record<UserRole, string> = {
  user: "User",
  admin: "Admin",
  clerk: "Clerk",
  operator: "Operator",
};

export const ROLE_PERMISSIONS: Record<
  UserRole,
  Permission[]
> = {
  user: [],
  admin: [
    "contact:read",
    "contact:update",
    "contact:delete",
    "grievance:read",
    "grievance:update",
    "grievance:delete",
    "user:read",
    "user:update",
    "user:delete",
    "role:read",
    "role:create",
    "role:update-permissions",
  ],
  clerk: [
    "contact:read",
    "contact:update",
    "grievance:read",
    "grievance:update",
    "user:read",
    "role:read",
  ],
  operator: [
    "contact:read",
    "grievance:read",
    "user:read",
  ],
};

export function normalizeRole(
  role: unknown
): UserRole {
  if (
    typeof role === "string" &&
    USER_ROLES.includes(role as UserRole)
  ) {
    return role as UserRole;
  }

  return "user";
}

export function isAdminRole(role: unknown) {
  return ADMIN_ROLES.includes(
    normalizeRole(role) as AdminRole
  );
}

export function hasPermission(
  role: unknown,
  permission: Permission
) {
  return ROLE_PERMISSIONS[
    normalizeRole(role)
  ].includes(permission);
}
