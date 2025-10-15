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
import { students } from '@/lib/data';

function getAttendanceBadgeVariant(
  attendance: number
): 'default' | 'secondary' | 'destructive' {
  if (attendance >= 95) return 'default';
  if (attendance >= 80) return 'secondary';
  return 'destructive';
}

export function StudentList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Students</CardTitle>
        <CardDescription>
          A list of students in the current class.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Class</TableHead>
              <TableHead className="hidden text-center sm:table-cell">
                Attendance
              </TableHead>
              <TableHead className="text-right">Average Grade</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student) => (
              <TableRow key={student.id}>
                <TableCell>
                  <div className="font-medium">{student.name}</div>
                  <div className="hidden text-sm text-muted-foreground md:inline">
                    {student.id}
                  </div>
                </TableCell>
                <TableCell>{student.class}</TableCell>
                <TableCell className="hidden text-center sm:table-cell">
                  <Badge variant={getAttendanceBadgeVariant(student.attendance)}>
                    {student.attendance}%
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{student.grade}%</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
