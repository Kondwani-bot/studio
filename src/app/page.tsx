
'use client';

import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { ArrowDown } from 'lucide-react';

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
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import HeroSection from '@/components/landing/hero';
import FeaturesSection from '@/components/landing/features';
import HowItWorksSection from '@/components/landing/how-it-works';
import AboutSection from '@/components/landing/about';
import Footer from '@/components/landing/footer';
import StarBorder from '@/components/ui/star-border';

function GoogleSignInButton() {
  const router = useRouter();
  const { toast } = useToast();

  const handleGoogleSignIn = async () => {
    toast({
      title: 'Simulating Google Sign-In',
      description: 'Redirecting to dashboard...',
    });
    router.push('/dashboard');
  };

  return (
    <StarBorder as="div" className="w-full">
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
    </StarBorder>
  );
}

export default function HomePage() {
   const authSectionRef = useRef<HTMLDivElement>(null);

  const scrollToAuth = () => {
    authSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <main className="flex-1">
        <HeroSection onGetStartedClick={scrollToAuth} />
        <FeaturesSection />
        <HowItWorksSection />
        <AboutSection />

        <section ref={authSectionRef} id="auth" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
             <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-3xl font-bold text-center mb-4">
                Get Started with EduCentral
              </h2>
              <p className="text-muted-foreground text-center mb-12">
                Choose your role to sign in or create a new account.
              </p>
              <div className="relative z-10 w-full max-w-md mx-auto">
                <Tabs defaultValue="student" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="student">Student</TabsTrigger>
                    <TabsTrigger value="teacher">Teacher</TabsTrigger>
                    <TabsTrigger value="admin">Admin</TabsTrigger>
                  </TabsList>
                  <AnimatePresence mode="wait">
                    <TabsContent key="student" value="student">
                      <AuthForm role="student" />
                    </TabsContent>
                    <TabsContent key="teacher" value="teacher">
                      <AuthForm role="teacher" />
                    </TabsContent>
                    <TabsContent key="admin" value="admin">
                      <AuthForm role="admin" />
                    </TabsContent>
                  </AnimatePresence>
                </Tabs>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters.' }),
});

const signupSchema = z.object({
  firstName: z.string().min(2, { message: 'First name is required.' }),
  lastName: z.string().min(2, { message: 'Last name is required.' }),
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters.' }),
});

function AuthForm({ role }: { role: 'student' | 'teacher' | 'admin' }) {
  if (role === 'admin') {
    return <AuthCard type="login" role={role} />;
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
          <AuthCard type="login" role={role} />
        </TabsContent>
        <TabsContent value="signup" key="signup">
          <AuthCard type="signup" role={role} />
        </TabsContent>
      </AnimatePresence>
    </Tabs>
  );
}

function AuthCard({
  type,
  role,
}: {
  type: 'login' | 'signup';
  role: 'student' | 'teacher' | 'admin';
}) {
  const router = useRouter();
  const { toast } = useToast();

  const isLogin = type === 'login';
  const currentSchema = isLogin ? loginSchema : signupSchema;

  const form = useForm<z.infer<typeof currentSchema>>({
    resolver: zodResolver(currentSchema),
    defaultValues: { email: '', password: '', ...(isLogin ? {} : { firstName: '', lastName: ''}) },
  });

  const title =
    role === 'admin' ? 'Admin Login' : isLogin ? 'Login' : 'Sign Up';
  const description = isLogin
    ? 'Enter your credentials to access your dashboard.'
    : 'Create an account to get started.';

  const onSubmit = async (values: z.infer<typeof currentSchema>) => {
    try {
      if (isLogin) {
        toast({
          title: 'Simulating Login',
          description: "You've been successfully logged in.",
        });
        if (role === 'student') {
          router.push('/dashboard/student');
        } else if (role === 'teacher') {
          router.push('/dashboard/teacher');
        } else {
          router.push('/dashboard');
        }
      } else {
         toast({
            title: 'Application Submitted',
            description: "Your application is awaiting admin approval.",
        });
        form.reset();
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: `Simulation Failed`,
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
            {!isLogin && (
                <>
                    <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                            <Input placeholder="John" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                            <Input placeholder="Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
              </>
            )}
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
            <StarBorder as="div" className="w-full">
              <Button className="w-full" type="submit">
                {isLogin ? 'Login' : 'Sign Up'}
              </Button>
            </StarBorder>
            {role !== 'admin' && <GoogleSignInButton />}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}

    