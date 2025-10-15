'use server';

import { z } from 'zod';
import {
  generateAttendanceSummary,
  type AttendanceSummaryInput,
  type AttendanceSummaryOutput,
} from '@/ai/flows/attendance-summaries';

const formSchema = z.object({
  studentName: z.string(),
  absences: z.number(),
  allowableAbsences: z.number(),
  attendanceRecords: z.string(),
});

type FormState = {
  summary: AttendanceSummaryOutput | null;
  error: string | null;
};

export async function generateAttendanceSummaryAction(
  input: AttendanceSummaryInput
): Promise<FormState> {
  const validatedFields = formSchema.safeParse(input);

  if (!validatedFields.success) {
    return {
      summary: null,
      error: 'Invalid input.',
    };
  }

  try {
    const summary = await generateAttendanceSummary(validatedFields.data);
    return { summary, error: null };
  } catch (e: any) {
    console.error(e);
    return { summary: null, error: e.message || 'Failed to generate summary.' };
  }
}
