'use client';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Fee, Student } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

const getStatusBadge = (status: Fee['status']) => {
    switch (status) {
      case 'Paid':
        return <Badge variant="default" className="bg-green-500/80 text-white">Paid</Badge>;
      case 'Unpaid':
        return <Badge variant="secondary">Unpaid</Badge>;
      case 'Overdue':
        return <Badge variant="destructive">Overdue</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
};

export function FeesTable({ fees, students }: { fees: Fee[], students: Student[] }) {
  
  const getStudentName = (studentId: string) => {
    return students.find(s => s.id === studentId)?.name || 'Unknown Student';
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Due Date</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fees.map((fee) => (
            <TableRow key={fee.id}>
              <TableCell className="font-medium">{getStudentName(fee.studentId)}</TableCell>
              <TableCell>${fee.amount.toFixed(2)}</TableCell>
              <TableCell>{fee.dueDate}</TableCell>
              <TableCell>{getStatusBadge(fee.status)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
