"use client";

import { useMemo, useState } from "react";

import DashboardLayout from "@/layouts/DashboardLayout";

import AllContentTable from "@/components/tables/AllContentTable";

const allContent = [
  {
    id: 1,
    title: "Physics Notes",
    subject: "Physics",
    status: "approved",
    teacher: "Mridul",
  },

  {
    id: 2,
    title: "Math Notes",
    subject: "Math",
    status: "pending",
    teacher: "Aman",
  },

  {
    id: 3,
    title: "Chemistry Notes",
    subject: "Chemistry",
    status: "rejected",
    teacher: "Rohit",
  },
];

export default function AllContentPage() {
  const [search, setSearch] =
    useState("");

  const [status, setStatus] =
    useState("all");

  const filteredData = useMemo(() => {
    return allContent.filter((item) => {
      const matchesSearch =
        item.title
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === "all"
          ? true
          : item.status === status;

      return (
        matchesSearch &&
        matchesStatus
      );
    });
  }, [search, status]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">
          All Content
        </h1>

        {/* Filters */}
        <div className="flex flex-col gap-4 md:flex-row">
          <input
            type="text"
            placeholder="Search content..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="rounded-xl border p-3"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            className="rounded-xl border p-3"
          >
            <option value="all">
              All
            </option>

            <option value="pending">
              Pending
            </option>

            <option value="approved">
              Approved
            </option>

            <option value="rejected">
              Rejected
            </option>
          </select>
        </div>

        <AllContentTable
          data={filteredData}
        />
      </div>
    </DashboardLayout>
  );
}