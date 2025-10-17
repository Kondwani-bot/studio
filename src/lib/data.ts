
import type { Student, Teacher, Announcement, UserApplication, StudentMessage, Assignment } from './types';

export const initialStudents: Student[] = [
  { id: 'S001', firstName: 'Alice', lastName: 'Johnson', email: 'alice@example.com', classId: '10A' },
  { id: 'S002', firstName: 'Bob', lastName: 'Williams', email: 'bob@example.com', classId: '10A' },
  { id: 'S003', firstName: 'Charlie', lastName: 'Brown', email: 'charlie@example.com', classId: '10B' },
  { id: 'S004', firstName: 'Diana', lastName: 'Miller', email: 'diana@example.com', classId: '10B' },
  { id: 'S005', firstName: 'Ethan', lastName: 'Davis', email: 'ethan@example.com', classId: '11A' },
];

export const initialTeachers: Teacher[] = [
  { id: 'T01', firstName: 'John', lastName: 'Smith', email: 'j.smith@example.com', subjectIds: ['Math'] },
  { id: 'T02', firstName: 'Mary', lastName: 'Jones', email: 'm.jones@example.com', subjectIds: ['English'] },
  { id: 'T03', firstName: 'David', lastName: 'Lee', email: 'd.lee@example.com', subjectIds: ['Science'] },
];

export const initialApplications: UserApplication[] = [
    {
        id: 'APP001',
        firstName: 'New',
        lastName: 'Student',
        email: 'new.student@example.com',
        role: 'student',
        status: 'pending',
        createdAt: new Date(),
    },
    {
        id: 'APP002',
        firstName: 'Prospective',
        lastName: 'Teacher',
        email: 'p.teacher@example.com',
        role: 'teacher',
        status: 'pending',
        createdAt: new Date(),
    }
]

export const adminNotifications: Announcement[] = [
    {
        id: 'A01',
        title: 'New Student Application',
        content: 'A new student application from "New Student" is pending approval.',
        date: '2023-11-01',
        author: 'System',
    },
    {
        id: 'A02',
        title: 'Server Maintenance',
        content: 'Scheduled server maintenance is planned for this Friday at 10 PM.',
        date: '2023-10-30',
        author: 'System',
    }
];

export const teacherNotifications: Announcement[] = [
    {
        id: 'T01',
        title: 'Gradebook Submitted',
        content: 'Your gradebook for Class 10A has been successfully submitted.',
        date: '2023-11-01',
        author: 'System',
    },
    {
        id: 'T02',
        title: 'Parent-Teacher Meeting',
        content: 'A reminder about the upcoming parent-teacher meeting next week.',
        date: '2023-10-29',
        author: 'Admin',
    }
];

export const studentNotifications: Announcement[] = [
    {
        id: 'S01',
        title: 'New Assignment Graded',
        content: 'Your "Algebra II Worksheet" has been graded by Mr. Smith.',
        date: '2023-11-02',
        author: 'Mr. Smith',
    },
    {
        id: 'S02',
        title: 'Upcoming Exam',
        content: 'Your Science mid-term exam is scheduled for next Monday.',
        date: '2023-10-28',
        author: 'Dr. Lee',
    }
];

export const studentData = {
  name: 'Alex Doe',
  attendance: '98%',
  results: [
    { subject: 'Math', grade: 'A-', score: 91 },
    { subject: 'Science', grade: 'B+', score: 88 },
    { subject: 'English', grade: 'A', score: 95 },
    { subject: 'History', grade: 'B', score: 82 },
  ],
  fees: {
    status: 'Paid',
    amount: '$5,000',
    dueDate: 'N/A',
  },
};

export const assignments: Assignment[] = [
    { id: 'AS01', subject: 'Math', title: 'Algebra II Worksheet', description: 'Complete all odd-numbered problems in the Chapter 5 worksheet. Show all your work.', dueDate: '2023-11-05', status: 'Pending' },
    { id: 'AS02', subject: 'Science', title: 'Lab Report: Photosynthesis', description: 'Write a 2-page lab report on the photosynthesis experiment conducted in class. Include your hypothesis, methodology, results, and conclusion.', dueDate: '2023-11-08', status: 'Submitted' },
    { id: 'AS03', subject: 'English', title: 'Essay: The Great Gatsby', description: 'Write a 5-paragraph essay on the theme of the American Dream in The Great Gatsby. Use at least three quotes from the book.', dueDate: '2023-11-10', status: 'Pending' },
    { id: 'AS04', subject: 'History', title: 'Research Paper: The Roman Empire', description: 'Write a 3-page research paper on the rise and fall of the Roman Empire. Cite at least two primary sources.', dueDate: '2023-11-12', status: 'Pending' },
];

export const initialAssignments = [
    {
      id: 'HW001',
      title: 'Algebra II Worksheet',
      classId: '10A',
      dueDate: '2023-11-15',
      submissions: 12,
      totalStudents: 15,
    },
    {
      id: 'HW002',
      title: 'Trigonometry Problems',
      classId: '11B',
      dueDate: '2023-11-18',
      submissions: 16,
      totalStudents: 18,
    },
  ];

export const subjectPerformanceData = [
  { subject: 'Math', performance: 85 },
  { subject: 'Science', performance: 92 },
  { subject: 'English', performance: 78 },
  { subject: 'History', performance: 88 },
  { subject: 'Art', performance: 95 },
];

export const attendanceTrendData = [
  { month: 'Jan', attendance: 95 },
  { month: 'Feb', attendance: 92 },
  { month: 'Mar', attendance: 93 },
  { month: 'Apr', attendance: 88 },
  { month: 'May', attendance: 91 },
  { month: 'Jun', attendance: 85 },
];


export const initialTeacherClasses = [
    {
      id: '10A',
      subject: 'Mathematics',
      schedule: 'Mon, Wed, Fri (10:00 AM - 11:00 AM)',
      students: initialStudents.filter((s) => s.classId === '10A'),
    },
    {
      id: '11B',
      subject: 'Mathematics',
      schedule: 'Tue, Thu (1:00 PM - 2:30 PM)',
      students: initialStudents.filter(
        (s) => s.classId === '10B' || s.classId === '11A'
      ),
    },
  ];

export const studentMessages: StudentMessage[] = [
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
