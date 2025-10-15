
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
import { Teacher } from '@/lib/types';
import { AnimatedList } from '../ui/animated-list';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { addDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';

export function TeacherList() {
  const firestore = useFirestore();
  const teachersCollection = useMemoFirebase(
    () => collection(firestore, 'teachers'),
    [firestore]
  );
  const { data: teachers, isLoading } = useCollection<Teacher>(teachersCollection);
  
  const [isNewTeacherDialogOpen, setIsNewTeacherDialogOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  const handleAddTeacher = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const newTeacher: Omit<Teacher, 'id'> = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
    };
    if (teachersCollection) {
      addDocumentNonBlocking(teachersCollection, newTeacher);
    }
    setIsNewTeacherDialogOpen(false);
  };

  const handleUpdateTeacher = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingTeacher || !firestore) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const updatedData = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
    };

    const teacherDocRef = doc(firestore, 'teachers', editingTeacher.id);
    updateDocumentNonBlocking(teacherDocRef, updatedData);
    setEditingTeacher(null);
  };

  const handleDeleteTeacher = (teacherId: string) => {
    if (!firestore) return;
    const teacherDocRef = doc(firestore, 'teachers', teacherId);
    deleteDocumentNonBlocking(teacherDocRef);
  };

  const renderItem = (teacher: Teacher) => (
    <div className="flex justify-between items-center w-full">
      <div className="flex-1">
        <div className="font-medium">{teacher.firstName} {teacher.lastName}</div>
        <div className="hidden text-sm text-muted-foreground md:inline">
          {teacher.email}
        </div>
      </div>
      <div className="text-right">
        <div className="flex justify-end gap-2">
          <Dialog
            onOpenChange={(open) => {
              if (!open) {
                setEditingTeacher(null);
              }
            }}
          >
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setEditingTeacher(teacher)}
              >
                <FilePen className="h-4 w-4" />
                <span className="sr-only">Edit Teacher</span>
              </Button>
            </DialogTrigger>
            {editingTeacher?.id === teacher.id && (
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Edit Teacher</DialogTitle>
                </DialogHeader>
                <form
                  onSubmit={(e) => {
                    handleUpdateTeacher(e);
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
                        defaultValue={editingTeacher.firstName}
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
                        defaultValue={editingTeacher.lastName}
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
                        defaultValue={editingTeacher.email}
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
                <span className="sr-only">Delete Teacher</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete
                  the teacher's record.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => handleDeleteTeacher(teacher.id)}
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
          <CardTitle>Teachers</CardTitle>
          <CardDescription>A list of registered teachers.</CardDescription>
        </div>
        <Dialog open={isNewTeacherDialogOpen} onOpenChange={setIsNewTeacherDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-1">
              <Plus className="h-4 w-4" />
              Add Teacher
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Teacher</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddTeacher}>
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
                  <Input id="new-email" name="email" className="col-span-3" required />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Add Teacher</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading teachers...</p>}
        {teachers && <AnimatedList items={teachers} renderItem={renderItem} />}
      </CardContent>
    </Card>
  );
}
