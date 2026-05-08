"use client";

import { useState } from "react";

import DashboardLayout from "@/layouts/DashboardLayout";

import PendingTable from "@/components/tables/PendingTable";

import RejectModal from "@/components/modals/RejectModal";

import { toast } from "sonner";

const initialContent = [
  {
    id: 1,
    title: "Physics Notes",
    subject: "Physics",
    status: "pending",
  },

  {
    id: 2,
    title: "Math Notes",
    subject: "Math",
    status: "pending",
  },
];

export default function ApprovalsPage() {
  const [content, setContent] =
    useState(initialContent);

  const [open, setOpen] =
    useState(false);

  const [selectedId, setSelectedId] =
    useState(null);

  const handleApprove = (id) => {
    setContent((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: "approved",
            }
          : item
      )
    );

    toast.success(
      "Content approved"
    );
  };

  const handleRejectClick = (
    id
  ) => {
    setSelectedId(id);

    setOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">
          Pending Approvals
        </h1>

        <PendingTable
          data={content}
          onApprove={handleApprove}
          onReject={handleRejectClick}
        />

        <RejectModal
          open={open}
          onClose={() =>
            setOpen(false)
          }
          contentId={selectedId}
        />
      </div>
    </DashboardLayout>
  );
}