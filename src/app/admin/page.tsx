import { getCMSData } from "@/lib/cms-store";
import { AdminCMSClient } from "@/components/admin/admin-cms-client";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const initialData = await getCMSData();
  return <AdminCMSClient initialData={initialData} />;
}
