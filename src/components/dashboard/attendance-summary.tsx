
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

const formSchema = z.object({
  studentName: z.string().min(2, {
    message: 'Student name must be at least 2 characters.',
  }),
  absences: z.coerce.number().min(1, 'Absences must be at least 1.'),
  allowableAbsences: z.coerce
    .number()
    .min(0, 'Allowable absences must be 0 or more.'),
  attendanceRecords: z.string().min(10, {
    message: 'Please provide some attendance details.',
  }),
});

export function AttendanceSummary() {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      studentName: 'Bob Williams',
      absences: 8,
      allowableAbsences: 5,
      attendanceRecords:
        'Absent on Sept 1 (Sick), Sept 5 (Family emergency), Sept 12-14 (Unexcused), Oct 2 (Sick), Oct 10-11 (Unexcused). Notes indicate a pattern of absences on Mondays and after holidays.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSummary(null);

    // Simulate AI summary generation
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const generatedSummary = `Summary for ${values.studentName}:
- Total Absences: ${values.absences} (Exceeds allowable ${values.allowableAbsences})
- Unexcused Absences: A pattern of unexcused absences has been noted, particularly on Mondays and after holidays.
- Recommendation: Immediate follow-up with the student and parents is recommended to address the attendance issue and identify underlying causes.
`;
    setSummary(generatedSummary);
    setIsLoading(false);
    toast({
      title: 'Summary Generated',
      description: 'AI summary has been successfully created.',
    });
  }

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>Attendance Summary AI</CardTitle>
            <CardDescription>
              Generate an AI summary for students with excessive absences.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <FormField
              control={form.control}
              name="studentName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Student Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="absences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Absences</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="allowableAbsences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Allowable</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="attendanceRecords"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Attendance Records</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Provide dates and reasons for absences..."
                      className="min-h-[100px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex flex-col items-start gap-4">
            <Button type="submit" disabled={isLoading}>
              <Wand2 className="mr-2 h-4 w-4" />
              {isLoading ? 'Generating...' : 'Generate Summary'}
            </Button>
            {isLoading && (
              <div className="w-full space-y-2">
                <p className="animate-pulse text-sm text-muted-foreground">
                  AI is thinking...
                </p>
              </div>
            )}
            {summary && (
              <Card className="w-full bg-muted/50">
                <CardHeader>
                  <CardTitle className="text-lg">Generated Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap text-sm">{summary}</p>
                </CardContent>
              </Card>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
