import ProtectedRoute from "@/components/common/ProtectedRoute";

import DashboardLayout from "@/layouts/DashboardLayout";

import StatsCard from "@/components/dashboard/StatsCard";

export default function PrincipalDashboardPage() {
  return (
    <ProtectedRoute
      allowedRoles={["principal"]}
    >
      <DashboardLayout>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">
            Principal Dashboard
          </h1>

          <div className="grid gap-6 md:grid-cols-4">
            <StatsCard
              title="Total Content"
              value={120}
            />

            <StatsCard
              title="Pending"
              value={20}
            />

            <StatsCard
              title="Approved"
              value={80}
            />

            <StatsCard
              title="Rejected"
              value={20}
            />
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}