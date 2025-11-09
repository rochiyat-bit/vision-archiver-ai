import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function PlanPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Plan</h1>
      <Card>
        <CardHeader>
          <CardTitle>Week View & Backlog</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-12">
            Weekly planning and backlog management coming in future updates
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
