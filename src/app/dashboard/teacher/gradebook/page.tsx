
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
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { initialStudents } from '@/lib/data';
import { Student } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { FilePen, Plus, Settings, Trash2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

// Mock grades and assessments data
const initialAssessments = [
  { id: 'as1', title: 'Assignment 1', category: 'Homework', maxMarks: 20 },
  { id: 'as2', title: 'Quiz 1', category: 'Quiz', maxMarks: 15 },
  { id: 'mid', title: 'Midterm Exam', category: 'Exam', maxMarks: 100 },
];

const initialGrades: { [studentId: string]: { [assessmentId: string]: string } } = {
  S001: { as1: '18', as2: '14', mid: '88' },
  S002: { as1: '15', as2: '12', mid: '75' },
  S003: { as1: '12', as2: '10', mid: '65' },
  S004: { as1: '19', as2: '15', mid: '92' },
  S005: { as1: '16', as2: '11', mid: '78' },
};

const classes = ['10A', '10B', '11A'];

type Assessment = typeof initialAssessments[0];

export default function TeacherGradebookPage() {
  const { toast } = useToast();
  const [selectedClass, setSelectedClass] = useState('10A');
  const [assessments, setAssessments] = useState<Assessment[]>(initialAssessments);
  const [grades, setGrades] = useState(initialGrades);
  const [isManageDialogOpen, setIsManageDialogOpen] = useState(false);
  const [editingAssessment, setEditingAssessment] = useState<Assessment | null>(null);

  const studentsInClass = initialStudents.filter(
    (s) => s.classId === selectedClass
  );

  const handleGradeChange = (studentId: string, assessmentId: string, grade: string) => {
    setGrades((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [assessmentId]: grade,
      },
    }));
  };

  const handleSaveChanges = () => {
    toast({
      title: 'Grades Saved',
      description: 'All changes to the gradebook have been saved.',
    });
  };

  const handleSaveAssessment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newAssessmentData = {
      id: editingAssessment?.id || `as${Date.now()}`,
      title: formData.get('title') as string,
      category: formData.get('category') as string,
      maxMarks: Number(formData.get('maxMarks')),
    };

    if (editingAssessment) {
      setAssessments(assessments.map(a => a.id === editingAssessment.id ? newAssessmentData : a));
      toast({ title: 'Assessment Updated' });
    } else {
      setAssessments([...assessments, newAssessmentData]);
      toast({ title: 'Assessment Added' });
    }
    setEditingAssessment(null);
  };

  const handleDeleteAssessment = (assessmentId: string) => {
    setAssessments(assessments.filter(a => a.id !== assessmentId));
    // Also remove grades associated with this assessment
    const newGrades = { ...grades };
    Object.keys(newGrades).forEach(studentId => {
      delete newGrades[studentId][assessmentId];
    });
    setGrades(newGrades);
    toast({ title: 'Assessment Deleted', variant: 'destructive' });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle>Gradebook</CardTitle>
            <CardDescription>Manage grades for your students.</CardDescription>
          </div>
          <div className="flex w-full sm:w-auto gap-2">
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Select a class" />
              </SelectTrigger>
              <SelectContent>
                {classes.map((c) => (
                  <SelectItem key={c} value={c}>
                    Class {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Dialog open={isManageDialogOpen} onOpenChange={(isOpen) => {
                setIsManageDialogOpen(isOpen);
                if (!isOpen) {
                  setEditingAssessment(null);
                }
            }}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Settings className="h-4 w-4 sm:mr-2" />
                  <span className="hidden sm:inline">Manage Assessments</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Manage Assessments</DialogTitle>
                </DialogHeader>
                <div className="py-4">
                  <form className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end mb-6 border-b pb-6" onSubmit={(e) => { handleSaveAssessment(e); (e.target as HTMLFormElement).reset(); setEditingAssessment(null); }}>
                    <div className="grid gap-2 col-span-1 sm:col-span-2">
                      <Label htmlFor="title">Title</Label>
                      <Input id="title" name="title" placeholder="e.g., Quiz 1" defaultValue={editingAssessment?.title} required/>
                    </div>
                    <div className="grid gap-2 col-span-1">
                      <Label htmlFor="category">Category</Label>
                      <Select name="category" defaultValue={editingAssessment?.category || 'Homework'}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Homework">Homework</SelectItem>
                          <SelectItem value="Quiz">Quiz</SelectItem>
                          <SelectItem value="Test">Test</SelectItem>
                          <SelectItem value="Exam">Exam</SelectItem>
                          <SelectItem value="Project">Project</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                     <div className="grid gap-2 col-span-1">
                      <Label htmlFor="maxMarks">Max Marks</Label>
                      <Input id="maxMarks" name="maxMarks" type="number" defaultValue={editingAssessment?.maxMarks || 100} required />
                    </div>
                    <div className="col-span-1 sm:col-span-4 flex justify-end gap-2">
                       {editingAssessment && <Button variant="ghost" onClick={() => setEditingAssessment(null)} type="button">Cancel</Button>}
                      <Button type="submit">{editingAssessment ? 'Update Assessment' : 'Add Assessment'}</Button>
                    </div>
                  </form>
                  <h3 className="font-medium mb-4">Current Assessments</h3>
                   <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                      {assessments.map(ass => (
                        <div key={ass.id} className="flex justify-between items-center p-2 rounded-lg bg-muted/50">
                            <div>
                                <p className="font-medium">{ass.title}</p>
                                <p className="text-sm text-muted-foreground">{ass.category} ({ass.maxMarks} marks)</p>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" onClick={() => setEditingAssessment(ass)}><FilePen className="h-4 w-4" /></Button>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                      <AlertDialogDescription>This will permanently delete the "{ass.title}" assessment and all associated grades.</AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction className="bg-destructive hover:bg-destructive/90" onClick={() => handleDeleteAssessment(ass.id)}>Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </div>
                      ))}
                   </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[150px] sticky left-0 bg-card z-10">Student</TableHead>
                {assessments.map((ass) => (
                  <TableHead key={ass.id} className="text-center min-w-[120px]">
                    {ass.title}
                    <span className="font-normal text-muted-foreground block text-xs">
                      ( / {ass.maxMarks})
                    </span>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentsInClass.map((student: Student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium whitespace-nowrap sticky left-0 bg-card z-10">
                    {student.firstName} {student.lastName}
                  </TableCell>
                  {assessments.map((ass) => (
                    <TableCell key={ass.id} className="text-center">
                      <Input
                        type="number"
                        className="w-20 mx-auto text-center"
                        value={grades[student.id]?.[ass.id] || ''}
                        onChange={(e) =>
                          handleGradeChange(student.id, ass.id, e.target.value)
                        }
                        max={ass.maxMarks}
                      />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="flex justify-end mt-4">
          <Button onClick={handleSaveChanges}>Save All Changes</Button>
        </div>
      </CardContent>
    </Card>
  );
}

    