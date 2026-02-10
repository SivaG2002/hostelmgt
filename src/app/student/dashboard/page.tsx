import { getSession } from "@/actions/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { fees, getRoomById, getUserById, students } from "@/lib/data";
import type { Student } from "@/lib/types";
import { BedDouble, CircleDollarSign, User } from "lucide-react";
import { redirect } from "next/navigation";

export default async function StudentDashboardPage() {
  const session = await getSession();
  if (!session) {
    redirect('/');
  }
  
  const student = getUserById(session.id) as Student | undefined;
  
  if (!student) {
    return <div>Student not found.</div>;
  }

  const room = student.roomId ? getRoomById(student.roomId) : null;
  const studentFees = fees.find(f => f.studentId === student.id);
  
  const initials = student.name.split(' ').map((n) => n[0]).join('');

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            My Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Avatar className="h-20 w-20 border">
            <AvatarImage src={student.avatarUrl} alt={student.name} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h3 className="text-xl font-semibold">{student.name}</h3>
            <p className="text-sm text-muted-foreground">{student.email}</p>
            <p className="text-sm text-muted-foreground">ID: {student.studentId}</p>
          </div>
        </CardContent>
      </Card>
      
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BedDouble className="h-5 w-5 text-primary" />
              Room Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            {room ? (
              <div>
                <p><strong>Room Number:</strong> {room.roomNumber}</p>
                <p className="text-sm text-muted-foreground">You are currently allocated to this room.</p>
              </div>
            ) : (
              <p className="text-muted-foreground">You are not allocated to a room yet.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CircleDollarSign className="h-5 w-5 text-primary" />
              Fee Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            {studentFees ? (
              <div>
                <p>Your current fee status is: 
                  <Badge 
                    variant={studentFees.status === 'Paid' ? 'default' : studentFees.status === 'Overdue' ? 'destructive' : 'secondary'} 
                    className="ml-2 bg-primary/20 text-primary-foreground"
                  >
                    {studentFees.status}
                  </Badge>
                </p>
                <p className="text-sm text-muted-foreground mt-2">Amount: ${studentFees.amount} | Due Date: {studentFees.dueDate}</p>
              </div>
            ) : (
               <p className="text-muted-foreground">No fee information available.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
