'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { Plus, Target, TrendingUp, Pause, CheckCircle, XCircle } from 'lucide-react';

interface Goal {
  id: string;
  title: string;
  description: string | null;
  status: 'not_started' | 'in_progress' | 'completed' | 'on_hold' | 'abandoned';
  target_date: string | null;
  milestones?: any[];
  tasks?: any[];
}

const statusConfig = {
  not_started: { label: 'Not Started', icon: Circle, color: 'text-gray-500' },
  in_progress: { label: 'In Progress', icon: TrendingUp, color: 'text-blue-500' },
  completed: { label: 'Completed', icon: CheckCircle, color: 'text-green-500' },
  on_hold: { label: 'On Hold', icon: Pause, color: 'text-yellow-500' },
  abandoned: { label: 'Abandoned', icon: XCircle, color: 'text-red-500' },
};

function Circle({ className }: { className?: string }) {
  return <div className={`h-5 w-5 rounded-full border-2 ${className}`} />;
}

export default function GoalsPage() {
  const { toast } = useToast();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const response = await fetch('/api/goals');
      const data = await response.json();
      setGoals(data.goals || []);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch goals',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Loading goals...</p>
      </div>
    );
  }

  const activeGoals = goals.filter(g => g.status !== 'completed' && g.status !== 'abandoned');
  const completedGoals = goals.filter(g => g.status === 'completed');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Goals</h1>
          <p className="text-gray-600 mt-2">
            Track your goals and milestones
          </p>
        </div>
        <Link href="/goals/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            New Goal
          </Button>
        </Link>
      </div>

      {/* Active Goals */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Active Goals</h2>
        {activeGoals.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Target className="h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-500 mb-4">No active goals yet</p>
              <Link href="/goals/new">
                <Button>Create Your First Goal</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activeGoals.map((goal) => {
              const StatusIcon = statusConfig[goal.status].icon;
              return (
                <Link key={goal.id} href={`/goals/${goal.id}`}>
                  <Card className="hover:shadow-lg transition cursor-pointer h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="text-lg">{goal.title}</CardTitle>
                        <StatusIcon className={`h-5 w-5 ${statusConfig[goal.status].color}`} />
                      </div>
                      <CardDescription className="line-clamp-2">
                        {goal.description || 'No description'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {goal.target_date && (
                          <div className="text-sm text-gray-600">
                            Target: {new Date(goal.target_date).toLocaleDateString()}
                          </div>
                        )}
                        <div className="flex gap-2">
                          {goal.milestones && goal.milestones.length > 0 && (
                            <Badge variant="outline">
                              {goal.milestones.length} milestone{goal.milestones.length !== 1 ? 's' : ''}
                            </Badge>
                          )}
                          {goal.tasks && goal.tasks.length > 0 && (
                            <Badge variant="outline">
                              {goal.tasks.length} task{goal.tasks.length !== 1 ? 's' : ''}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Completed Goals */}
      {completedGoals.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Completed Goals ({completedGoals.length})
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {completedGoals.map((goal) => (
              <Link key={goal.id} href={`/goals/${goal.id}`}>
                <Card className="hover:shadow-lg transition cursor-pointer opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-lg line-through">{goal.title}</CardTitle>
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
