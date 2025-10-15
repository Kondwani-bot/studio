import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function StudentsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Students</CardTitle>
        <CardDescription>
          The student list is temporarily unavailable while we resolve a backend
          permission issue.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>Student data will be displayed here soon.</p>
      </CardContent>
    </Card>
  );
}
