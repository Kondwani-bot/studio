
'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Hyperspeed from '@/components/ui/hyperspeed';
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useAuth } from '@/firebase';

function GoogleSignInButton() {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const googleProvider = new GoogleAuthProvider();

  const handleGoogleSignIn = async () => {
    if (!auth) {
      console.error('Firebase auth is not initialized.');
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Firebase is not configured correctly.',
      });
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Google Sign-In Error:', error);
      toast({
        variant: 'destructive',
        title: 'Google Sign-In Failed',
        description: error.message,
      });
    }
  };

  return (
    <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
      <svg
        className="mr-2 h-4 w-4"
        aria-hidden="true"
        focusable="false"
        data-prefix="fab"
        data-icon="google"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 488 512"
      >
        <path
          fill="currentColor"
          d="M488 261.8C488 403.3 381.5 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-76.3 64.5c-31.5-29.4-74.4-48.2-122.6-48.2-93.1 0-169.5 76.4-169.5 169.5s76.4 169.5 169.5 169.5c53.3 0 99.4-20.1 131.8-52.5l76.3 64.5c-51.2 47.9-120.2 76.3-199.1 76.3-145.1 0-264-118.9-264-264S102.9 8 248 8c80.3 0 148.8 29.3 200.7 77.8l-69.8 69.8C353.4 112.3 304.1 88 248 88c-9.1 0-18.1.9-27 2.6v-1.6z"
        />
      </svg>
      Sign in with Google
    </Button>
  );
}

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Hyperspeed
          effectOptions={{
            colors: {
              roadColor: 0x080808,
              islandColor: 0x0a0a0a,
              background: 0x000000,
              shoulderLines: 0x1a253f,
              brokenLines: 0x1a253f,
              leftCars: [0x3e5a45, 0x4a6a51, 0x5f7a61],
              rightCars: [0x1a253f, 0x1f2d4a, 0x293b5f],
              sticks: 0x5f7a61,
            },
          }}
        />
      </div>
      <div className="relative z-10 w-full max-w-md">
        <Tabs defaultValue="student" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="student">Student</TabsTrigger>
            <TabsTrigger value="teacher">Teacher</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>
          <AnimatePresence mode="wait">
            <TabsContent key="student" value="student">
              <AuthForm />
            </TabsContent>
            <TabsContent key="teacher" value="teacher">
              <AuthForm />
            </TabsContent>
            <TabsContent key="admin" value="admin">
              <AuthForm isAdmin />
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </div>
    </main>
  );
}

const authSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters.' }),
});

function AuthForm({ isAdmin = false }) {
  if (isAdmin) {
    return <AuthCard type="login" isAdmin={true} />;
  }

  const defaultTab = 'login';
  return (
    <Tabs defaultValue={defaultTab} className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="login">Login</TabsTrigger>
        <TabsTrigger value="signup">Sign Up</TabsTrigger>
      </TabsList>
      <AnimatePresence mode="wait">
        <TabsContent value="login" key="login">
          <AuthCard type="login" isAdmin={isAdmin} />
        </TabsContent>
        <TabsContent value="signup" key="signup">
          <AuthCard type="signup" isAdmin={isAdmin} />
        </TabsContent>
      </AnimatePresence>
    </Tabs>
  );
}

function AuthCard({
  type,
  isAdmin = false,
}: {
  type: 'login' | 'signup';
  isAdmin?: boolean;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();
  const form = useForm<z.infer<typeof authSchema>>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: '', password: '' },
  });

  const isLogin = type === 'login';
  const title = isAdmin ? 'Admin Login' : isLogin ? 'Login' : 'Sign Up';
  const description = isLogin
    ? 'Enter your credentials to access your dashboard.'
    : 'Create an account to get started.';

  const onSubmit = async (values: z.infer<typeof authSchema>) => {
    if (!auth) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'Firebase service is not available.',
      });
      return;
    }
    
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, values.email, values.password);
      } else {
        await createUserWithEmailAndPassword(auth, values.email, values.password);
      }
      router.push('/dashboard');
    } catch (error: any) {
       toast({
        variant: 'destructive',
        title: `Authentication Failed`,
        description: error.message,
      });
    }
  };

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="m@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col gap-4">
            <Button className="w-full" type="submit">
              {isLogin ? 'Login' : 'Sign Up'}
            </Button>
            {!isAdmin && <GoogleSignInButton />}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
