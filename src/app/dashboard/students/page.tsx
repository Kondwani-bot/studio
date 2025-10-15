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
          The student list is temporarily unavailable. We'll bring it back soon!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>Student data will be displayed here.</p>
      </CardContent>
    </Card>
  );
}
