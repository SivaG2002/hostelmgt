import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { complaints, rooms, students } from "@/lib/data";
import { Building2, ListTodo, Users } from "lucide-react";

export default function AdminDashboardPage() {
  const totalStudents = students.length;
  const availableRooms = rooms.filter(r => r.occupants.length < r.capacity).length;
  const pendingComplaints = complaints.filter(c => c.status === 'Pending' || c.status === 'In Progress').length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
            <p className="text-xs text-muted-foreground">Currently enrolled in the system</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Rooms</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{availableRooms}</div>
            <p className="text-xs text-muted-foreground">Rooms with at least one vacant spot</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Complaints</CardTitle>
            <ListTodo className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingComplaints}</div>
            <p className="text-xs text-muted-foreground">Complaints awaiting resolution</p>
          </CardContent>
        </Card>
      </div>
       {/* Other dashboard components like charts and recent activity could be added here */}
    </div>
  );
}
