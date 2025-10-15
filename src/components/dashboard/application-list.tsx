
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { UserApplication } from '@/lib/types';
import { AnimatedList } from '../ui/animated-list';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { initialApplications } from '@/lib/data';

export function ApplicationList() {
  const { toast } = useToast();
  const [applications, setApplications] = useState<UserApplication[]>(initialApplications);
  const [isLoading, setIsLoading] = useState(false);

  const handleApprove = async (application: UserApplication) => {
    toast({ title: 'Approving application...' });
    setApplications(prev => prev.filter(a => a.id !== application.id));
    toast({ title: 'Application Approved', description: `${application.firstName} ${application.lastName} is now a user.` });
  };

  const handleDecline = async (application: UserApplication) => {
    toast({ title: 'Declining application...' });
    setApplications(prev => prev.filter(a => a.id !== application.id));
    toast({ title: 'Application Declined' });
  };

  const renderItem = (application: UserApplication) => (
    <div className="flex justify-between items-center w-full">
      <div className="flex-1">
        <div className="font-medium">{`${application.firstName} ${application.lastName}`}</div>
        <div className="text-sm text-muted-foreground">
          {application.email}
        </div>
      </div>
      <div className="flex-1 text-center capitalize">{application.role}</div>
      <div className="text-right">
        <div className="flex justify-end gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleApprove(application)}
          >
            Approve
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => handleDecline(application)}
          >
            Decline
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>User Applications</CardTitle>
        <CardDescription>
          Review and approve or decline new user applications.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading applications...</p>}
        {applications && applications.length > 0 ? (
          <AnimatedList items={applications} renderItem={renderItem} />
        ) : (
          !isLoading && <p>No pending applications.</p>
        )}
      </CardContent>
    </Card>
  );
}
