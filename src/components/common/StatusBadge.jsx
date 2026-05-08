import { Badge } from "@/components/ui/badge";

export default function StatusBadge({ status }) {
  const statusStyles = {
    pending:
      "bg-yellow-100 text-yellow-700 border-yellow-200",

    approved:
      "bg-green-100 text-green-700 border-green-200",

    rejected:
      "bg-red-100 text-red-700 border-red-200",

    active:
      "bg-blue-100 text-blue-700 border-blue-200",

    expired:
      "bg-gray-100 text-gray-700 border-gray-200",
  };

  return (
    <Badge
      className={`capitalize ${statusStyles[status]}`}
    >
      {status}
    </Badge>
  );
}