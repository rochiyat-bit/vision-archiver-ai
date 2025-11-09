import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { Task, Goal, Milestone } from '@/models';
import { createTaskSchema } from '@/lib/validations/task';
import { Op } from 'sequelize';

/**
 * GET /api/tasks
 * Get all tasks for the authenticated user
 */
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');
    const goal_id = searchParams.get('goal_id');
    const milestone_id = searchParams.get('milestone_id');
    const scheduled_date = searchParams.get('scheduled_date');

    const where: any = { user_id: session.user.id };

    if (status) where.status = status;
    if (goal_id) where.goal_id = goal_id;
    if (milestone_id) where.milestone_id = milestone_id;
    if (scheduled_date) where.scheduled_date = scheduled_date;

    const tasks = await Task.findAll({
      where,
      include: [
        {
          model: Goal,
          as: 'goal',
          attributes: ['id', 'title'],
        },
        {
          model: Milestone,
          as: 'milestone',
          attributes: ['id', 'title'],
        },
      ],
      order: [
        ['is_frog', 'DESC'],
        ['sort_order', 'ASC'],
        ['created_at', 'DESC'],
      ],
    });

    return NextResponse.json({ tasks });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
  }
}

/**
 * POST /api/tasks
 * Create a new task
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const validatedData = createTaskSchema.parse(body);

    // If is_frog is true, check if user already has a frog task for today
    if (validatedData.is_frog) {
      const today = new Date().toISOString().split('T')[0];
      const existingFrog = await Task.findOne({
        where: {
          user_id: session.user.id,
          is_frog: true,
          scheduled_date: today,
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

    const task = await Task.create({
      ...validatedData,
      user_id: session.user.id,
    });

    return NextResponse.json({ task }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating task:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 });
  }
}
