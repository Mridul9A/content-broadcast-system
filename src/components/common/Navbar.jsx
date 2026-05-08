"use client";

import { Bell } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between border-b bg-white px-6 py-4">
      <div>
        <h2 className="text-xl font-semibold">
          Welcome, {user?.role}
        </h2>

        <p className="text-sm text-gray-500">
          Manage your content efficiently
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button className="rounded-full p-2 hover:bg-gray-100">
          <Bell size={20} />
        </button>

        <Button variant="outline" onClick={logout}>
          Logout
        </Button>
      </div>
    </header>
  );
}