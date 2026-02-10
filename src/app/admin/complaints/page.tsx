import { ComplaintsTable } from "@/components/admin/complaints-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { complaints, students } from "@/lib/data";

export default function AdminComplaintsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Complaint Management</CardTitle>
        <CardDescription>View and resolve student complaints.</CardDescription>
      </CardHeader>
      <CardContent>
        <ComplaintsTable complaints={complaints} students={students} />
      </CardContent>
    </Card>
  );
}
