// src/ai/flows/attendance-summaries.ts
'use server';

/**
 * @fileOverview Generates summaries of attendance patterns for students with excessive absences.
 *
 * - generateAttendanceSummary - A function that generates the attendance summary.
 * - AttendanceSummaryInput - The input type for the generateAttendanceSummary function.
 * - AttendanceSummaryOutput - The return type for the generateAttendanceSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AttendanceSummaryInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  absences: z
    .number()
    .describe('The number of days the student has been absent.'),
  allowableAbsences: z
    .number()
    .describe('The allowable number of days a student can be absent.'),
  attendanceRecords: z
    .string()
    .describe(
      'Detailed attendance records for the student, including dates and reasons for absences if available.'
    ),
});
export type AttendanceSummaryInput = z.infer<typeof AttendanceSummaryInputSchema>;

const AttendanceSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A summary of the student attendance patterns, likely reasons for absences, and suggestions for interventions.'
    ),
});
export type AttendanceSummaryOutput = z.infer<typeof AttendanceSummaryOutputSchema>;

export async function generateAttendanceSummary(
  input: AttendanceSummaryInput
): Promise<AttendanceSummaryOutput> {
  return generateAttendanceSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'attendanceSummaryPrompt',
  input: {schema: AttendanceSummaryInputSchema},
  output: {schema: AttendanceSummaryOutputSchema},
  prompt: `You are a school administrator responsible for reviewing student attendance records.

  Generate a summary of the attendance patterns for {{studentName}}, who has been absent for {{absences}} days, exceeding the allowable {{allowableAbsences}} days.

  Based on the following attendance records, identify likely reasons for the student's absences and suggest potential interventions:
  Attendance Records: {{attendanceRecords}}

  Provide a concise summary that includes:
  - An overview of the student's attendance pattern.
  - Possible reasons for the excessive absences.
  - Recommendations for addressing the issue.

  Ensure the summary is informative and actionable.
  Summary:`,
});

const generateAttendanceSummaryFlow = ai.defineFlow(
  {
    name: 'generateAttendanceSummaryFlow',
    inputSchema: AttendanceSummaryInputSchema,
    outputSchema: AttendanceSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
