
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
import { Search, Send, Paperclip } from 'lucide-react';
import { initialStudents } from '@/lib/data';
import { Student } from '@/lib/types';
import { PLACEHOLDER_AVATAR } from '@/lib/placeholder-images';

const conversations = [
  {
    studentId: 'S001',
    studentName: 'Alice Johnson',
    lastMessage: 'Sure, I can submit it by tomorrow.',
    avatar: 'https://picsum.photos/seed/student1/100/100',
    unread: 0,
    messages: [
      { sender: 'teacher', text: 'Hi Alice, please remember to submit your assignment.' },
      { sender: 'student', text: 'Sure, I can submit it by tomorrow.' },
    ]
  },
  {
    studentId: 'S002',
    studentName: 'Bob Williams',
    lastMessage: 'I have a question about the homework.',
    avatar: 'https://picsum.photos/seed/student2/100/100',
    unread: 1,
    messages: [
       { sender: 'student', text: 'I have a question about the homework.' },
    ]
  },
];

type Conversation = typeof conversations[0];

export default function TeacherMessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0]);

  return (
    <div className="grid gap-6 h-[calc(100vh-8rem)] md:h-[calc(100vh-10rem)]">
      <h1 className="text-2xl font-semibold md:text-3xl">Messages</h1>
      <div className="grid md:grid-cols-3 gap-6 h-full">
        <div className="md:col-span-1 flex flex-col gap-4">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search students..." className="pl-8" />
            </div>
          <Card className="flex-grow overflow-y-auto">
            <CardContent className="p-2">
                {conversations.map(convo => (
                    <button key={convo.studentId} onClick={() => setSelectedConversation(convo)} className={`flex items-start gap-3 p-3 w-full text-left rounded-lg transition-colors ${selectedConversation?.studentId === convo.studentId ? 'bg-muted' : 'hover:bg-muted/50'}`}>
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={convo.avatar} alt={convo.studentName} />
                            <AvatarFallback>{convo.studentName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 overflow-hidden">
                            <p className={`font-medium ${convo.unread > 0 ? 'font-bold' : ''}`}>{convo.studentName}</p>
                            <p className={`text-sm text-muted-foreground truncate ${convo.unread > 0 ? 'text-foreground' : ''}`}>{convo.lastMessage}</p>
                        </div>
                    </button>
                ))}
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          {selectedConversation ? (
            <Card className="h-full flex flex-col">
              <CardHeader className="flex flex-row items-center gap-4">
                 <Avatar className="h-12 w-12">
                    <AvatarImage src={selectedConversation.avatar} alt={selectedConversation.studentName} />
                    <AvatarFallback>{selectedConversation.studentName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle>{selectedConversation.studentName}</CardTitle>
                    <CardDescription>Class 10A</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow overflow-y-auto space-y-4">
                {selectedConversation.messages.map((msg, index) => (
                    <div key={index} className={`flex items-end gap-2 ${msg.sender === 'teacher' ? 'justify-end' : ''}`}>
                        {msg.sender === 'student' && (
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={selectedConversation.avatar} />
                                <AvatarFallback>{selectedConversation.studentName.charAt(0)}</AvatarFallback>
                            </Avatar>
                        )}
                        <div className={`rounded-lg px-4 py-2 max-w-xs lg:max-w-md ${msg.sender === 'teacher' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                            {msg.text}
                        </div>
                         {msg.sender === 'teacher' && (
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={PLACEHOLDER_AVATAR.imageUrl} />
                                <AvatarFallback>T</AvatarFallback>
                            </Avatar>
                        )}
                    </div>
                ))}
              </CardContent>
               <CardContent>
                <div className="relative">
                  <Textarea placeholder="Type your message..." className="pr-24" />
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
                    <p>Select a conversation to view messages</p>
                </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
