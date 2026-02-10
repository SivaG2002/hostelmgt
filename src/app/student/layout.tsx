import { getSession } from "@/actions/auth";
import { StudentLayoutContent } from "@/components/student/student-layout";
import { UserNav } from "@/components/user-nav";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export default async function LayoutForStudent({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session || session.role !== 'student') {
    redirect('/');
  }

  return <StudentLayoutContent userNav={<Suspense fallback={<div>Loading...</div>}><UserNav /></Suspense>}>{children}</StudentLayoutContent>;
}
