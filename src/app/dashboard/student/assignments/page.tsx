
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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Upload, Eye } from 'lucide-react';
import { assignments, Assignment } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';

export default function StudentAssignmentsPage() {
  const { toast } = useToast();
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);

  const handleSubmit = (title: string) => {
    toast({
      title: 'Submission Simulated',
      description: `Your submission for "${title}" has been recorded.`,
    });
  };

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">Tasks & Homework</h1>
      <Card>
        <CardHeader>
          <CardTitle>All Tasks</CardTitle>
          <CardDescription>
            View and submit your homework and tasks here.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead className="hidden sm:table-cell">Task</TableHead>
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
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedAssignment(assignment)}
                        >
                          <Eye className="mr-0 h-4 w-4 sm:mr-2" />
                          <span className="hidden sm:inline">View</span>
                        </Button>
                      </DialogTrigger>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {selectedAssignment && (
        <Dialog open={!!selectedAssignment} onOpenChange={(isOpen) => !isOpen && setSelectedAssignment(null)}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{selectedAssignment.title}</DialogTitle>
                    <DialogDescription>
                        <span className="font-medium">Subject:</span> {selectedAssignment.subject} <br />
                        <span className="font-medium">Due Date:</span> {selectedAssignment.dueDate}
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 text-sm">
                    <p className="font-medium mb-2">Description:</p>
                    <p className="text-muted-foreground">{selectedAssignment.description}</p>
                </div>
                <DialogFooter>
                    {selectedAssignment.status !== 'Submitted' ? (
                         <DialogClose asChild>
                            <Button
                                onClick={() => handleSubmit(selectedAssignment.title)}
                            >
                                <Upload className="mr-2 h-4 w-4" />
                                Submit Task
                            </Button>
                        </DialogClose>
                    ) : (
                        <Button disabled>Already Submitted</Button>
                    )}
                </DialogFooter>
            </DialogContent>
        </Dialog>
      )}

    </div>
  );
}
