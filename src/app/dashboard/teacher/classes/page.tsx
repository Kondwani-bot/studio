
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
import { initialStudents } from '@/lib/data';
import { Student } from '@/lib/types';
import { Plus, Trash2 } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

const initialTeacherClasses = [
  {
    id: '10A',
    subject: 'Mathematics',
    schedule: 'Mon, Wed, Fri (10:00 AM - 11:00 AM)',
    students: initialStudents.filter((s) => s.classId === '10A'),
  },
  {
    id: '11B',
    subject: 'Mathematics',
    schedule: 'Tue, Thu (1:00 PM - 2:30 PM)',
    students: initialStudents.filter(
      (s) => s.classId === '10B' || s.classId === '11A'
    ),
  },
];

export default function TeacherClassesPage() {
  const { toast } = useToast();
  const [teacherClasses, setTeacherClasses] = useState(initialTeacherClasses);
  const [allStudents] = useState<Student[]>(initialStudents);
  const [isAddStudentDialogOpen, setIsAddStudentDialogOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState('');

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

  const handleAddStudent = (classId: string) => {
    if (!selectedStudentId) {
        toast({ title: 'Error', description: 'Please select a student to add.', variant: 'destructive' });
        return;
    }
    const studentToAdd = allStudents.find(s => s.id === selectedStudentId);

    if (studentToAdd) {
        setTeacherClasses(prevClasses => prevClasses.map(c => {
            if (c.id === classId) {
                // Check if student is already in the class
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
  };
  
  const getAvailableStudentsForClass = (classId: string) => {
    const currentClass = teacherClasses.find(c => c.id === classId);
    if (!currentClass) return [];
    const studentIdsInClass = currentClass.students.map(s => s.id);
    return allStudents.filter(s => !studentIdsInClass.includes(s.id));
  }

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">My Classes</h1>
      {teacherClasses.map((c) => (
        <Card key={c.id}>
          <CardHeader className="flex flex-row justify-between items-start">
            <div>
              <CardTitle className="flex justify-between items-center">
                <span>Class: {c.id}</span>
              </CardTitle>
              <CardDescription>{c.schedule}</CardDescription>
            </div>
             <Dialog open={isAddStudentDialogOpen} onOpenChange={setIsAddStudentDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-1">
                  <Plus className="h-4 w-4" />
                  Add Student
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Student to Class {c.id}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <Select onValueChange={setSelectedStudentId}>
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
                  <Button onClick={() => handleAddStudent(c.id)}>Add to Class</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
             <div className="flex justify-between items-center mb-2">
                <Badge variant="secondary">{c.subject}</Badge>
            </div>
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
                {c.students.map((student) => (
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
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
