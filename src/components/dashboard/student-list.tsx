'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FilePen, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { students as initialStudents, type Student } from '@/lib/data';

function getAttendanceBadgeVariant(
  attendance: number
): 'default' | 'secondary' | 'destructive' {
  if (attendance >= 95) return 'default';
  if (attendance >= 80) return 'secondary';
  return 'destructive';
}

export function StudentList() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const handleUpdateStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingStudent) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const updatedStudent = {
      ...editingStudent,
      name: formData.get('name') as string,
      class: formData.get('class') as string,
      attendance: Number(formData.get('attendance')),
      grade: Number(formData.get('grade')),
    };

    setStudents(
      students.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
    );
    setEditingStudent(null);
  };

  const handleDeleteStudent = (studentId: string) => {
    setStudents(students.filter((s) => s.id !== studentId));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Students</CardTitle>
        <CardDescription>
          A list of students in the current class.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Class</TableHead>
              <TableHead className="hidden text-center sm:table-cell">
                Attendance
              </TableHead>
              <TableHead className="hidden text-right sm:table-cell">
                Average Grade
              </TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell>
                  <div className="font-medium">{student.name}</div>
                  <div className="hidden text-sm text-muted-foreground md:inline">
                    {student.id}
                  </div>
                </TableCell>
                <TableCell>{student.class}</TableCell>
                <TableCell className="hidden text-center sm:table-cell">
                  <Badge
                    variant={getAttendanceBadgeVariant(student.attendance)}
                  >
                    {student.attendance}%
                  </Badge>
                </TableCell>
                <TableCell className="hidden text-right sm:table-cell">
                  {student.grade}%
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Dialog onOpenChange={(open) => !open && setEditingStudent(null)}>
                       <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setEditingStudent(student)}
                        >
                          <FilePen className="h-4 w-4" />
                          <span className="sr-only">Edit Student</span>
                        </Button>
                      </DialogTrigger>
                       {editingStudent?.id === student.id && (
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Edit Student</DialogTitle>
                          </DialogHeader>
                          <form onSubmit={handleUpdateStudent}>
                            <div className="grid gap-4 py-4">
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className="text-right">
                                  Name
                                </Label>
                                <Input
                                  id="name"
                                  name="name"
                                  defaultValue={editingStudent.name}
                                  className="col-span-3"
                                />
                              </div>
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="class" className="text-right">
                                  Class
                                </Label>
                                <Input
                                  id="class"
                                  name="class"
                                  defaultValue={editingStudent.class}
                                  className="col-span-3"
                                />
                              </div>
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Label
                                  htmlFor="attendance"
                                  className="text-right"
                                >
                                  Attendance
                                </Label>
                                <Input
                                  id="attendance"
                                  name="attendance"
                                  type="number"
                                  defaultValue={editingStudent.attendance}
                                  className="col-span-3"
                                />
                              </div>
                              <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="grade" className="text-right">
                                  Grade
                                </Label>
                                <Input
                                  id="grade"
                                  name="grade"
                                  type="number"
                                  defaultValue={editingStudent.grade}
                                  className="col-span-3"
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <DialogClose asChild>
                                <Button type="submit">Save changes</Button>
                              </DialogClose>
                            </DialogFooter>
                          </form>
                        </DialogContent>
                      )}
                    </Dialog>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" size="icon">
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Delete Student</span>
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Are you absolutely sure?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently
                            delete the student's record.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDeleteStudent(student.id)}
                            className="bg-destructive hover:bg-destructive/90"
                          >
                            Continue
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
