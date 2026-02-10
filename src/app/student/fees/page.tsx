import { getSession } from "@/actions/auth";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { fees } from "@/lib/data";
import type { Fee } from "@/lib/types";
import { CircleDollarSign } from "lucide-react";
import { redirect } from "next/navigation";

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

export default async function StudentFeesPage() {
    const session = await getSession();
    if (!session) {
        redirect('/');
    }
    const studentFees = fees.filter(f => f.studentId === session.id);
    const outstandingFee = studentFees.find(f => f.status === 'Unpaid' || f.status === 'Overdue');
    const paymentHistory = studentFees.filter(f => f.status === 'Paid');

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <CircleDollarSign className="h-5 w-5 text-primary" />
                        Current Fee Status
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {outstandingFee ? (
                        <div>
                            <p className="text-lg">You have an outstanding payment of <strong className="text-primary">${outstandingFee.amount.toFixed(2)}</strong>.</p>
                            <p>Status: {getStatusBadge(outstandingFee.status)}</p>
                            <p className="text-sm text-muted-foreground">Due Date: {outstandingFee.dueDate}</p>
                        </div>
                    ) : (
                        <p className="text-lg text-green-600">All your fees are paid. Thank you!</p>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Payment History</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Due Date</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {paymentHistory.length > 0 ? (
                                    paymentHistory.map(fee => (
                                        <TableRow key={fee.id}>
                                            <TableCell>${fee.amount.toFixed(2)}</TableCell>
                                            <TableCell>{fee.dueDate}</TableCell>
                                            <TableCell>{getStatusBadge(fee.status)}</TableCell>
                                        </TableRow>
                                    ))
                                ) : (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center text-muted-foreground">No payment history found.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
