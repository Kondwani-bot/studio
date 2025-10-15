
'use client';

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
import { useToast } from '@/hooks/use-toast';
import { PLACEHOLDER_AVATAR } from '@/lib/placeholder-images';

const studentProfile = {
    name: 'Alex Doe',
    studentId: 'S001',
    class: '10A',
    email: 'alex.doe@example.com',
    phone: '+1 (555) 555-1234',
    address: '123 Education Lane, Knowledge City, USA',
    guardian: {
        name: 'Jane Doe',
        relation: 'Mother',
        phone: '+1 (555) 555-5678',
        email: 'jane.doe@example.com'
    }
}

export default function StudentProfilePage() {
    const { toast } = useToast();
  
  const handleUpdate = () => {
    toast({
      title: 'Request Sent',
      description: 'Your request to update information has been sent to the admin for approval.',
    });
  };

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold">Personal Profile</h1>
        <Card>
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Avatar className="h-24 w-24">
                        <AvatarImage src={PLACEHOLDER_AVATAR.imageUrl} />
                        <AvatarFallback>AD</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-3xl">{studentProfile.name}</CardTitle>
                        <CardDescription>Student ID: {studentProfile.studentId} | Class: {studentProfile.class}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold text-lg mb-2">Contact Information</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <Label>Email</Label>
                            <p className="text-muted-foreground">{studentProfile.email}</p>
                        </div>
                        <div>
                            <Label>Phone Number</Label>
                            <p className="text-muted-foreground">{studentProfile.phone}</p>
                        </div>
                        <div className="col-span-2">
                            <Label>Address</Label>
                            <p className="text-muted-foreground">{studentProfile.address}</p>
                        </div>
                    </div>
                </div>
                 <div>
                    <h3 className="font-semibold text-lg mb-2">Guardian Information</h3>
                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <Label>Name</Label>
                            <p className="text-muted-foreground">{studentProfile.guardian.name} ({studentProfile.guardian.relation})</p>
                        </div>
                        <div>
                            <Label>Phone Number</Label>
                            <p className="text-muted-foreground">{studentProfile.guardian.phone}</p>
                        </div>
                        <div className="col-span-2">
                            <Label>Email</Label>
                            <p className="text-muted-foreground">{studentProfile.guardian.email}</p>
                        </div>
                    </div>
                </div>
                <div className="flex justify-end">
                    <Button onClick={handleUpdate}>Request to Update Information</Button>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}

