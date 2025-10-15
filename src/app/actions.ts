
'use server';

import {
  generateAttendanceSummary,
  type AttendanceSummaryInput,
} from '@/ai/flows/attendance-summaries';
import { z } from 'zod';
import { getAuth as getAdminAuth, DecodedIdToken } from 'firebase-admin/auth';
import { getFirestore as getAdminFirestore } from 'firebase-admin/firestore';
import { initializeServerApp } from '@/firebase/server-config';
import { collection, addDoc } from 'firebase/firestore';
import { getSdks, initializeFirebase } from '@/firebase';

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

async function getAuthService() {
  const app = await initializeServerApp();
  return getAdminAuth(app);
}


export async function signOutAction(): Promise<void> {
  console.log("Server-side signOutAction called. Client will handle state change.");
}

const applicationSchema = z.object({
    firstName: z.string().min(2),
    lastName: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(['student', 'teacher']),
});

type ApplicationFormState = {
    error: string | null;
    success: boolean;
}

export async function submitApplicationAction(
    input: z.infer<typeof applicationSchema>
): Promise<ApplicationFormState> {
    const validatedFields = applicationSchema.safeParse(input);
    if (!validatedFields.success) {
        return {
            error: 'Invalid input: ' + validatedFields.error.message,
            success: false,
        };
    }
    
    try {
        const { firestore } = getSdks(await initializeServerApp());
        const { password, ...applicationData } = validatedFields.data;
        
        await firestore.collection('userApplications').add({
            ...applicationData,
            status: 'pending',
            createdAt: new Date(),
        });
        
        // This is a security risk in a real app, but for now we store the password.
        // In a real app, you'd send a password reset / account setup link.
        const app = await initializeServerApp();
        const adminAuth = getAdminAuth(app);

        // We'll store the password in a secure, admin-only collection temporarily.
        await getAdminFirestore(app).collection('__private_pending_passwords').doc(validatedFields.data.email).set({ password });

        return { error: null, success: true };
    } catch (e: any) {
        return { error: e.message, success: false };
    }
}


const approveDeclineSchema = z.object({
  applicationId: z.string(),
});

export async function approveUserAction(input: { applicationId: string, email: string, firstName: string, lastName: string, role: 'student' | 'teacher' }) {
    try {
        const app = await initializeServerApp();
        const adminAuth = getAdminAuth(app);
        const adminFirestore = getAdminFirestore(app);

        const passwordDoc = await adminFirestore.collection('__private_pending_passwords').doc(input.email).get();
        if (!passwordDoc.exists) {
            throw new Error("Could not find password for user. The application may be malformed.");
        }
        const { password } = passwordDoc.data() as { password?: string };
        if (!password) {
             throw new Error("Password not found for user.");
        }

        const userRecord = await adminAuth.createUser({
            email: input.email,
            password: password,
            displayName: `${input.firstName} ${input.lastName}`,
        });

        const userProfile = {
            id: userRecord.uid,
            email: input.email,
            firstName: input.firstName,
            lastName: input.lastName,
        };

        if (input.role === 'student') {
            await adminFirestore.collection('students').doc(userRecord.uid).set({ ...userProfile, classId: 'default' });
        } else {
            await adminFirestore.collection('teachers').doc(userRecord.uid).set(userProfile);
        }

        await adminFirestore.collection('userApplications').doc(input.applicationId).delete();
        await adminFirestore.collection('__private_pending_passwords').doc(input.email).delete();

        return { success: true, error: null };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}


export async function declineUserAction(input: z.infer<typeof approveDeclineSchema>) {
    try {
        const app = await initializeServerApp();
        const adminFirestore = getAdminFirestore(app);
        
        const applicationDoc = await adminFirestore.collection('userApplications').doc(input.applicationId).get();
        if(!applicationDoc.exists) throw new Error("Application not found");
        const email = applicationDoc.data()?.email;

        await adminFirestore.collection('userApplications').doc(input.applicationId).delete();
        if(email) {
            await adminFirestore.collection('__private_pending_passwords').doc(email).delete();
        }

        return { success: true, error: null };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

// These are no longer used for sign-up, but might be used for sign-in.
export async function signInAction(
  input: z.infer<typeof authSchema>
): Promise<AuthFormState> {
   return { error: 'Sign-in must be handled on the client. This is a placeholder.', success: false };
}
export async function signUpAction(
  input: z.infer<typeof authSchema>
): Promise<AuthFormState> {
    return { error: 'Sign-up must be handled on the client. This is a placeholder.', success: false };
}
