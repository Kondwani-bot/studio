
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { Student } from '@/lib/types';
import { initialStudents } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';


export function StudentList() {
  const { toast } = useToast();
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [isLoading, setIsLoading] = useState(false); // Simulate loading state

  const [isNewStudentDialogOpen, setIsNewStudentDialogOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const handleAddStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const newStudent: Student = {
      id: `S${String(Date.now()).slice(-4)}`,
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      classId: formData.get('classId') as string,
    };
    
    setStudents(prev => [...prev, newStudent]);
    toast({ title: 'Student Added', description: `${newStudent.firstName} has been added.` });
    setIsNewStudentDialogOpen(false);
  };

  const handleUpdateStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingStudent) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const updatedData: Partial<Student> = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      classId: formData.get('classId') as string,
    };

    setStudents(prev => prev.map(s => s.id === editingStudent.id ? { ...s, ...updatedData } : s));
    toast({ title: 'Student Updated', description: 'Student details have been updated.' });
    setEditingStudent(null);
  };

  const handleDeleteStudent = (studentId: string) => {
    setStudents(prev => prev.filter(s => s.id !== studentId));
    toast({ title: 'Student Deleted', variant: 'destructive' });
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
