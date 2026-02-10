'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Room, Student } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Button } from "../ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Label } from "../ui/label";

export function RoomsTable({ rooms, students, unassignedStudents }: { rooms: Room[], students: Student[], unassignedStudents: Student[] }) {

  const getOccupantsDetails = (occupantIds: string[]) => {
    return occupantIds.map(id => students.find(s => s.id === id)).filter(Boolean) as Student[];
  }

  return (
    <div className="rounded-md border">
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Room No.</TableHead>
                    <TableHead>Occupancy</TableHead>
                    <TableHead>Occupants</TableHead>
                    <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {rooms.map((room) => {
                    const occupantsDetails = getOccupantsDetails(room.occupants);
                    const occupancyPercentage = (room.occupants.length / room.capacity) * 100;
                    const canAllocate = room.occupants.length < room.capacity;

                    return (
                        <TableRow key={room.id}>
                            <TableCell className="font-medium">{room.roomNumber}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <Progress value={occupancyPercentage} className="w-[100px]" />
                                    <span className="text-sm text-muted-foreground">{room.occupants.length}/{room.capacity}</span>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex -space-x-2">
                                    {occupantsDetails.map(occupant => (
                                        <Avatar key={occupant.id} className="h-8 w-8 border-2 border-background">
                                            <AvatarImage src={occupant.avatarUrl} />
                                            <AvatarFallback>{occupant.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                        </Avatar>
                                    ))}
                                </div>
                            </TableCell>
                            <TableCell>
                                {canAllocate ? (
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button variant="outline" size="sm">Allocate Student</Button>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Allocate to Room {room.roomNumber}</DialogTitle>
                                                <DialogDescription>Select a student to assign to this room.</DialogDescription>
                                            </DialogHeader>
                                            <div className="space-y-4 py-4">
                                                <Label htmlFor="student-select">Unassigned Students</Label>
                                                <Select>
                                                    <SelectTrigger id="student-select">
                                                        <SelectValue placeholder="Select a student" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {unassignedStudents.map(student => (
                                                            <SelectItem key={student.id} value={student.id}>{student.name} ({student.studentId})</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                                <Button className="w-full">Confirm Allocation</Button>
                                            </div>
                                        </DialogContent>
                                    </Dialog>
                                ) : (
                                    <Button variant="outline" size="sm" disabled>Room Full</Button>
                                )}
                            </TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    </div>
  );
}
