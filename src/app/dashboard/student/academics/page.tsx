
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Download, FileText, Menu } from 'lucide-react';
import { studentData } from '@/lib/data';
import { AnalyticsCharts } from '@/components/dashboard/analytics-charts';

const subjects = [
  { name: 'Mathematics', teacher: 'Mr. Smith' },
  { name: 'English Literature', teacher: 'Ms. Jones' },
  { name: 'Physics', teacher: 'Dr. Lee' },
  { name: 'World History', teacher: 'Mrs. Davis' },
  { name: 'Art & Design', teacher: 'Mr. Brown' },
];

const studyMaterials = [
  { id: 1, title: 'Algebra Chapter 5 Notes', subject: 'Math', type: 'PDF' },
  { id: 2, title: 'Shakespeare Sonnets Analysis', subject: 'English', type: 'DOCX' },
  { id: 3, title: 'Thermodynamics Lecture Slides', subject: 'Physics', type: 'PPT' },
];

type AcademicTab = 'subjects' | 'results' | 'materials';

export default function AcademicsPage() {
  const [activeTab, setActiveTab] = useState<AcademicTab>('subjects');

  const renderContent = (tab: AcademicTab) => {
    switch (tab) {
      case 'subjects':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Enrolled Subjects</CardTitle>
              <CardDescription>
                Your subjects for the current academic year.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject Name</TableHead>
                    <TableHead>Teacher</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subjects.map((subject) => (
                    <TableRow key={subject.name}>
                      <TableCell className="font-medium">
                        {subject.name}
                      </TableCell>
                      <TableCell>{subject.teacher}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        );
      case 'results':
        return (
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Exam Results</CardTitle>
                <CardDescription>
                  Your performance in the latest exams.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Subject</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead className="text-right">Score</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentData.results.map((result) => (
                      <TableRow key={result.subject}>
                        <TableCell className="font-medium">
                          {result.subject}
                        </TableCell>
                        <TableCell>{result.grade}</TableCell>
                        <TableCell className="text-right">
                          {result.score}%
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <AnalyticsCharts />
          </div>
        );
      case 'materials':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Study Materials</CardTitle>
              <CardDescription>
                Download notes and materials uploaded by your teachers.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {studyMaterials.map((material) => (
                  <div
                    key={material.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between rounded-lg border p-3 gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-6 w-6 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{material.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {material.subject} - {material.type}
                        </p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="w-full sm:w-auto">
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };
  
  const getTabName = (tab: AcademicTab) => {
    switch (tab) {
      case 'subjects': return 'Subjects';
      case 'results': return 'Exams & Results';
      case 'materials': return 'Study Materials';
    }
  }

  return (
    <div className="grid gap-6">
      <h1 className="text-2xl font-semibold md:text-3xl">Academics</h1>

      {/* Desktop Tabs */}
      <Tabs
        defaultValue="subjects"
        className="w-full hidden md:block"
        onValueChange={(value) => setActiveTab(value as AcademicTab)}
      >
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="subjects">Subjects</TabsTrigger>
          <TabsTrigger value="results">Exams & Results</TabsTrigger>
          <TabsTrigger value="materials">Study Materials</TabsTrigger>
        </TabsList>
        <TabsContent value="subjects">{renderContent('subjects')}</TabsContent>
        <TabsContent value="results">{renderContent('results')}</TabsContent>
        <TabsContent value="materials">
          {renderContent('materials')}
        </TabsContent>
      </Tabs>

      {/* Mobile Dropdown */}
      <div className="w-full md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full justify-center gap-2">
              <Menu className="h-4 w-4" />
              <span>{getTabName(activeTab)}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="center" className="w-[--radix-dropdown-menu-trigger-width]">
            <DropdownMenuItem onClick={() => setActiveTab('subjects')}>
              Subjects
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setActiveTab('results')}>
              Exams & Results
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setActiveTab('materials')}>
              Study Materials
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="mt-4">{renderContent(activeTab)}</div>
      </div>
    </div>
  );
}
