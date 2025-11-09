import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { Task } from '@/models';
import { updateTaskSchema } from '@/lib/validations/task';
import { Op } from 'sequelize';

/**
 * GET /api/tasks/:id
 * Get a single task by ID
 */
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const task = await Task.findOne({
      where: {
        id: params.id,
        user_id: session.user.id,
      },
    });

    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    return NextResponse.json({ task });
  } catch (error) {
    console.error('Error fetching task:', error);
    return NextResponse.json({ error: 'Failed to fetch task' }, { status: 500 });
  }
}

/**
 * PATCH /api/tasks/:id
 * Update a task
 */
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const task = await Task.findOne({
      where: {
        id: params.id,
        user_id: session.user.id,
      },
    });

    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    const body = await req.json();
    const validatedData = updateTaskSchema.parse(body);

    // If updating is_frog to true, check for existing frog task
    if (validatedData.is_frog === true && !task.is_frog) {
      const today = new Date().toISOString().split('T')[0];
      const existingFrog = await Task.findOne({
        where: {
          user_id: session.user.id,
          is_frog: true,
          scheduled_date: today,
          id: { [Op.ne]: params.id },
          status: {
            [Op.notIn]: ['completed', 'cancelled'],
          },
        },
      });

      if (existingFrog) {
        return NextResponse.json(
          { error: 'You can only have one "Eat the Frog" task per day' },
          { status: 400 }
        );
      }
    }

    // If marking as completed, set completed_at
    if (validatedData.status === 'completed' && task.status !== 'completed') {
      validatedData.completed_at = new Date().toISOString();
    }

    await task.update(validatedData);

    return NextResponse.json({ task });
  } catch (error: any) {
    console.error('Error updating task:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: 'Failed to update task' }, { status: 500 });
  }
}

/**
 * DELETE /api/tasks/:id
 * Delete a task
 */
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const task = await Task.findOne({
      where: {
        id: params.id,
        user_id: session.user.id,
      },
    });

    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    await task.destroy();

    return NextResponse.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    return NextResponse.json({ error: 'Failed to delete task' }, { status: 500 });
  }
}
