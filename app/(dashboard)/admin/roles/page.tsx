"use client";

import {
  FormEvent,
  useMemo,
  useState,
} from "react";
import {
  Check,
  KeyRound,
  MessageSquareText,
  Plus,
  Save,
  Search,
  ShieldCheck,
  TriangleAlert,
  UsersRound,
  X,
} from "lucide-react";

import AdminAccessDenied from "@/components/admin/AdminAccessDenied";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCurrentUser } from "@/hooks/use-users";
import { hasPermission } from "@/lib/admin-roles";

type PermissionGroupKey =
  | "contacts"
  | "grievances"
  | "roles"
  | "users";

type Permission = {
  key: string;
  title: string;
  description: string;
  group: PermissionGroupKey;
};

type Role = {
  key: string;
  name: string;
  description: string;
  system: boolean;
  iconClassName: string;
  permissions: string[];
};

const permissionGroups: {
  key: PermissionGroupKey;
  title: string;
  icon: typeof MessageSquareText;
}[] = [
  {
    key: "contacts",
    title: "Contact Submissions",
    icon: MessageSquareText,
  },
  {
    key: "grievances",
    title: "Public Grievances",
    icon: TriangleAlert,
  },
  {
    key: "roles",
    title: "Roles & Permissions",
    icon: KeyRound,
  },
  {
    key: "users",
    title: "Users",
    icon: UsersRound,
  },
];

const permissions: Permission[] = [
  {
    key: "contact:delete",
    title: "Delete contacts",
    description: "Remove contact submissions",
    group: "contacts",
  },
  {
    key: "contact:read",
    title: "View contacts",
    description: "Open contact submission records",
    group: "contacts",
  },
  {
    key: "contact:update",
    title: "Update contact status",
    description: "Edit contact submission details",
    group: "contacts",
  },
  {
    key: "grievance:delete",
    title: "Delete grievances",
    description: "Remove public grievance records",
    group: "grievances",
  },
  {
    key: "grievance:read",
    title: "View grievances",
    description: "Open public grievance records",
    group: "grievances",
  },
  {
    key: "grievance:update",
    title: "Update grievance status",
    description: "Edit grievance details",
    group: "grievances",
  },
  {
    key: "role:create",
    title: "Create roles",
    description: "Add custom access roles",
    group: "roles",
  },
  {
    key: "role:read",
    title: "View roles",
    description: "Open role and permission settings",
    group: "roles",
  },
  {
    key: "role:update-permissions",
    title: "Edit role permissions",
    description: "Change allowed operations",
    group: "roles",
  },
  {
    key: "user:delete",
    title: "Delete users",
    description: "Remove signed-up users",
    group: "users",
  },
  {
    key: "user:read",
    title: "View signed-up users",
    description: "Open Clerk webhook users",
    group: "users",
  },
  {
    key: "user:update",
    title: "Update users",
    description: "Edit user role and profile data",
    group: "users",
  },
];

const allPermissionKeys =
  permissions.map(permission => permission.key);

const initialRoles: Role[] = [
  {
    key: "admin",
    name: "Administrator",
    description: "Full dashboard access with every available operation.",
    system: true,
    iconClassName: "bg-rose-500 text-white",
    permissions: allPermissionKeys,
  },
  {
    key: "head_clerk",
    name: "Head Clerk",
    description: "Can review and update contacts and grievances.",
    system: true,
    iconClassName: "bg-blue-600 text-white",
    permissions: [
      "contact:read",
      "contact:update",
      "grievance:read",
      "grievance:update",
      "role:read",
      "role:update-permissions",
      "user:read",
    ],
  },
  {
    key: "computer_operator",
    name: "Computer Operator",
    description: "Can view citizen records and support routine desk work.",
    system: true,
    iconClassName: "bg-sky-500 text-white",
    permissions: [
      "contact:read",
      "grievance:read",
      "user:read",
    ],
  },
];

function createRoleKey(
  roleName: string,
  existingRoles: Role[]
) {
  const baseKey =
    roleName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "") || "custom_role";

  let nextKey = baseKey;
  let index = 2;

  while (
    existingRoles.some(role => role.key === nextKey)
  ) {
    nextKey = `${baseKey}_${index}`;
    index += 1;
  }

  return nextKey;
}

export default function AdminRolesPage() {
  const [roles, setRoles] =
    useState<Role[]>(initialRoles);
  const [
    selectedRoleKey,
    setSelectedRoleKey,
  ] = useState("head_clerk");
  const [searchValue, setSearchValue] =
    useState("");
  const [showCreateRole, setShowCreateRole] =
    useState(false);
  const [newRoleName, setNewRoleName] =
    useState("");
  const [
    newRoleDescription,
    setNewRoleDescription,
  ] = useState("");
  const [saveMessage, setSaveMessage] =
    useState("");
  const { data: currentUser } = useCurrentUser();
  const canReadRoles = hasPermission(
    currentUser?.role,
    "role:read"
  );
  const canCreateRole = hasPermission(
    currentUser?.role,
    "role:create"
  );
  const canUpdatePermissions = hasPermission(
    currentUser?.role,
    "role:update-permissions"
  );

  const selectedRole =
    roles.find(role => role.key === selectedRoleKey) ??
    roles[0];

  const selectedPermissions = useMemo(
    () => new Set(selectedRole.permissions),
    [selectedRole.permissions]
  );

  const normalizedSearch =
    searchValue.trim().toLowerCase();

  const filteredRoles = useMemo(() => {
    if (!normalizedSearch) {
      return roles;
    }

    return roles.filter(role => {
      return [
        role.name,
        role.key,
        role.description,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);
    });
  }, [normalizedSearch, roles]);

  const filteredPermissions = useMemo(() => {
    if (!normalizedSearch) {
      return permissions;
    }

    return permissions.filter(permission => {
      return [
        permission.title,
        permission.key,
        permission.description,
        permission.group,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);
    });
  }, [normalizedSearch]);

  function getGroupPermissions(
    groupKey: PermissionGroupKey
  ) {
    return filteredPermissions.filter(
      permission => permission.group === groupKey
    );
  }

  function getRolePermissionCount(
    role: Role,
    groupKey?: PermissionGroupKey
  ) {
    if (!groupKey) {
      return role.permissions.length;
    }

    const groupPermissionKeys = permissions
      .filter(permission => permission.group === groupKey)
      .map(permission => permission.key);

    return role.permissions.filter(permissionKey =>
      groupPermissionKeys.includes(permissionKey)
    ).length;
  }

  function togglePermission(permissionKey: string) {
    if (!canUpdatePermissions) {
      return;
    }

    setSaveMessage("");

    setRoles(previousRoles =>
      previousRoles.map(role => {
        if (role.key !== selectedRole.key) {
          return role;
        }

        const hasPermission =
          role.permissions.includes(permissionKey);

        return {
          ...role,
          permissions: hasPermission
            ? role.permissions.filter(
                item => item !== permissionKey
              )
            : [...role.permissions, permissionKey],
        };
      })
    );
  }

  function handleCreateRole(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!canCreateRole) {
      return;
    }

    const trimmedName = newRoleName.trim();

    if (!trimmedName) {
      return;
    }

    const roleKey = createRoleKey(
      trimmedName,
      roles
    );

    const createdRole: Role = {
      key: roleKey,
      name: trimmedName,
      description:
        newRoleDescription.trim() ||
        "Custom access role for dashboard users.",
      system: false,
      iconClassName: "bg-violet-500 text-white",
      permissions: ["contact:read", "grievance:read"],
    };

    setRoles(previousRoles => [
      ...previousRoles,
      createdRole,
    ]);
    setSelectedRoleKey(roleKey);
    setNewRoleName("");
    setNewRoleDescription("");
    setShowCreateRole(false);
    setSaveMessage(
      "New role created locally. Connect backend APIs to persist it."
    );
  }

  function handleSave() {
    if (!canUpdatePermissions) {
      return;
    }

    setSaveMessage(
      "Changes saved in this frontend view. Backend persistence is pending."
    );
  }

  if (currentUser && !canReadRoles) {
    return (
      <AdminAccessDenied description="Your role does not have role:read permission." />
    );
  }

  return (
    <main className="p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
              <KeyRound className="h-7 w-7" />
            </div>

            <div>
              <p className="text-sm font-semibold text-blue-600">
                Access Control
              </p>

              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Roles & Permissions
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Create roles, edit role details, and decide what operations
                each role can perform.
              </p>
            </div>
          </div>

          <Button
            type="button"
            onClick={handleSave}
            disabled={!canUpdatePermissions}
            className="h-11 rounded-xl bg-blue-600 px-4 text-white hover:bg-blue-700"
          >
            <Save className="h-4 w-4" />
            Save changes
          </Button>
        </div>

        {saveMessage && (
          <div className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            {saveMessage}
          </div>
        )}

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium text-slate-500">
              {roles.length} records found
            </p>

            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <Input
                type="search"
                value={searchValue}
                onChange={event =>
                  setSearchValue(event.target.value)
                }
                placeholder="Search role or permission"
                className="h-11 rounded-xl pl-10"
              />
            </div>
          </div>

          <div className="grid min-h-[620px] lg:grid-cols-[minmax(320px,0.9fr)_minmax(0,1.25fr)]">
            <aside className="border-b border-slate-200 p-5 lg:border-b-0 lg:border-r">
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                      <ShieldCheck className="h-5 w-5" />
                    </div>

                    <div>
                      <h2 className="font-bold text-slate-900">
                        Create role
                      </h2>

                      <p className="text-xs font-medium text-slate-500">
                        Open the form in this panel.
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={() =>
                      setShowCreateRole(true)
                    }
                    disabled={!canCreateRole}
                    className="h-10 rounded-xl bg-blue-600 px-4 text-white hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4" />
                    New role
                  </Button>
                </div>

                {showCreateRole && (
                  <form
                    onSubmit={handleCreateRole}
                    className="mt-4 grid gap-3 rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-bold text-slate-900">
                        New role details
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          setShowCreateRole(false)
                        }
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        aria-label="Close create role form"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="role-name">
                        Role name
                      </Label>

                      <Input
                        id="role-name"
                        value={newRoleName}
                        onChange={event =>
                          setNewRoleName(
                            event.target.value
                          )
                        }
                        placeholder="Example: Tax Clerk"
                      />
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="role-description">
                        Description
                      </Label>

                      <Input
                        id="role-description"
                        value={newRoleDescription}
                        onChange={event =>
                          setNewRoleDescription(
                            event.target.value
                          )
                        }
                        placeholder="Short role purpose"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="h-10 w-fit rounded-xl bg-slate-900 px-4 text-white hover:bg-blue-700"
                    >
                      Create role
                    </Button>
                  </form>
                )}
              </div>

              <div className="mt-6">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Available Roles ({filteredRoles.length})
                </p>

                <div className="space-y-3">
                  {filteredRoles.map(role => {
                    const isSelected =
                      role.key === selectedRole.key;

                    return (
                      <button
                        key={role.key}
                        type="button"
                        onClick={() =>
                          setSelectedRoleKey(role.key)
                        }
                        className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left shadow-sm transition ${
                          isSelected
                            ? "border-blue-300 bg-blue-50 ring-1 ring-blue-200"
                            : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${role.iconClassName}`}
                          >
                            <ShieldCheck className="h-5 w-5" />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate font-bold text-slate-900">
                              {role.name}
                            </p>

                            <p className="truncate text-xs font-medium text-slate-500">
                              {role.key}
                            </p>
                          </div>
                        </div>

                        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-bold uppercase text-slate-500">
                          {role.system
                            ? "System"
                            : "Custom"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            <section className="min-w-0">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                  <div>
                    <h2 className="text-2xl font-bold">
                      {selectedRole.name}
                    </h2>

                    <p className="mt-1 text-sm font-semibold text-blue-100">
                      key: {selectedRole.key}
                    </p>

                    <p className="mt-3 max-w-2xl text-sm font-medium text-blue-50">
                      {selectedRole.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold uppercase">
                      {getRolePermissionCount(selectedRole)} Permissions
                    </span>

                    <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold uppercase">
                      {selectedRole.system
                        ? "System Role"
                        : "Custom Role"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-5 p-5 sm:p-6">
                <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-800">
                  Select operations to add or remove, then click Save changes.
                </div>

                {permissionGroups.map(group => {
                  const groupPermissions =
                    getGroupPermissions(group.key);
                  const Icon = group.icon;

                  if (groupPermissions.length === 0) {
                    return null;
                  }

                  return (
                    <PermissionSection
                      key={group.key}
                      title={group.title}
                      icon={Icon}
                      selectedCount={getRolePermissionCount(
                        selectedRole,
                        group.key
                      )}
                      totalCount={
                        permissions.filter(
                          permission =>
                            permission.group === group.key
                        ).length
                      }
                    >
                      {groupPermissions.map(permission => {
                        const isChecked =
                          selectedPermissions.has(
                            permission.key
                          );

                        return (
                          <button
                            key={permission.key}
                            type="button"
                            disabled={!canUpdatePermissions}
                            onClick={() =>
                              togglePermission(
                                permission.key
                              )
                            }
                            className={`flex min-h-16 items-center gap-3 rounded-2xl border p-4 text-left transition ${
                              isChecked
                                ? "border-blue-200 bg-blue-50 text-blue-800"
                                : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-slate-50"
                            } ${
                              !canUpdatePermissions
                                ? "cursor-not-allowed opacity-60"
                                : ""
                            }`}
                          >
                            <span
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border ${
                                isChecked
                                  ? "border-blue-600 bg-blue-600 text-white"
                                  : "border-slate-200 bg-slate-100 text-transparent"
                              }`}
                            >
                              <Check className="h-4 w-4" />
                            </span>

                            <span className="min-w-0">
                              <span className="block font-bold">
                                {permission.title}
                              </span>

                              <span className="mt-0.5 block text-xs font-medium opacity-70">
                                {permission.key}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </PermissionSection>
                  );
                })}
              </div>
            </section>
          </div>
        </section>
      </div>
    </main>
  );
}

function PermissionSection({
  title,
  icon: Icon,
  selectedCount,
  totalCount,
  children,
}: {
  title: string;
  icon: typeof MessageSquareText;
  selectedCount: number;
  totalCount: number;
  children: React.ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 bg-slate-50 px-4 py-3">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-blue-600" />

          <h3 className="font-bold text-slate-900">
            {title}
          </h3>
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
          {selectedCount}/{totalCount}
        </span>
      </div>

      <div className="grid gap-3 p-4 md:grid-cols-2">
        {children}
      </div>
    </section>
  );
}
