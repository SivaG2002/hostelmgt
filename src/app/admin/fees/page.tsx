import { FeesTable } from "@/components/admin/fees-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { fees, students } from "@/lib/data";

export default function AdminFeesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Fee Management</CardTitle>
        <CardDescription>Track and manage student fee payments.</CardDescription>
      </CardHeader>
      <CardContent>
        <FeesTable fees={fees} students={students} />
      </CardContent>
    </Card>
  );
}
