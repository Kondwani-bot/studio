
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
import { announcements } from '@/lib/data';
import { Button } from '@/components/ui/button';

const studentData = {
  attendance: '98%',
  results: [
    { subject: 'Math', grade: 'A-' },
    { subject: 'Science', grade: 'B+' },
    { subject: 'English', grade: 'A' },
    { subject: 'History', grade: 'B' },
  ],
  fees: {
    status: 'Paid',
    amount: '$5,000',
    dueDate: 'N/A',
  },
};

export default function StudentDashboardPage() {
  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Student Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Attendance</CardTitle>
            <CardDescription>Your attendance rate this term.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{studentData.attendance}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Fee Status</CardTitle>
            <CardDescription>Your current fee payment status.</CardDescription>
          </CardHeader>
          <CardContent>
            <Badge
              variant={
                studentData.fees.status === 'Paid' ? 'default' : 'destructive'
              }
            >
              {studentData.fees.status}
            </Badge>
            <p className="text-muted-foreground mt-2">
              Amount: {studentData.fees.amount}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Apply for Leave</CardTitle>
            <CardDescription>Submit a leave application.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button>Submit Application</Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Results</CardTitle>
            <CardDescription>Your grades for the latest term.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead className="text-right">Grade</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentData.results.map((result) => (
                  <TableRow key={result.subject}>
                    <TableCell>{result.subject}</TableCell>
                    <TableCell className="text-right font-medium">
                      {result.grade}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Announcements</CardTitle>
            <CardDescription>
              Recent announcements from the school.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="grid gap-1">
                <p className="font-semibold">{announcement.title}</p>
                <p className="text-sm text-muted-foreground">
                  {announcement.content}
                </p>
                <p className="text-xs text-muted-foreground">
                  {announcement.date}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
