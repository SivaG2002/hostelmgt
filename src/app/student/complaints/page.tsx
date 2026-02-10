import { getSession } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { complaints } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import type { Complaint } from "@/lib/types";
import { redirect } from "next/navigation";

const getStatusBadge = (status: Complaint['status']) => {
    switch (status) {
      case 'Resolved':
        return <Badge variant="default" className="bg-green-500/80 text-white">Resolved</Badge>;
      case 'In Progress':
        return <Badge variant="secondary" className="bg-blue-500/80 text-white">In Progress</Badge>;
      case 'Pending':
        return <Badge variant="destructive">Pending</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
};

export default async function StudentComplaintsPage() {
    const session = await getSession();
    if (!session) {
        redirect('/');
    }
    const studentComplaints = complaints.filter(c => c.studentId === session.id);

    return (
        <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Submit a Complaint</CardTitle>
                        <CardDescription>Have an issue? Let us know.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input id="title" placeholder="e.g., Leaky faucet in bathroom" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea id="description" placeholder="Please provide more details about the issue." rows={5} />
                            </div>
                            <Button className="w-full">Submit Complaint</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2">
                 <Card>
                    <CardHeader>
                        <CardTitle>My Complaint History</CardTitle>
                        <CardDescription>Track the status of your submitted complaints.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Complaint</TableHead>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {studentComplaints.length > 0 ? (
                                        studentComplaints.map(complaint => (
                                            <TableRow key={complaint.id}>
                                                <TableCell className="font-medium">{complaint.title}</TableCell>
                                                <TableCell>{complaint.date}</TableCell>
                                                <TableCell>{getStatusBadge(complaint.status)}</TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={3} className="text-center text-muted-foreground">You haven't submitted any complaints yet.</TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                 </Card>
            </div>
        </div>
    );
}
