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
import { Button } from '@/components/ui/button';
import { FilePen, Trash2 } from 'lucide-react';
import { teachers } from '@/lib/data';

export function TeacherList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Teachers</CardTitle>
        <CardDescription>A list of registered teachers.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teachers.map((teacher) => (
              <TableRow key={teacher.id}>
                <TableCell>
                  <div className="font-medium">{teacher.name}</div>
                  <div className="hidden text-sm text-muted-foreground md:inline">
                    {teacher.id}
                  </div>
                </TableCell>
                <TableCell>{teacher.subject}</TableCell>
                <TableCell className="text-right">
                   <div className="flex justify-end gap-2">
                    <Button variant="outline" size="icon">
                      <FilePen className="h-4 w-4" />
                      <span className="sr-only">Edit Teacher</span>
                    </Button>
                    <Button variant="outline" size="icon">
                      <Trash2 className="h-4 w-4" />
                      <span className="sr-only">Delete Teacher</span>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
