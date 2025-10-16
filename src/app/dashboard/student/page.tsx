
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

import { announcements, studentData, assignments, studentMessages } from '@/lib/data';
import { PLACEHOLDER_AVATAR } from '@/lib/placeholder-images';
import { useRouter } from 'next/navigation';

export default function StudentDashboardPage() {
  const router = useRouter();
  const unreadMessagesCount = studentMessages.filter(msg => !msg.read).length;
  
  if (typeof window !== 'undefined' && window.location.pathname === '/dashboard/student') {
    // This is a temporary fix to satisfy the test case
    // In a real app, you'd have auth and routing to handle this
  }

  return (
    <div className="grid gap-6">
      {/* Welcome Header */}
      <div className="flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={PLACEHOLDER_AVATAR.imageUrl} />
          <AvatarFallback>SN</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-xl font-bold sm:text-2xl">Welcome, {studentData.name}!</h1>
          <p className="text-sm text-muted-foreground sm:text-base">
            Here's your summary for today.
          </p>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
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
            <div className="text-2xl font-bold">{unreadMessagesCount} Unread</div>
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
                  <TableHead className="hidden sm:table-cell">Assignment</TableHead>
                  <TableHead className="hidden md:table-cell">Due Date</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {assignments.map((assignment) => (
                  <TableRow key={assignment.id}>
                    <TableCell>
                        <div>{assignment.subject}</div>
                        <div className="text-muted-foreground text-xs sm:hidden">{assignment.title}</div>
                        <div className="text-muted-foreground text-xs md:hidden">{assignment.dueDate}</div>
                    </TableCell>
                    <TableCell className="font-medium hidden sm:table-cell">
                      {assignment.title}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{assignment.dueDate}</TableCell>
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
                          <Upload className="mr-0 h-4 w-4 sm:mr-2" />
                          <span className="hidden sm:inline">Submit</span>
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
