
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
import { Upload } from 'lucide-react';
import { assignments } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

export default function StudentAssignmentsPage() {
  const { toast } = useToast();

  const handleSubmit = (title: string) => {
    toast({
      title: 'Submission Simulated',
      description: `Your submission for "${title}" has been recorded.`,
    });
  };

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">Tasks & Assignments</h1>
      <Card>
        <CardHeader>
          <CardTitle>All Assignments</CardTitle>
          <CardDescription>
            View and submit your assignments here.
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
                    <div className="font-medium">{assignment.subject}</div>
                    <div className="text-xs text-muted-foreground sm:hidden">
                      {assignment.title}
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {assignment.title}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {assignment.dueDate}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge
                      variant={
                        assignment.status === 'Submitted'
                          ? 'default'
                          : 'secondary'
                      }
                      className={
                        assignment.status === 'Submitted'
                          ? 'bg-green-600'
                          : ''
                      }
                    >
                      {assignment.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    {assignment.status !== 'Submitted' ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSubmit(assignment.title)}
                      >
                        <Upload className="mr-0 h-4 w-4 sm:mr-2" />
                        <span className="hidden sm:inline">Submit</span>
                      </Button>
                    ) : (
                      <Button variant="outline" size="sm" disabled>
                        Submitted
                      </Button>
                    )}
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
