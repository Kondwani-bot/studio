import { AttendanceSummary } from '@/components/dashboard/attendance-summary';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AttendancePage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold md:text-3xl">Attendance Management</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily Attendance</CardTitle>
            <CardDescription>Overview of today's attendance.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Present</span>
                <span className="font-semibold">1,198 / 1,254 (95.5%)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Absent</span>
                <span className="font-semibold">56</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Late</span>
                <span className="font-semibold">12</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Absence Reports</CardTitle>
            <CardDescription>
              Students with the most absences this term.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <span>Diana Miller</span>
                <span className="font-semibold text-destructive">15 days</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Bob Williams</span>
                <span className="font-semibold text-destructive">8 days</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Ethan Davis</span>
                <span className="font-semibold text-destructive">5 days</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="max-w-full lg:max-w-2xl">
        <AttendanceSummary />
      </div>
    </div>
  );
}
