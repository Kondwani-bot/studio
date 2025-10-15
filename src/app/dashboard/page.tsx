import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AnalyticsCharts } from '@/components/dashboard/analytics-charts';
import { AttendanceSummary } from '@/components/dashboard/attendance-summary';
import { StudentList } from '@/components/dashboard/student-list';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { TeacherList } from '@/components/dashboard/teacher-list';

export default function DashboardPage() {
  return (
    <>
      <div className="flex justify-end">
        <Button asChild variant="outline">
          <Link href="/">Logout</Link>
        </Button>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Total Students</CardDescription>
                <CardTitle className="text-4xl">1,254</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">
                  +5% from last term
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Attendance Rate</CardDescription>
                <CardTitle className="text-4xl">92.8%</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">
                  -1.2% from last month
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Teachers on Duty</CardDescription>
                <CardTitle className="text-4xl">58</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">
                  +2 new hires
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Open Issues</CardDescription>
                <CardTitle className="text-4xl">12</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-xs text-muted-foreground">
                  3 high priority
                </div>
              </CardContent>
            </Card>
          </div>
          <AnalyticsCharts />
          <StudentList />
          <TeacherList />
        </div>
        <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-1">
          <AttendanceSummary />
        </div>
      </div>
    </>
  );
}
