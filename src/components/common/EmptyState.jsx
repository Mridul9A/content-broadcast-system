import { Inbox } from "lucide-react";

export default function EmptyState({
  message = "No data available",
}) {
  return (
    <div className="flex h-72 flex-col items-center justify-center rounded-2xl border border-dashed bg-white">
      <Inbox
        size={60}
        className="mb-4 text-gray-400"
      />

      <p className="text-lg font-medium text-gray-500">
        {message}
      </p>
    </div>
  );
}