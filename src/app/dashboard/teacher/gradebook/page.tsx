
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

// Mock grades data
const initialGrades: { [studentId: string]: { [assignment: string]: string } } = {
  S001: { assignment1: 'A', assignment2: 'B+', midterm: 'A-' },
  S002: { assignment1: 'B', assignment2: 'B', midterm: 'B' },
  S003: { assignment1: 'C+', assignment2: 'B-', midterm: 'C' },
  S004: { assignment1: 'A-', assignment2: 'A', midterm: 'A' },
  S005: { assignment1: 'B+', assignment2: 'C+', midterm: 'B-' },
};

const assignments = ['assignment1', 'assignment2', 'midterm'];
const classes = ['10A', '10B', '11A'];

export default function TeacherGradebookPage() {
  const { toast } = useToast();
  const [selectedClass, setSelectedClass] = useState('10A');
  const [grades, setGrades] = useState(initialGrades);

  const studentsInClass = initialStudents.filter(
    (s) => s.classId === selectedClass
  );

  const handleGradeChange = (
    studentId: string,
    assignment: string,
    grade: string
  ) => {
    setGrades((prev) => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [assignment]: grade,
      },
    }));
  };

  const handleSaveChanges = () => {
    toast({
        title: 'Grades Saved',
        description: 'All changes to the gradebook have been saved.',
    })
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <CardTitle>Gradebook</CardTitle>
            <CardDescription>
              Manage grades for your students.
            </CardDescription>
          </div>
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
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                {assignments.map((ass) => (
                  <TableHead key={ass} className="capitalize text-center">{ass.replace('assignment', 'Assignment ')}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentsInClass.map((student: Student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium whitespace-nowrap">
                    {student.firstName} {student.lastName}
                  </TableCell>
                  {assignments.map((ass) => (
                    <TableCell key={ass} className="min-w-[100px] text-center">
                      <Input
                        className="w-20 mx-auto text-center"
                        value={grades[student.id]?.[ass] || ''}
                        onChange={(e) =>
                          handleGradeChange(student.id, ass, e.target.value)
                        }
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
