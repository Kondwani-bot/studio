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

export default function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-50" style={{ maskImage: 'radial-gradient(ellipse at center, white 20%, transparent 70%)' }}>
        <Hyperspeed
          effectOptions={{
            colors: {
              roadColor: 0x080808,
              islandColor: 0x0a0a0a,
              background: 0x000000,
              shoulderLines: 0x293b5f,
              brokenLines: 0x293b5f,
              leftCars: [0x5f7a61, 0x4a6a51, 0x3e5a45],
              rightCars: [0x293b5f, 0x1f2d4a, 0x1a253f],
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
            <CardFooter>
              <Button className="w-full">Login</Button>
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
            <CardFooter>
              <Button className="w-full">Sign Up</Button>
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
            <CardFooter>
              <Button className="w-full">Login</Button>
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
            <CardFooter>
              <Button className="w-full">Sign Up</Button>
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
        <Button className="w-full">Login</Button>
        <p className="text-xs text-muted-foreground text-center">
          Proceed to the{' '}
          <Link
            href="/dashboard"
            className="underline underline-offset-2 text-primary"
          >
            Dashboard
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
