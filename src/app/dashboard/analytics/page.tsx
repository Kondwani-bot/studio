import { AnalyticsCharts } from '@/components/dashboard/analytics-charts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AnalyticsPage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold md:text-3xl">Analytics</h1>
      <div className="grid gap-4 sm:grid-cols-2 md:gap-8 lg:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Average Grade</CardDescription>
            <CardTitle className="text-4xl">85%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              +2% from last term
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Top Performing Class</CardDescription>
            <CardTitle className="text-4xl">10B</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              92% average grade
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Student Growth</CardDescription>
            <CardTitle className="text-4xl">+15%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              Compared to last year
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Enrollment Rate</CardDescription>
            <CardTitle className="text-4xl">98%</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">
              For the new academic year
            </div>
          </CardContent>
        </Card>
      </div>
      <AnalyticsCharts />
    </div>
  );
}
