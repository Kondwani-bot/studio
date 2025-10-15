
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
import { FilePen, Plus, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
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
import { AnimatedList } from '../ui/animated-list';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { Student } from '@/lib/types';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, doc } from 'firebase/firestore';

function getAttendanceBadgeVariant(
  attendance: number
): 'default' | 'secondary' | 'destructive' {
  if (attendance >= 95) return 'default';
  if (attendance >= 80) return 'secondary';
  return 'destructive';
}

export function StudentList() {
  const firestore = useFirestore();
  const studentsCollection = useMemoFirebase(
    () => collection(firestore, 'students'),
    [firestore]
  );
  const { data: students, isLoading } = useCollection<Student>(studentsCollection);

  const [isNewStudentDialogOpen, setIsNewStudentDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const handleAddStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const newStudent = {
      name: formData.get('name') as string,
      class: formData.get('class') as string,
      attendance: Number(formData.get('attendance')),
      grade: Number(formData.get('grade')),
    };

    if (studentsCollection) {
      addDocumentNonBlocking(studentsCollection, newStudent);
    }
    setIsNewStudentDialogOpen(false);
  };

  const handleUpdateStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingStudent || !firestore) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const updatedData = {
      name: formData.get('name') as string,
      class: formData.get('class') as string,
      attendance: Number(formData.get('attendance')),
      grade: Number(formData.get('grade')),
    };

    const studentDocRef = doc(firestore, 'students', editingStudent.id);
    updateDocumentNonBlocking(studentDocRef, updatedData);
    setEditingStudent(null);
  };

  const handleDeleteStudent = (studentId: string) => {
    if (!firestore) return;
    const studentDocRef = doc(firestore, 'students', studentId);
    deleteDocumentNonBlocking(studentDocRef);
  };

  const renderItem = (student: Student) => (
    <div className="flex justify-between items-center w-full">
      <div className="flex-1">
        <div className="font-medium">{student.name}</div>
        <div className="text-sm text-muted-foreground">
          {student.class}
        </div>
      </div>
      <div className="flex-1 text-center">
        <Badge variant={getAttendanceBadgeVariant(student.attendance)}>
          {student.attendance}% Attendance
        </Badge>
      </div>
      <div className="flex-1 text-center">{student.grade}% Grade</div>
      <div className="text-right">
        <div className="flex justify-end gap-2">
          <Dialog
            onOpenChange={(open) => {
              if (!open) {
                setEditingStudent(null);
              }
            }}
          >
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
                <form
                  onSubmit={(e) => {
                    handleUpdateStudent(e);
                    const closeButton = (e.target as HTMLElement)
                      .closest('[role="dialog"]')
                      ?.querySelector('[aria-label="Close"]');
                    if (closeButton instanceof HTMLElement) {
                      closeButton.click();
                    }
                  }}
                >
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
                      <Label htmlFor="attendance" className="text-right">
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
                    <Button type="submit">Save changes</Button>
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
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete
                  the student's record.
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
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Students</CardTitle>
          <CardDescription>
            A list of students in the current class.
          </CardDescription>
        </div>
        <Dialog open={isNewStudentDialogOpen} onOpenChange={setIsNewStudentDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1">
              <Plus className="h-4 w-4" />
              Add Student
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Student</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddStudent}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="new-name" className="text-right">
                    Name
                  </Label>
                  <Input id="new-name" name="name" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="new-class" className="text-right">
                    Class
                  </Label>
                  <Input id="new-class" name="class" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="new-attendance" className="text-right">
                    Attendance
                  </Label>
                  <Input
                    id="new-attendance"
                    name="attendance"
                    type="number"
                    className="col-span-3"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="new-grade" className="text-right">
                    Grade
                  </Label>
                  <Input
                    id="new-grade"
                    name="grade"
                    type="number"
                    className="col-span-3"
                    required
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Add Student</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading students...</p>}
        {students && <AnimatedList items={students} renderItem={renderItem} />}
      </CardContent>
    </Card>
  );
}
