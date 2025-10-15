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
import { FilePen, Trash2 } from 'lucide-react';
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
import { teachers as initialTeachers, type Teacher } from '@/lib/data';
import { AnimatedList } from '../ui/animated-list';

export function TeacherList() {
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);

  const handleUpdateTeacher = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingTeacher) return;

    const form = e.currentTarget;
    const formData = new FormData(form);
    const updatedTeacher = {
      ...editingTeacher,
      name: formData.get('name') as string,
      subject: formData.get('subject') as string,
    };

    setTeachers(
      teachers.map((t) => (t.id === updatedTeacher.id ? updatedTeacher : t))
    );
    setEditingTeacher(null);
  };

  const handleDeleteTeacher = (teacherId: string) => {
    setTeachers(teachers.filter((t) => t.id !== teacherId));
  };

  const renderItem = (teacher: Teacher) => (
    <div className="flex justify-between items-center w-full">
      <div className="flex-1">
        <div className="font-medium">{teacher.name}</div>
        <div className="hidden text-sm text-muted-foreground md:inline">
          ID: {teacher.id}
        </div>
      </div>
      <div className="flex-1">{teacher.subject}</div>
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
                    // Manually find and close the dialog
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
                        defaultValue={editingTeacher.name}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="subject" className="text-right">
                        Subject
                      </Label>
                      <Input
                        id="subject"
                        name="subject"
                        defaultValue={editingTeacher.subject}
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
      <CardHeader>
        <CardTitle>Teachers</CardTitle>
        <CardDescription>A list of registered teachers.</CardDescription>
      </CardHeader>
      <CardContent>
        <AnimatedList items={teachers} renderItem={renderItem} />
      </CardContent>
    </Card>
  );
}
