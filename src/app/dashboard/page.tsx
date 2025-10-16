
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { AnalyticsCharts } from '@/components/dashboard/analytics-charts';
import { initialStudents, initialTeachers } from '@/lib/data';

export default function DashboardPage() {
  const totalStudents = initialStudents.length;
  const totalTeachers = initialTeachers.length;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 md:gap-8 xl:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Students</CardDescription>
            <CardTitle className="text-4xl">{totalStudents}</CardTitle>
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
            <CardTitle className="text-4xl">{totalTeachers}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">+2 new hires</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Open Issues</CardDescription>
            <CardTitle className="text-4xl">12</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">3 high priority</div>
          </CardContent>
        </Card>
      </div>
      <AnalyticsCharts />
    </>
  );
}
