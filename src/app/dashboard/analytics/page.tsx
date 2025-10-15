import { AnalyticsCharts } from '@/components/dashboard/analytics-charts';

export default function AnalyticsPage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold">Analytics</h1>
      <AnalyticsCharts />
    </div>
  );
}
