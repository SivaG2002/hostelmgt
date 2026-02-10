import { getSession } from "@/actions/auth";
import { AdminLayoutContent } from "@/components/admin/admin-layout";
import { UserNav } from "@/components/user-nav";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export default async function LayoutForAdmin({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session || session.role !== 'admin') {
    redirect('/');
  }

  return <AdminLayoutContent userNav={<Suspense fallback={<div>Loading...</div>}><UserNav /></Suspense>}>{children}</AdminLayoutContent>;
}
