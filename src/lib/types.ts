export type Student = {
  id: string;
  name: string;
  class: string;
  attendance: number;
  grade: number;
};

export type Teacher = {
  id: string;
  name: string;
  subject: string;
};

export type Announcement = {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
};
