"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Upload,
  FileText,
  CheckCircle,
  FolderOpen,
} from "lucide-react";

import { useAuth } from "@/hooks/useAuth";

export default function Sidebar() {
  const pathname = usePathname();

  const { user } = useAuth();

  const teacherLinks = [
    {
      label: "Dashboard",
      href: "/teacher/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Upload",
      href: "/teacher/upload",
      icon: Upload,
    },
    {
      label: "My Content",
      href: "/teacher/my-content",
      icon: FileText,
    },
  ];

  const principalLinks = [
    {
      label: "Dashboard",
      href: "/principal/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Approvals",
      href: "/principal/approvals",
      icon: CheckCircle,
    },
    {
      label: "All Content",
      href: "/principal/all-content",
      icon: FolderOpen,
    },
  ];

  const links =
    user?.role === "teacher"
      ? teacherLinks
      : principalLinks;

  return (
    <aside className="hidden min-h-screen w-64 border-r bg-white lg:block">
      <div className="border-b p-6">
        <h1 className="text-2xl font-bold">
          Broadcast CMS
        </h1>
      </div>

      <nav className="space-y-2 p-4">
        {links.map((link) => {
          const Icon = link.icon;

          const active = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
                active
                  ? "bg-black text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              <Icon size={18} />

              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}