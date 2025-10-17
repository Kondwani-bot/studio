
'use client';

import { ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Bell,
  ClipboardCheck,
  Home,
  LineChart,
  PanelLeft,
  Users,
  BookUser,
  Settings,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  User,
  BookOpen,
  CreditCard,
  MessageSquare,
  ClipboardList,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { PLACEHOLDER_AVATAR } from '@/lib/placeholder-images';
import { adminNotifications, teacherNotifications, studentNotifications } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Announcement } from '@/lib/types';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogCancel,
  AlertDialogFooter
} from '@/components/ui/alert-dialog';


const getRoleFromPath = (path: string) => {
  if (path === '/dashboard/student' || path.startsWith('/dashboard/student/'))
    return 'student';
  if (path === '/dashboard/teacher' || path.startsWith('/dashboard/teacher/'))
    return 'teacher';
  if (path.startsWith('/dashboard/admin')) return 'admin';
  return 'admin'; // Default to admin for the main dashboard page
};

const adminNavItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/dashboard/students', icon: Users, label: 'Students' },
  { href: '/dashboard/teachers', icon: BookUser, label: 'Teachers' },
  { href: '/dashboard/admin', icon: ShieldCheck, label: 'Admin' },
  { href: '/dashboard/attendance', icon: ClipboardCheck, label: 'Attendance' },
  { href: '/dashboard/analytics', icon: LineChart, label: 'Analytics' },
];

const studentNavItems = [
  { href: '/dashboard/student', icon: Home, label: 'Dashboard' },
  { href: '/dashboard/student/profile', icon: User, label: 'Profile' },
  { href: '/dashboard/student/academics', icon: BookOpen, label: 'Academics' },
  { href: '/dashboard/student/assignments', icon: ClipboardList, label: 'Tasks & Homework' },
  { href: '/dashboard/student/attendance', icon: ClipboardCheck, label: 'Attendance' },
  { href: '/dashboard/student/messages', icon: MessageSquare, label: 'Messages' },
  { href: '/dashboard/student/settings', icon: Settings, label: 'Settings'},
];

const teacherNavItems = [
    { href: '/dashboard/teacher', icon: Home, label: 'Dashboard' },
    { href: '/dashboard/teacher/classes', icon: Briefcase, label: 'Classes' },
    { href: '/dashboard/teacher/students', icon: Users, label: 'Students' },
    { href: '/dashboard/teacher/assignments', icon: ClipboardList, label: 'Assignments' },
    { href: '/dashboard/teacher/gradebook', icon: BookOpen, label: 'Gradebook' },
    { href: '/dashboard/teacher/messages', icon: MessageSquare, label: 'Messages' },
    { href: '/dashboard/teacher/settings', icon: Settings, label: 'Settings' },
];


export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const role = getRoleFromPath(pathname);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  
  useEffect(() => {
    if (isSheetOpen) {
      setIsSheetOpen(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  let navItems = adminNavItems;
  let userRole = 'Admin';
  let settingsPath = '/dashboard/settings';
  let notifications: Announcement[] = adminNotifications;

  if (role === 'student') {
    navItems = studentNavItems;
    userRole = 'Student';
    settingsPath = '/dashboard/student/settings';
    notifications = studentNotifications;
  } else if (role === 'teacher') {
    navItems = teacherNavItems;
    userRole = 'Teacher';
    settingsPath = '/dashboard/teacher/settings';
    notifications = teacherNotifications;
  }


  const handleLogout = async () => {
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
    router.push('/');
  };

  const MainNav = (
    <>
      {navItems.map(item => (
           <Tooltip key={item.href}>
           <TooltipTrigger asChild>
             <Link
               href={item.href}
               className={`flex h-9 w-9 items-center justify-center rounded-lg ${pathname === item.href ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'} transition-colors hover:text-foreground md:h-8 md:w-8`}
             >
               <item.icon className="h-5 w-5" />
               <span className="sr-only">{item.label}</span>
             </Link>
           </TooltipTrigger>
           <TooltipContent side="right">{item.label}</TooltipContent>
         </Tooltip>
      ))}
    </>
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-14 flex-col border-r bg-background sm:flex">
        <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
          <TooltipProvider>
            {navItems.map(item => (
              !item.href.includes('settings') && (
                 <Tooltip key={item.href}>
                 <TooltipTrigger asChild>
                   <Link
                     href={item.href}
                     className={`flex h-9 w-9 items-center justify-center rounded-lg ${pathname === item.href ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'} transition-colors hover:text-foreground md:h-8 md:w-8`}
                   >
                     <item.icon className="h-5 w-5" />
                     <span className="sr-only">{item.label}</span>
                   </Link>
                 </TooltipTrigger>
                 <TooltipContent side="right">{item.label}</TooltipContent>
               </Tooltip>
              )
            ))}
          </TooltipProvider>
        </nav>
        <nav className="mt-auto flex flex-col items-center gap-4 px-2 sm:py-5">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href={settingsPath}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8 ${pathname.includes('/settings') ? 'bg-accent text-accent-foreground' : 'text-muted-foreground'}`}
                >
                  <Settings className="h-5 w-5" />
                  <span className="sr-only">Settings</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent side="right">Settings</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </nav>
      </aside>
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline" className="sm:hidden">
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="sm:max-w-xs">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="grid gap-6 text-lg font-medium mt-4">
                 {navItems.map(item => (
                     <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center gap-4 px-2.5 ${pathname === item.href ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                    </Link>
                 ))}
                 {role === 'admin' && (
                    <Link
                    href={settingsPath}
                    className={`flex items-center gap-4 px-2.5 ${pathname.includes('/settings') ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                    <Settings className="h-5 w-5" />
                    Settings
                    </Link>
                 )}
              </nav>
            </SheetContent>
          </Sheet>
          <h1 className="flex-1 text-xl font-semibold">Dashboard</h1>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="relative h-8 w-8"
              >
                <Bell className="h-4 w-4" />
                <span className="sr-only">Notifications</span>
                {notifications.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full p-0">
                    {notifications.length}
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <DropdownMenuItem
                    key={notification.id}
                    className="flex flex-col items-start gap-1"
                  >
                    <div className="font-medium">{notification.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {notification.content.substring(0, 50)}...
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {notification.date}
                    </div>
                  </DropdownMenuItem>
                ))
              ) : (
                <DropdownMenuItem>No new notifications</DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <AlertDialog>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="overflow-hidden rounded-full"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={PLACEHOLDER_AVATAR.imageUrl}
                      alt="User"
                      data-ai-hint={PLACEHOLDER_AVATAR.imageHint}
                    />
                    <AvatarFallback>A</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{userRole} User</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={settingsPath}>Settings</Link>
                </DropdownMenuItem>
                <AlertDialogTrigger asChild>
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Support</DropdownMenuItem>
                </AlertDialogTrigger>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle>Support Information</AlertDialogTitle>
                <AlertDialogDescription>
                    For any issues or inquiries, please contact your school's administration. You can typically reach them at{' '}
                    <a href="mailto:admin@educentral.school" className="underline">admin@educentral.school</a>.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel>Close</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </header>
        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8"
          >
            {children}
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  );
}
