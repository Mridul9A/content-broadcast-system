import { Card, CardContent } from "@/components/ui/card";

export default function StatsCard({
  title,
  value,
  icon: Icon,
}) {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <p className="text-sm text-gray-500">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {value}
          </h2>
        </div>

        {Icon && (
          <div className="rounded-full bg-gray-100 p-3">
            <Icon size={24} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}