import { AlertCircle } from "lucide-react";

export default function ErrorState({
  message = "Something went wrong",
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
      <AlertCircle size={22} />

      <p>{message}</p>
    </div>
  );
}