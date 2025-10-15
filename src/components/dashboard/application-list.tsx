
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { UserApplication } from '@/lib/types';
import { collection } from 'firebase/firestore';
import { AnimatedList } from '../ui/animated-list';
import { Button } from '../ui/button';
import { approveUserAction, declineUserAction } from '@/app/auth-actions';
import { useToast } from '@/hooks/use-toast';

export function ApplicationList() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const applicationsCollection = useMemoFirebase(
    () => collection(firestore, 'userApplications'),
    [firestore]
  );
  const { data: applications, isLoading } =
    useCollection<UserApplication>(applicationsCollection);

  const handleApprove = async (application: UserApplication) => {
    toast({ title: 'Approving application...' });
    const result = await approveUserAction({ 
        applicationId: application.id,
        email: application.email,
        firstName: application.firstName,
        lastName: application.lastName,
        role: application.role
    });
    if (result.success) {
      toast({ title: 'Application Approved', description: `${application.firstName} ${application.lastName} is now a user.` });
    } else {
      toast({ variant: 'destructive', title: 'Approval Failed', description: result.error });
    }
  };

  const handleDecline = async (application: UserApplication) => {
    toast({ title: 'Declining application...' });
    const result = await declineUserAction({ applicationId: application.id });
     if (result.success) {
      toast({ title: 'Application Declined' });
    } else {
      toast({ variant: 'destructive', title: 'Decline Failed', description: result.error });
    }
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
