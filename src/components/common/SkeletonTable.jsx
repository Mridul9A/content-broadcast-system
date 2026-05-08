import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonTable() {
  return (
    <div className="space-y-4">
      {Array.from({
        length: 5,
      }).map((_, index) => (
        <div
          key={index}
          className="flex gap-4 rounded-xl border p-4"
        >
          <Skeleton className="h-6 w-1/4" />

          <Skeleton className="h-6 w-1/4" />

          <Skeleton className="h-6 w-1/4" />

          <Skeleton className="h-6 w-24" />
        </div>
      ))}
    </div>
  );
}