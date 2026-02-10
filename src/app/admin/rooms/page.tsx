import { RoomsTable } from "@/components/admin/rooms-table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { rooms, students } from "@/lib/data";
import { Building2 } from "lucide-react";

export default function AdminRoomsPage() {
    const unassignedStudents = students.filter(s => !s.roomId);
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>Manage Rooms</CardTitle>
            <CardDescription>View room occupancy and assign students.</CardDescription>
        </div>
        <Button>
            <Building2 className="mr-2 h-4 w-4" />
            Add Room
        </Button>
      </CardHeader>
      <CardContent>
        <RoomsTable rooms={rooms} students={students} unassignedStudents={unassignedStudents} />
      </CardContent>
    </Card>
  );
}
