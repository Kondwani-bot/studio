import { ApplicationList } from '@/components/dashboard/application-list';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AdminPage() {
  return (
    <div className="grid gap-4">
      <h1 className="text-2xl font-semibold md:text-3xl">Admin Panel</h1>
      <ApplicationList />
    </div>
  );
}
