import { StudentsTable } from "@/components/admin/students-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { students } from "@/lib/data";
import { UserPlus } from "lucide-react";

export default function AdminStudentsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Manage Students</CardTitle>
            <CardDescription>View and manage all enrolled students.</CardDescription>
        </div>
        <Button>
            <UserPlus className="mr-2 h-4 w-4" />
            Add Student
        </Button>
      </CardHeader>
      <CardContent>
        <StudentsTable data={students} />
      </CardContent>
    </Card>
  );
}
