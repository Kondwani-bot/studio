import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function TeachersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Teachers</CardTitle>
        <CardDescription>
          The teacher list is temporarily unavailable while we resolve a backend
          permission issue.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>Teacher data will be displayed here soon.</p>
      </CardContent>
    </Card>
  );
}
