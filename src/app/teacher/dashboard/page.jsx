import ProtectedRoute from "@/components/common/ProtectedRoute";

import DashboardLayout from "@/layouts/DashboardLayout";

import StatsCard from "@/components/dashboard/StatsCard";

export default function TeacherDashboardPage() {
  return (
    <ProtectedRoute
      allowedRoles={["teacher"]}
    >
      <DashboardLayout>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">
            Teacher Dashboard
          </h1>

          <div className="grid gap-6 md:grid-cols-4">
            <StatsCard
              title="Total Uploads"
              value={24}
            />

            <StatsCard
              title="Pending"
              value={5}
            />

            <StatsCard
              title="Approved"
              value={15}
            />

            <StatsCard
              title="Rejected"
              value={4}
            />
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}