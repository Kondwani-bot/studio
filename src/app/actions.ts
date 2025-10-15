
'use server';

import {
  generateAttendanceSummary,
  type AttendanceSummaryInput,
} from '@/ai/flows/attendance-summaries';
import { z } from 'zod';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase/config';

const attendanceFormSchema = z.object({
  studentName: z.string(),
  absences: z.number(),
  allowableAbsences: z.number(),
  attendanceRecords: z.string(),
});

type FormState = {
  summary: string | null;
  error: string | null;
};

export async function generateAttendanceSummaryAction(
  input: AttendanceSummaryInput
): Promise<FormState> {
  const validatedFields = attendanceFormSchema.safeParse(input);

  if (!validatedFields.success) {
    return {
      summary: null,
      error: 'Invalid input.',
    };
  }

  try {
    const result = await generateAttendanceSummary(validatedFields.data);
    return { summary: result.summary, error: null };
  } catch (e: any) {
    console.error(e);
    return { summary: null, error: e.message || 'Failed to generate summary.' };
  }
}

const authSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type AuthFormState = {
  error: string | null;
  success: boolean;
};

export async function signUpAction(
  input: z.infer<typeof authSchema>
): Promise<AuthFormState> {
  const validatedFields = authSchema.safeParse(input);
  if (!validatedFields.success) {
    return {
      error: 'Invalid email or password.',
      success: false,
    };
  }

  if (!auth) {
    return { error: 'Auth service is not available.', success: false };
  }

  try {
    await createUserWithEmailAndPassword(
      auth,
      validatedFields.data.email,
      validatedFields.data.password
    );
    return { error: null, success: true };
  } catch (e: any) {
    return { error: e.message, success: false };
  }
}

export async function signInAction(
  input: z.infer<typeof authSchema>
): Promise<AuthFormState> {
  const validatedFields = authSchema.safeParse(input);
  if (!validatedFields.success) {
    return {
      error: 'Invalid email or password.',
      success: false,
    };
  }

  if (!auth) {
    return { error: 'Auth service is not available.', success: false };
  }

  try {
    await signInWithEmailAndPassword(
      auth,
      validatedFields.data.email,
      validatedFields.data.password
    );
    return { error: null, success: true };
  } catch (e: any) {
    return { error: e.message, success: false };
  }
}

export async function signOutAction(): Promise<void> {
  if (auth) {
    await auth.signOut();
  }
}

export async function signInWithGoogleAction(): Promise<AuthFormState> {
  if (!auth || !googleProvider) {
    return { error: 'Auth service is not available.', success: false };
  }

  try {
    await signInWithPopup(auth, googleProvider);
    return { error: null, success: true };
  } catch (e: any) {
    return { error: e.message, success: false };
  }
}
