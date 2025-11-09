'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, Trash2, Edit } from 'lucide-react';

interface Goal {
  id: string;
  title: string;
  description: string | null;
  emotional_outcome: string | null;
  status: string;
  target_date: string | null;
  milestones?: any[];
  tasks?: any[];
}

export default function GoalDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { toast } = useToast();
  const [goal, setGoal] = useState<Goal | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchGoal();
  }, [params.id]);

  const fetchGoal = async () => {
    try {
      const response = await fetch(`/api/goals/${params.id}`);
      if (!response.ok) throw new Error('Failed to fetch goal');
      const data = await response.json();
      setGoal(data.goal);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch goal',
        variant: 'destructive',
      });
      router.push('/goals');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this goal?')) return;

    try {
      const response = await fetch(`/api/goals/${params.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete goal');

      toast({
        title: 'Success',
        description: 'Goal deleted successfully',
      });

      router.push('/goals');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to delete goal',
        variant: 'destructive',
      });
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    try {
      const response = await fetch(`/api/goals/${params.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error('Failed to update goal');

      const { goal: updatedGoal } = await response.json();
      setGoal(updatedGoal);

      toast({
        title: 'Success',
        description: 'Goal status updated',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update goal',
        variant: 'destructive',
      });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Loading goal...</p>
      </div>
    );
  }

  if (!goal) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          <Button variant="outline" size="sm" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-2 text-red-500" />
            Delete
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardTitle className="text-3xl">{goal.title}</CardTitle>
              <Badge variant="outline" className="capitalize">
                {goal.status.replace('_', ' ')}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {goal.description && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
              <p className="text-gray-600">{goal.description}</p>
            </div>
          )}

          {goal.emotional_outcome && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Emotional Outcome</h3>
              <p className="text-gray-600 italic">{goal.emotional_outcome}</p>
            </div>
          )}

          {goal.target_date && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Target Date</h3>
              <p className="text-gray-600">
                {new Date(goal.target_date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          )}

          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Update Status</h3>
            <div className="flex flex-wrap gap-2">
              {['not_started', 'in_progress', 'on_hold', 'completed', 'abandoned'].map((status) => (
                <Button
                  key={status}
                  variant={goal.status === status ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => handleStatusChange(status)}
                >
                  {status.replace('_', ' ')}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Milestones and Tasks sections can be added here */}
      <Card>
        <CardHeader>
          <CardTitle>Milestones & Tasks</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-8">
            Milestone and task management coming soon!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
