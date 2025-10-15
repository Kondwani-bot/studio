import { AttendanceSummary } from '@/components/dashboard/attendance-summary';

export default function AttendancePage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold">Attendance Management</h1>
      <div className="max-w-2xl">
        <AttendanceSummary />
      </div>
    </div>
  );
}
