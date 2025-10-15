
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
import { Textarea } from '@/components/ui/textarea';
import { initialStudents } from '@/lib/data';

const teacherData = {
  classes: [
    { id: '10A', subject: 'Math', students: 15 },
    { id: '11B', subject: 'Math', students: 18 },
  ],
};

export default function TeacherDashboardPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">Teacher Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Assigned Classes</CardTitle>
            <CardDescription>
              Classes you are responsible for.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Class</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead className="text-right">Students</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {teacherData.classes.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.id}</TableCell>
                    <TableCell>{c.subject}</TableCell>
                    <TableCell className="text-right">{c.students}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Post Announcement</CardTitle>
            <CardDescription>
              Create a new announcement for your classes.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Textarea placeholder="Type your announcement here..." />
            <Button>Post Announcement</Button>
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Gradebook</CardTitle>
          <CardDescription>
            View and upload grades for your students.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student Name</TableHead>
                <TableHead className="hidden sm:table-cell">Class</TableHead>
                <TableHead className="hidden md:table-cell">Current Grade</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {initialStudents.slice(0, 3).map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    {student.firstName} {student.lastName}
                     <div className="text-muted-foreground text-xs sm:hidden">{student.classId} | A-</div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">{student.classId}</TableCell>
                  <TableCell className="hidden md:table-cell">A-</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Update Grade
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
