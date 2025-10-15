
'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PLACEHOLDER_AVATAR } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { Switch } from '@/components/ui/switch';

const getRoleFromPath = (path: string) => {
  if (path.startsWith('/dashboard/student')) return 'student';
  if (path.startsWith('/dashboard/teacher')) return 'teacher';
  if (path.startsWith('/dashboard/admin')) return 'admin';
  return 'admin';
};


export default function SettingsPage() {
  const { toast } = useToast();
  const pathname = usePathname();
  const role = getRoleFromPath(pathname);
  const [avatar, setAvatar] = useState(PLACEHOLDER_AVATAR.imageUrl);

  const handleSaveChanges = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: 'Settings Saved',
      description: 'Your changes have been successfully saved.',
    });
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setAvatar(event.target.result as string);
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  if (role === 'student') {
    return (
        <div className="grid gap-6">
            <h1 className="text-2xl font-semibold md:text-3xl">Settings</h1>
            <Card>
                <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>
                    Manage your password and account security.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <form className="space-y-6" onSubmit={handleSaveChanges}>
                    <div className="grid gap-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" />
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input id="confirm-password" type="password" />
                    </div>
                    <div className="flex justify-end">
                    <Button type="submit">Change Password</Button>
                    </div>
                </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                    Choose how you want to be notified.
                </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label htmlFor="email-notifications">Email Notifications</Label>
                            <p className="text-xs text-muted-foreground">Receive updates via email.</p>
                        </div>
                        <Switch id="email-notifications" defaultChecked />
                   </div>
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label htmlFor="push-notifications">Push Notifications</Label>
                            <p className="text-xs text-muted-foreground">Receive alerts directly on your device.</p>
                        </div>
                        <Switch id="push-notifications" defaultChecked />
                   </div>
                </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>
            Update your photo and personal details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={handleSaveChanges}>
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarImage
                  src={avatar}
                  alt="User"
                  data-ai-hint={PLACEHOLDER_AVATAR.imageHint}
                />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <div className="grid gap-1.5">
                <Label htmlFor="picture" className="cursor-pointer">
                  <Button asChild variant="outline">
                    <div className="flex items-center">
                      <span>Change Avatar</span>
                      <input
                        id="picture"
                        type="file"
                        className="sr-only"
                        accept="image/*"
                        onChange={handleAvatarChange}
                      />
                    </div>
                  </Button>
                </Label>
                <p className="text-xs text-muted-foreground">
                  JPG, GIF or PNG. 1MB max.
                </p>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue="Admin User" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="admin@example.com" />
            </div>
            <div className="flex justify-end">
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Organization Details</CardTitle>
          <CardDescription>
            Update your school's information.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSaveChanges}>
            <div className="grid gap-2">
              <Label htmlFor="school-name">School Name</Label>
              <Input id="school-name" defaultValue="EduCentral Academy" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="school-location">Location</Label>
              <Input id="school-location" defaultValue="Springfield, USA" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="school-number">School Number</Label>
              <Input
                id="school-number"
                type="tel"
                defaultValue="+1 (555) 123-4567"
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
