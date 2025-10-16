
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
import { initialStudents } from '@/lib/data';

const teacherClasses = [
  {
    id: '10A',
    subject: 'Mathematics',
    schedule: 'Mon, Wed, Fri (10:00 AM - 11:00 AM)',
    students: initialStudents.filter(s => s.classId === '10A'),
  },
  {
    id: '11B',
    subject: 'Mathematics',
    schedule: 'Tue, Thu (1:00 PM - 2:30 PM)',
    students: initialStudents.filter(s => s.classId === '10B' || s.classId === '11A'), // more demo students
  },
];

export default function TeacherClassesPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">My Classes</h1>
      {teacherClasses.map((c) => (
        <Card key={c.id}>
          <CardHeader>
            <CardTitle className="flex justify-between items-center">
              <span>Class: {c.id}</span>
              <Badge variant="secondary">{c.subject}</Badge>
            </CardTitle>
            <CardDescription>{c.schedule}</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead className="hidden sm:table-cell">Email</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {c.students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>{student.id}</TableCell>
                    <TableCell className="font-medium">
                      {student.firstName} {student.lastName}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{student.email}</TableCell>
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

