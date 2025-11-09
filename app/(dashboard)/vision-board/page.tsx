import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function VisionBoardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Vision Board</h1>
      <Card>
        <CardHeader>
          <CardTitle>Your Vision Gallery</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-12">
            AI-powered vision board generation coming in Phase 2
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
