import type { Student, Teacher, Announcement } from './types';

export const students: Student[] = [
  { id: 'S001', name: 'Alice Johnson', class: '10A', attendance: 98, grade: 88 },
  { id: 'S002', name: 'Bob Williams', class: '10A', attendance: 82, grade: 76 },
  { id: 'S003', name: 'Charlie Brown', class: '10B', attendance: 99, grade: 92 },
  { id: 'S004', name: 'Diana Miller', class: '10B', attendance: 75, grade: 68 },
  { id: 'S005', name: 'Ethan Davis', class: '11A', attendance: 91, grade: 85 },
  { id: 'S006', name: 'Fiona Green', class: '11A', attendance: 95, grade: 89 },
  { id: 'S007', name: 'George Harris', class: '11B', attendance: 88, grade: 81 },
  { id: 'S008', name: 'Hannah Clark', class: '11B', attendance: 92, grade: 90 },
  { id: 'S009', name: 'Ian Lewis', class: '12A', attendance: 97, grade: 94 },
  { id: 'S010', name: 'Jane Walker', class: '12A', attendance: 85, grade: 78 },
  { id: 'S011', name: 'Kevin Hall', class: '12B', attendance: 99, grade: 95 },
  { id: 'S012', name: 'Laura Allen', class: '10C', attendance: 89, grade: 82 },
  { id: 'S013', name: 'Mason Young', class: '10C', attendance: 93, grade: 87 },
  { id: 'S014', name: 'Nina King', class: '11C', attendance: 80, grade: 75 },
  { id: 'S015', name: 'Oscar Wright', class: '11C', attendance: 96, grade: 91 },
  { id: 'S016', name: 'Penny Scott', class: '12C', attendance: 87, grade: 80 },
  { id: 'S017', name: 'Quinn Adams', class: '10A', attendance: 94, grade: 89 },
  { id: 'S018', name: 'Rachel Baker', class: '10B', attendance: 81, grade: 77 },
  { id: 'S019', name: 'Sam Carter', class: '11A', attendance: 90, grade: 84 },
  { id: 'S020', name: 'Tina Davis', class: '11B', attendance: 86, grade: 79 },
  { id: 'S021', name: 'Uma Evans', class: '12A', attendance: 98, grade: 93 },
  { id: 'S022', name: 'Victor Frank', class: '12B', attendance: 84, grade: 78 },
  { id: 'S023', name: 'Wendy Ghale', class: '10C', attendance: 93, grade: 88 },
  { id: 'S024', name: 'Xander Hill', class: '11C', attendance: 89, grade: 81 },
  { id: 'S025', name: 'Yara Irwin', class: '12C', attendance: 95, grade: 90 },
  { id: 'S026', name: 'Zane Jones', class: '10A', attendance: 83, grade: 75 },
  { id: 'S027', name: 'Ava Smith', class: '10B', attendance: 99, grade: 96 },
  { id: 'S028', name: 'Billie Jean', class: '11A', attendance: 92, grade: 86 },
];

export const teachers: Teacher[] = [
  { id: 'T01', name: 'Mr. Smith', subject: 'Mathematics' },
  { id: 'T02', name: 'Ms. Jones', subject: 'English' },
  { id: 'T03', name: 'Dr. Lee', subject: 'Science' },
];

export const announcements: Announcement[] = [
  {
    id: 'A01',
    title: 'Mid-term Exams Schedule',
    content:
      'The mid-term exams will be held from October 25th to October 31st. Please find the detailed schedule on the school website.',
    date: '2023-10-15',
    author: 'Admin',
  },
  {
    id: 'A02',
    title: 'Science Fair Submissions',
    content:
      'The deadline for science fair project submissions is November 10th. Please submit your projects to Dr. Lee.',
    date: '2023-10-20',
    author: 'Dr. Lee',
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

export { type Student, type Teacher };
