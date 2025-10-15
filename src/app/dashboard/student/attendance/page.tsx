
'use client';

import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

const attendanceData = [
  { month: 'Jan', days: 20, present: 19 },
  { month: 'Feb', days: 20, present: 20 },
  { month: 'Mar', days: 22, present: 20 },
  { month: 'Apr', days: 18, present: 17 },
  { month: 'May', days: 22, present: 22 },
  { month: 'Jun', days: 20, present: 18 },
];

const absenceLog = [
    { date: '2023-01-15', reason: 'Sick Leave', status: 'Approved' },
    { date: '2023-03-10', reason: 'Family Function', status: 'Approved' },
    { date: '2023-04-05', reason: 'Unexcused Absence', status: 'Unexcused' },
    { date: '2023-06-20', reason: 'Medical Appointment', status: 'Approved' },
];

const totalDays = attendanceData.reduce((acc, month) => acc + month.days, 0);
const presentDays = attendanceData.reduce((acc, month) => acc + month.present, 0);
const absentDays = totalDays - presentDays;
const attendancePercentage = ((presentDays / totalDays) * 100).toFixed(1);


export default function StudentAttendancePage() {
    const { toast } = useToast();
    const [date, setDate] = useState<Date>();

    const handleSubmitLeave = (e: React.FormEvent) => {
        e.preventDefault();
        toast({
            title: 'Leave Request Submitted',
            description: 'Your request has been sent for approval.',
        });
    }

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">Attendance</h1>
      
      <div className="grid gap-6 md:grid-cols-3">
         <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Attendance Summary</CardTitle>
            <CardDescription>Your record for the current term.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
             <div className="flex items-center justify-center text-5xl font-bold text-primary">
              {attendancePercentage}%
            </div>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold">{presentDays}</p>
                <p className="text-sm text-muted-foreground">Present</p>
              </div>
              <div>
                <p className="text-2xl font-bold">{absentDays}</p>
                <p className="text-sm text-muted-foreground">Absent</p>
              </div>
            </div>
            {parseFloat(attendancePercentage) < 90 && (
                <div className="flex items-start gap-3 rounded-lg border border-destructive/50 p-3 text-destructive">
                    <AlertTriangle className="h-5 w-5 flex-shrink-0" />
                    <div className="text-sm">
                       Your attendance is below the required 90%. Please consult your academic advisor.
                    </div>
                </div>
            )}
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Attendance Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Bar dataKey="present" fill="hsl(var(--primary))" name="Present Days" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
            <CardHeader>
                <CardTitle>Absence Log</CardTitle>
                <CardDescription>A record of your absences.</CardDescription>
            </CardHeader>
            <CardContent>
                 <div className="space-y-4">
                    {absenceLog.map((log, i) => (
                        <div key={i} className="flex justify-between items-center">
                            <div>
                                <p className="font-medium">{log.date}</p>
                                <p className="text-sm text-muted-foreground">{log.reason}</p>
                            </div>
                             <span className={`text-sm font-semibold ${log.status === 'Approved' ? 'text-green-600' : 'text-red-600'}`}>{log.status}</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
            <CardTitle>Apply for Leave</CardTitle>
            <CardDescription>Submit a request for absence.</CardDescription>
            </CardHeader>
            <CardContent>
            <form className="space-y-4" onSubmit={handleSubmitLeave}>
                <div className="grid gap-2">
                    <Label htmlFor="date">Date</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                            "w-full sm:w-[280px] justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                        />
                        </PopoverContent>
                    </Popover>
                </div>
                <div className="grid gap-2">
                <Label htmlFor="reason">Reason for Absence</Label>
                <Textarea id="reason" placeholder="Please provide a brief reason for your absence..." required />
                </div>
                <Button type="submit">Submit Request</Button>
            </form>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
