"use client";

import { Button } from "@/components/ui/button";

import StatusBadge from "@/components/common/StatusBadge";

export default function PendingTable({
  data,
  onApprove,
  onReject,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white">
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
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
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
                  status={item.status}
                />
              </td>

              <td className="flex gap-3 p-4">
                <Button
                  size="sm"
                  onClick={() =>
                    onApprove(item.id)
                  }
                >
                  Approve
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() =>
                    onReject(item.id)
                  }
                >
                  Reject
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}