import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function FocusPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Focus</h1>
      <Card>
        <CardHeader>
          <CardTitle>Focus Sessions & Pomodoro Timer</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-12">
            Focus tracking and Pomodoro timer coming in future updates
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
