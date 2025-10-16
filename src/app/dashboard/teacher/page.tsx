
'use client';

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
import {
  initialTeacherClasses,
  initialStudents,
  initialAssignments,
} from '@/lib/data';
import { Briefcase, Users, ClipboardList } from 'lucide-react';
import Link from 'next/link';

export default function TeacherDashboardPage() {
  const totalStudents = initialTeacherClasses.reduce(
    (acc, c) => acc + c.students.length,
    0
  );
  const totalAssignments = initialAssignments.length;

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">Teacher Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Total Students
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
            <p className="text-xs text-muted-foreground">In all your classes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Assigned Classes
            </CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {initialTeacherClasses.length}
            </div>
            <p className="text-xs text-muted-foreground">
              Across all subjects
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Open Assignments
            </CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAssignments}</div>
            <p className="text-xs text-muted-foreground">Awaiting submissions</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Assigned Classes</CardTitle>
            <CardDescription>
              An overview of the classes you are teaching.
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
                {initialTeacherClasses.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium">{c.id}</TableCell>
                    <TableCell>{c.subject}</TableCell>
                    <TableCell className="text-right">
                      {c.students.length}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Button asChild variant="outline" className="mt-4 w-full">
                <Link href="/dashboard/teacher/classes">Manage Classes</Link>
            </Button>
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
    </div>
  );
}
