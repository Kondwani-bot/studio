
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { initialStudents, initialTeacherClasses as data } from '@/lib/data';
import { Student } from '@/lib/types';
import { FilePen, Plus, Trash2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type TeacherClass = typeof data[0];

export default function TeacherClassesPage() {
  const { toast } = useToast();
  const [teacherClasses, setTeacherClasses] = useState(data);
  const [allStudents] = useState<Student[]>(initialStudents);

  const [isAddStudentDialogOpen, setIsAddStudentDialogOpen] = useState(false);
  const [currentClassForStudentAdd, setCurrentClassForStudentAdd] = useState<string | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  
  const [isClassModalOpen, setIsClassModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<TeacherClass | null>(null);

  const handleRemoveStudent = (classId: string, studentId: string) => {
    setTeacherClasses((prevClasses) =>
      prevClasses.map((c) => {
        if (c.id === classId) {
          return {
            ...c,
            students: c.students.filter((s) => s.id !== studentId),
          };
        }
        return c;
      })
    );
    toast({
      title: 'Student Removed',
      description: 'The student has been removed from the class.',
      variant: 'destructive',
    });
  };

  const handleAddStudent = () => {
    if (!selectedStudentId || !currentClassForStudentAdd) {
        toast({ title: 'Error', description: 'Please select a student and class.', variant: 'destructive' });
        return;
    }
    const studentToAdd = allStudents.find(s => s.id === selectedStudentId);

    if (studentToAdd) {
        setTeacherClasses(prevClasses => prevClasses.map(c => {
            if (c.id === currentClassForStudentAdd) {
                if (c.students.some(s => s.id === studentToAdd.id)) {
                    toast({ title: 'Student Already in Class', description: `${studentToAdd.firstName} is already in this class.`});
                    return c;
                }
                toast({ title: 'Student Added', description: `${studentToAdd.firstName} has been added to the class.`});
                return { ...c, students: [...c.students, studentToAdd] };
            }
            return c;
        }));
    }
    setSelectedStudentId('');
    setIsAddStudentDialogOpen(false);
    setCurrentClassForStudentAdd(null);
  };
  
  const getAvailableStudentsForClass = (classId: string) => {
    const currentClass = teacherClasses.find(c => c.id === classId);
    if (!currentClass) return [];
    const studentIdsInClass = currentClass.students.map(s => s.id);
    return allStudents.filter(s => !studentIdsInClass.includes(s.id));
  }

  const handleSaveClass = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const classData = {
      id: formData.get('id') as string,
      subject: formData.get('subject') as string,
      schedule: formData.get('schedule') as string,
    };

    if (!classData.id || !classData.subject || !classData.schedule) {
      toast({ title: 'Error', description: 'Please fill out all fields.', variant: 'destructive'});
      return;
    }

    if (editingClass) {
      setTeacherClasses(teacherClasses.map(c => c.id === editingClass.id ? { ...c, ...classData } : c));
      toast({ title: 'Class Updated' });
    } else {
      if (teacherClasses.some(c => c.id === classData.id)) {
        toast({ title: 'Error', description: `Class with ID ${classData.id} already exists.`, variant: 'destructive' });
        return;
      }
      setTeacherClasses([...teacherClasses, { ...classData, students: [] }]);
      toast({ title: 'Class Added' });
    }

    setEditingClass(null);
    setIsClassModalOpen(false);
  }

  return (
    <div className="grid gap-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold md:text-3xl">My Classes</h1>
        <Dialog open={isClassModalOpen} onOpenChange={(isOpen) => {
            setIsClassModalOpen(isOpen);
            if (!isOpen) setEditingClass(null);
        }}>
            <DialogTrigger asChild>
                <Button size="sm" className="gap-1">
                    <Plus className="h-4 w-4" />
                    Add New Class
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingClass ? 'Edit Class' : 'Add New Class'}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSaveClass}>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="id">Class Name/ID</Label>
                            <Input id="id" name="id" defaultValue={editingClass?.id} placeholder="e.g., 10A" required readOnly={!!editingClass}/>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="subject">Subject</Label>
                            <Input id="subject" name="subject" defaultValue={editingClass?.subject} placeholder="e.g., Mathematics" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="schedule">Schedule</Label>
                            <Input id="schedule" name="schedule" defaultValue={editingClass?.schedule} placeholder="e.g., Mon, Wed (10:00 AM)" required />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit">{editingClass ? 'Save Changes' : 'Add Class'}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
      </div>

      {teacherClasses.map((c) => (
        <Card key={c.id}>
          <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div>
              <CardTitle>Class: {c.id}</CardTitle>
              <CardDescription>{c.schedule}</CardDescription>
            </div>
             <div className="flex gap-2 w-full sm:w-auto">
                <Button variant="outline" size="sm" className="gap-1 w-full sm:w-auto" onClick={() => { setEditingClass(c); setIsClassModalOpen(true); }}>
                    <FilePen className="h-4 w-4" /> Edit Class
                </Button>
                <Dialog open={isAddStudentDialogOpen && currentClassForStudentAdd === c.id} onOpenChange={(isOpen) => {
                    setIsAddStudentDialogOpen(isOpen);
                    if (!isOpen) setCurrentClassForStudentAdd(null);
                }}>
                <DialogTrigger asChild>
                    <Button size="sm" className="gap-1 w-full sm:w-auto" onClick={() => setCurrentClassForStudentAdd(c.id)}>
                    <Plus className="h-4 w-4" /> Add Student
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                    <DialogTitle>Add Student to Class {c.id}</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                    <Select onValueChange={setSelectedStudentId} defaultValue={selectedStudentId}>
                        <SelectTrigger>
                        <SelectValue placeholder="Select a student" />
                        </SelectTrigger>
                        <SelectContent>
                        {getAvailableStudentsForClass(c.id).map(student => (
                            <SelectItem key={student.id} value={student.id}>
                            {student.firstName} {student.lastName} ({student.id})
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    </div>
                    <DialogFooter>
                    <Button onClick={handleAddStudent}>Add to Class</Button>
                    </DialogFooter>
                </DialogContent>
                </Dialog>
            </div>
          </CardHeader>
          <CardContent>
             <div className="flex justify-between items-center mb-2">
                <Badge variant="secondary">{c.subject}</Badge>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead className="hidden sm:table-cell">Email</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {c.students.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center text-muted-foreground">No students in this class yet.</TableCell>
                    </TableRow>
                  ) : (
                    c.students.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell>{student.id}</TableCell>
                        <TableCell className="font-medium">
                          {student.firstName} {student.lastName}
                        </TableCell>
                        <TableCell className="hidden sm:table-cell">
                          {student.email}
                        </TableCell>
                        <TableCell className="text-right">
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <Trash2 className="h-4 w-4 text-destructive" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will remove {student.firstName} {student.lastName} from this class. This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleRemoveStudent(c.id, student.id)} className="bg-destructive hover:bg-destructive/90">
                                  Remove
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
