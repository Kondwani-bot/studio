'use client';

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';
import { subjectPerformanceData, attendanceTrendData } from '@/lib/data';

const subjectPerformanceChartConfig = {
  performance: {
    label: 'Performance',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

const attendanceTrendChartConfig = {
  attendance: {
    label: 'Attendance',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

export function AnalyticsCharts() {
  return (
    <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Class Performance</CardTitle>
          <CardDescription>Average scores by subject</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={subjectPerformanceChartConfig}
            className="h-[250px] w-full"
          >
            <BarChart accessibilityLayer data={subjectPerformanceData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="subject"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar
                dataKey="performance"
                fill="var(--color-performance)"
                radius={4}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Attendance Trend</CardTitle>
          <CardDescription>Monthly attendance rate this year</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={attendanceTrendChartConfig}
            className="h-[250px] w-full"
          >
            <LineChart
              accessibilityLayer
              data={attendanceTrendData}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis domain={[80, 100]} />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="line" />}
              />
              <Line
                dataKey="attendance"
                type="monotone"
                stroke="var(--color-attendance)"
                strokeWidth={2}
                dot={true}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
