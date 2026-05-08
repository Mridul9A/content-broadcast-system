import DashboardLayout from "@/layouts/DashboardLayout";
import ContentTable from "@/components/tables/ContentTable";

const mockContent = [
  {
    id: 1,
    title: "Physics Notes",
    subject: "Physics",
    status: "pending",
  },
  {
    id: 2,
    title: "Math Chapter 5",
    subject: "Math",
    status: "approved",
  },
  {
    id: 3,
    title: "Chemistry Diagram",
    subject: "Chemistry",
    status: "rejected",
  },
];

export default function MyContentPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">
          My Content
        </h1>

        <ContentTable data={mockContent} />
      </div>
    </DashboardLayout>
  );
}