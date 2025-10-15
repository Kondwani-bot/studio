
'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';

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
import { Label } from '@/components/ui/label';
import Hyperspeed from '@/components/ui/hyperspeed';
import { useRouter } from 'next/navigation';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase/config';

function GoogleSignInButton() {
  const router = useRouter();
  const handleGoogleSignIn = async () => {
    if (!auth || !googleProvider) {
      console.error('Firebase auth or googleProvider is not initialized.');
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
      router.push('/dashboard');
    } catch (error) {
      console.error('Google Sign-In Error:', error);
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
              <StudentAuthForm />
            </TabsContent>
            <TabsContent key="teacher" value="teacher">
              <TeacherAuthForm />
            </TabsContent>
            <TabsContent key="admin" value="admin">
              <AdminLoginForm />
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </div>
    </main>
  );
}

function StudentAuthForm() {
  return (
    <Tabs defaultValue="login" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="login">Login</TabsTrigger>
        <TabsTrigger value="signup">Sign Up</TabsTrigger>
      </TabsList>
      <AnimatePresence mode="wait">
        <TabsContent value="login" key="student-login">
          <Card>
            <CardHeader>
              <CardTitle>Student Login</CardTitle>
              <CardDescription>
                Enter your credentials to access your dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="student-email-login">Email</Label>
                <Input
                  id="student-email-login"
                  type="email"
                  placeholder="m@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="student-password-login">Password</Label>
                <Input id="student-password-login" type="password" />
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button className="w-full">Login</Button>
              <GoogleSignInButton />
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="signup" key="student-signup">
          <Card>
            <CardHeader>
              <CardTitle>Student Sign Up</CardTitle>
              <CardDescription>
                Create an account to get started.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="student-name-signup">Full Name</Label>
                <Input
                  id="student-name-signup"
                  type="text"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="student-email-signup">Email</Label>
                <Input
                  id="student-email-signup"
                  type="email"
                  placeholder="m@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="student-password-signup">Password</Label>
                <Input id="student-password-signup" type="password" />
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button className="w-full">Sign Up</Button>
              <GoogleSignInButton />
            </CardFooter>
          </Card>
        </TabsContent>
      </AnimatePresence>
    </Tabs>
  );
}

function TeacherAuthForm() {
  return (
    <Tabs defaultValue="login" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="login">Login</TabsTrigger>
        <TabsTrigger value="signup">Sign Up</TabsTrigger>
      </TabsList>
      <AnimatePresence mode="wait">
        <TabsContent value="login" key="teacher-login">
          <Card>
            <CardHeader>
              <CardTitle>Teacher Login</CardTitle>
              <CardDescription>
                Enter your credentials to access your portal.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="teacher-email-login">Email</Label>
                <Input
                  id="teacher-email-login"
                  type="email"
                  placeholder="m@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teacher-password-login">Password</Label>
                <Input id="teacher-password-login" type="password" />
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button className="w-full">Login</Button>
              <GoogleSignInButton />
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="signup" key="teacher-signup">
          <Card>
            <CardHeader>
              <CardTitle>Teacher Sign Up</CardTitle>
              <CardDescription>
                Create an account to get started.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="teacher-name-signup">Full Name</Label>
                <Input
                  id="teacher-name-signup"
                  type="text"
                  placeholder="Mr. Smith"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teacher-email-signup">Email</Label>
                <Input
                  id="teacher-email-signup"
                  type="email"
                  placeholder="m@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="teacher-password-signup">Password</Label>
                <Input id="teacher-password-signup" type="password" />
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-4">
              <Button className="w-full">Sign Up</Button>
              <GoogleSignInButton />
            </CardFooter>
          </Card>
        </TabsContent>
      </AnimatePresence>
    </Tabs>
  );
}

function AdminLoginForm() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Admin Login</CardTitle>
        <CardDescription>
          Enter your admin credentials to access the dashboard.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="admin-email-login">Email</Label>
          <Input
            id="admin-email-login"
            type="email"
            placeholder="admin@example.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="admin-password-login">Password</Label>
          <Input id="admin-password-login" type="password" />
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button className="w-full" asChild>
          <Link href="/dashboard">Login</Link>
        </Button>
        <GoogleSignInButton />
      </CardFooter>
    </Card>
  );
}
