
'use client';

import { useState } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import { Search, Reply, Send, Paperclip } from 'lucide-react';
import { PLACEHOLDER_AVATAR } from '@/lib/placeholder-images';

const messages = [
  {
    id: 1,
    sender: 'Mr. Smith',
    subject: 'Question about your recent homework',
    body: "Hi Alex, I had a question about your submission for the Algebra II worksheet. Could you please clarify your answer for question 5? Let's discuss it before the next class. Thanks.",
    avatar: 'https://picsum.photos/seed/teacher1/100/100',
    read: false,
  },
  {
    id: 2,
    sender: 'Ms. Jones',
    subject: 'Great work on the essay!',
    body: 'Alex, your essay on The Great Gatsby was outstanding. Your analysis was insightful and well-structured. Keep up the excellent work!',
    avatar: 'https://picsum.photos/seed/teacher2/100/100',
    read: true,
  },
  {
    id: 3,
    sender: 'School Admin',
    subject: 'Reminder: Mid-term exams next week',
    body: 'This is a friendly reminder that mid-term exams are scheduled for next week. Please check the official school portal for the detailed timetable. Good luck with your preparations.',
    avatar: 'https://picsum.photos/seed/admin/100/100',
    read: true,
  },
];

type Message = typeof messages[0];

export default function MessagesPage() {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(messages[0]);

  return (
    <div className="grid gap-6 h-[calc(100vh-8rem)] md:h-[calc(100vh-10rem)]">
      <h1 className="text-2xl font-semibold md:text-3xl">Messages</h1>
      <div className="grid md:grid-cols-3 gap-6 h-full">
        <div className="md:col-span-1 flex flex-col gap-4">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search messages..." className="pl-8" />
            </div>
          <Card className="flex-grow overflow-y-auto">
            <CardContent className="p-2">
                {messages.map(msg => (
                    <button key={msg.id} onClick={() => setSelectedMessage(msg)} className={`flex items-start gap-3 p-3 w-full text-left rounded-lg transition-colors ${selectedMessage?.id === msg.id ? 'bg-muted' : 'hover:bg-muted/50'}`}>
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={msg.avatar} alt={msg.sender} />
                            <AvatarFallback>{msg.sender.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                            <p className={`font-medium ${!msg.read ? 'font-bold' : ''}`}>{msg.sender}</p>
                            <p className={`text-sm text-muted-foreground truncate ${!msg.read ? 'text-foreground' : ''}`}>{msg.subject}</p>
                        </div>
                    </button>
                ))}
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          {selectedMessage ? (
            <Card className="h-full flex flex-col">
              <CardHeader className="flex flex-row items-center gap-4">
                 <Avatar className="h-12 w-12">
                    <AvatarImage src={selectedMessage.avatar} alt={selectedMessage.sender} />
                    <AvatarFallback>{selectedMessage.sender.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle>{selectedMessage.subject}</CardTitle>
                    <CardDescription>From: {selectedMessage.sender}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow overflow-y-auto">
                <p className="whitespace-pre-wrap">{selectedMessage.body}</p>
              </CardContent>
               <CardContent>
                <div className="relative">
                  <Textarea placeholder="Type your reply..." className="pr-24" />
                  <div className="absolute right-2.5 bottom-2.5 flex gap-2">
                     <Button variant="ghost" size="icon">
                        <Paperclip className="h-4 w-4" />
                        <span className="sr-only">Attach file</span>
                    </Button>
                    <Button size="icon">
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send message</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
             <Card className="h-full flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                    <p>Select a message to read</p>
                </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
