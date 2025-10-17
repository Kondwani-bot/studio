export type Student = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  classId: string;
};

export type Teacher = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  subjectIds?: string[];
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
};

export type UserApplication = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: 'student' | 'teacher';
    status: 'pending' | 'approved' | 'rejected';
    createdAt: Date;
}

export type StudentMessage = {
  id: number;
  sender: string;
  subject: string;
  body: string;
  avatar: string;
  read: boolean;
};

export type Assignment = {
  id: string;
  subject: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'Pending' | 'Submitted';
};
