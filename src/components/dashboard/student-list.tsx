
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
    const newStudent: Omit<Student, 'id'> = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      classId: formData.get('classId') as string,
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
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      classId: formData.get('classId') as string,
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
        <div className="font-medium">{student.firstName} {student.lastName}</div>
        <div className="text-sm text-muted-foreground">
          {student.email}
        </div>
      </div>
      <div className="flex-1 text-center">{student.classId}</div>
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
                      <Label htmlFor="firstName" className="text-right">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        defaultValue={editingStudent.firstName}
                        className="col-span-3"
                      />
                    </div>
                     <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="lastName" className="text-right">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        defaultValue={editingStudent.lastName}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="email" className="text-right">
                        Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        defaultValue={editingStudent.email}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="classId" className="text-right">
                        Class
                      </Label>
                      <Input
                        id="classId"
                        name="classId"
                        defaultValue={editingStudent.classId}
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
            A list of students in the school.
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
                  <Label htmlFor="new-firstName" className="text-right">
                    First Name
                  </Label>
                  <Input id="new-firstName" name="firstName" className="col-span-3" required />
                </div>
                 <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="new-lastName" className="text-right">
                    Last Name
                  </Label>
                  <Input id="new-lastName" name="lastName" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="new-email" className="text-right">
                    Email
                  </Label>
                  <Input id="new-email" name="email" type="email" className="col-span-3" required />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="new-classId" className="text-right">
                    Class
                  </Label>
                  <Input
                    id="new-classId"
                    name="classId"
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
