import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
      <Card>
        <CardHeader>
          <CardTitle>Progress Analytics & Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-12">
            Analytics dashboard coming in future updates
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
