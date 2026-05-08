import DashboardLayout from "@/layouts/DashboardLayout";
import UploadContentForm from "@/components/forms/UploadContentForm";

export default function UploadPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">
          Upload Content
        </h1>

        <div className="rounded-2xl bg-white p-6 shadow">
          <UploadContentForm />
        </div>
      </div>
    </DashboardLayout>
  );
}