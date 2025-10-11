"use client";

import AuthGuard from "@/utils/authGuard";

export default function SettingsPage() {
  return (
    <AuthGuard requiredRoles={["admin", "manager"]}>
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Settings</h1>
        <p>
          This is a protected settings page that only admins and managers can
          access.
        </p>
      </div>
    </AuthGuard>
  );
}
