"use client";

import Sidebar from "@/components/common/Sidebar";

import Navbar from "@/components/common/Navbar";

export default function DashboardLayout({
  children,
}) {
  return (
    <div className="min-h-screen bg-gray-50 lg:flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex flex-1 flex-col">
        <Navbar />

        <main className="p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}