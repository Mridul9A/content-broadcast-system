"use client";

import { useState } from "react";

import StatusBadge from "@/components/common/StatusBadge";

import { Button } from "@/components/ui/button";

export default function AllContentTable({
  data,
}) {
  const itemsPerPage = 5;

  const [page, setPage] =
    useState(1);

  const totalPages = Math.ceil(
    data.length / itemsPerPage
  );

  const paginatedData = data.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto rounded-2xl border bg-white">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4 text-left">
                Title
              </th>

              <th className="p-4 text-left">
                Subject
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Teacher
              </th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.map(
              (item) => (
                <tr
                  key={item.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {item.title}
                  </td>

                  <td className="p-4">
                    {item.subject}
                  </td>

                  <td className="p-4">
                    <StatusBadge
                      status={
                        item.status
                      }
                    />
                  </td>

                  <td className="p-4">
                    {item.teacher}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-end gap-3">
        <Button
          variant="outline"
          disabled={page === 1}
          onClick={() =>
            setPage(page - 1)
          }
        >
          Previous
        </Button>

        <span>
          Page {page} of{" "}
          {totalPages}
        </span>

        <Button
          variant="outline"
          disabled={
            page === totalPages
          }
          onClick={() =>
            setPage(page + 1)
          }
        >
          Next
        </Button>
      </div>
    </div>
  );
}