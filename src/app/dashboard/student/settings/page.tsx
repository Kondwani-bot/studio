
'use client';

import { useState } from 'react';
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
import { useToast } from '@/hooks/use-toast';
import { Switch } from '@/components/ui/switch';
import { ModeToggle } from '@/components/ui/mode-toggle';


export default function StudentSettingsPage() {
    const { toast } = useToast();

    const handleSaveChanges = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        toast({
        title: 'Settings Saved',
        description: 'Your changes have been successfully saved.',
        });
    };

    return (
        <div className="grid gap-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-semibold md:text-3xl">Settings</h1>
              <ModeToggle />
            </div>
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
