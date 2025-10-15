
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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Calendar, Check, MessageSquare, Upload } from 'lucide-react';

import { announcements, studentData, assignments } from '@/lib/data';
import { PLACEHOLDER_AVATAR } from '@/lib/placeholder-images';

export default function StudentDashboardPage() {
  return (
    <div className="grid gap-6">
      {/* Welcome Header */}
      <div className="flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={PLACEHOLDER_AVATAR.imageUrl} />
          <AvatarFallback>SN</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold">Welcome, {studentData.name}!</h1>
          <p className="text-muted-foreground">
            Here's your summary for today.
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Attendance</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentData.attendance}</div>
            <p className="text-xs text-muted-foreground">This term</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Upcoming Assignments
            </CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{assignments.length}</div>
            <p className="text-xs text-muted-foreground">Due this week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Overall Grade
            </CardTitle>
            <Check className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">B+</div>
            <p className="text-xs text-muted-foreground">
              Slightly above average
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3 Unread</div>
             <p className="text-xs text-muted-foreground">
              From your teachers
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Assignments Section */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Assignments & Homework</CardTitle>
            <CardDescription>
              Submit your work before the deadline.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Assignment</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {assignments.map((assignment) => (
                  <TableRow key={assignment.id}>
                    <TableCell>{assignment.subject}</TableCell>
                    <TableCell className="font-medium">
                      {assignment.title}
                    </TableCell>
                    <TableCell>{assignment.dueDate}</TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant={
                          assignment.status === 'Submitted'
                            ? 'default'
                            : 'secondary'
                        }
                      >
                        {assignment.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {assignment.status !== 'Submitted' && (
                        <Button variant="outline" size="sm">
                          <Upload className="mr-2 h-4 w-4" />
                          Submit
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Results</CardTitle>
            <CardDescription>Your performance in the latest tests.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {studentData.results.map((result) => (
              <div key={result.subject} className="grid gap-1">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{result.subject}</p>
                  <p
                    className={`font-semibold ${
                      result.grade.startsWith('A')
                        ? 'text-green-600'
                        : result.grade.startsWith('B')
                        ? 'text-yellow-600'
                        : 'text-red-600'
                    }`}
                  >
                    {result.grade}
                  </p>
                </div>
                <Progress value={result.score} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

       {/* Announcements */}
       <Card>
          <CardHeader>
            <CardTitle>Announcements</CardTitle>
            <CardDescription>
              Recent announcements from the school.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            {announcements.map((announcement) => (
              <div key={announcement.id} className="grid gap-1 border-l-4 pl-4 border-primary">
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
  );
}
