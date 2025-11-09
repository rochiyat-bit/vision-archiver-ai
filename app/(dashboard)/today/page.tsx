'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { Plus, CheckCircle2, Circle, Flag } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description: string | null;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: string;
  is_frog: boolean;
  goal?: {
    id: string;
    title: string;
  };
}

const priorityColors = {
  low: 'bg-gray-500',
  medium: 'bg-blue-500',
  high: 'bg-orange-500',
  urgent: 'bg-red-500',
};

export default function TodayPage() {
  const { data: session } = useSession();
  const { toast } = useToast();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await fetch('/api/tasks/today');
      const data = await response.json();
      setTasks(data.tasks || []);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch tasks',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTaskTitle,
          scheduled_date: today,
          status: 'todo',
        }),
      });

      if (!response.ok) throw new Error('Failed to create task');

      const { task } = await response.json();
      setTasks([...tasks, task]);
      setNewTaskTitle('');
      toast({
        title: 'Success',
        description: 'Task created successfully',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create task',
        variant: 'destructive',
      });
    }
  };

  const handleToggleComplete = async (taskId: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'completed' ? 'todo' : 'completed';
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) throw new Error('Failed to update task');

      setTasks(tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t));

      if (newStatus === 'completed') {
        toast({
          title: 'Task completed!',
          description: 'Great work! Keep it up!',
        });
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update task',
        variant: 'destructive',
      });
    }
  };

  const frogTask = tasks.find(t => t.is_frog);
  const regularTasks = tasks.filter(t => !t.is_frog);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Loading tasks...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Today</h1>
        <p className="text-gray-600 mt-2">
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
      </div>

      {/* Eat the Frog Section */}
      {frogTask && (
        <Card className="border-2 border-green-500 bg-gradient-to-r from-green-50 to-emerald-50">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Flag className="h-6 w-6 text-green-600" />
              <CardTitle className="text-green-900">Eat the Frog</CardTitle>
            </div>
            <CardDescription className="text-green-700">
              Your most important task today
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-start space-x-4">
              <button
                onClick={() => handleToggleComplete(frogTask.id, frogTask.status)}
                className="mt-1"
              >
                {frogTask.status === 'completed' ? (
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                ) : (
                  <Circle className="h-6 w-6 text-gray-400 hover:text-green-600" />
                )}
              </button>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{frogTask.title}</h3>
                {frogTask.description && (
                  <p className="text-gray-600 mt-1">{frogTask.description}</p>
                )}
                {frogTask.goal && (
                  <Badge variant="outline" className="mt-2">
                    {frogTask.goal.title}
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Regular Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>Tasks</CardTitle>
          <CardDescription>
            {regularTasks.length} task{regularTasks.length !== 1 ? 's' : ''} for today
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Add Task Form */}
          <form onSubmit={handleCreateTask} className="flex space-x-2">
            <Input
              placeholder="Add a new task..."
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
            />
            <Button type="submit">
              <Plus className="h-4 w-4 mr-2" />
              Add
            </Button>
          </form>

          {/* Task List */}
          <div className="space-y-3">
            {regularTasks.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No tasks for today. Add one above to get started!
              </p>
            ) : (
              regularTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start space-x-4 p-4 rounded-lg border bg-white hover:shadow-md transition"
                >
                  <button
                    onClick={() => handleToggleComplete(task.id, task.status)}
                    className="mt-1"
                  >
                    {task.status === 'completed' ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    ) : (
                      <Circle className="h-5 w-5 text-gray-400 hover:text-blue-600" />
                    )}
                  </button>
                  <div className="flex-1">
                    <h4 className={`font-medium ${task.status === 'completed' ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                      {task.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-2">
                      <span className={`h-2 w-2 rounded-full ${priorityColors[task.priority]}`} />
                      <span className="text-xs text-gray-500 capitalize">{task.priority}</span>
                      {task.goal && (
                        <Badge variant="outline" className="text-xs">
                          {task.goal.title}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
