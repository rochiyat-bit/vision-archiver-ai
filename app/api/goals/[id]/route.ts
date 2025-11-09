import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { Goal, Milestone, Task } from '@/models';
import { updateGoalSchema } from '@/lib/validations/goal';

/**
 * GET /api/goals/:id
 * Get a single goal by ID
 */
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const goal = await Goal.findOne({
      where: {
        id: params.id,
        user_id: session.user.id,
      },
      include: [
        {
          model: Milestone,
          as: 'milestones',
          include: [
            {
              model: Task,
              as: 'tasks',
            },
          ],
        },
        {
          model: Task,
          as: 'tasks',
        },
      ],
    });

    if (!goal) {
      return NextResponse.json({ error: 'Goal not found' }, { status: 404 });
    }

    return NextResponse.json({ goal });
  } catch (error) {
    console.error('Error fetching goal:', error);
    return NextResponse.json({ error: 'Failed to fetch goal' }, { status: 500 });
  }
}

/**
 * PATCH /api/goals/:id
 * Update a goal
 */
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const goal = await Goal.findOne({
      where: {
        id: params.id,
        user_id: session.user.id,
      },
    });

    if (!goal) {
      return NextResponse.json({ error: 'Goal not found' }, { status: 404 });
    }

    const body = await req.json();
    const validatedData = updateGoalSchema.parse(body);

    await goal.update(validatedData);

    return NextResponse.json({ goal });
  } catch (error: any) {
    console.error('Error updating goal:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: 'Failed to update goal' }, { status: 500 });
  }
}

/**
 * DELETE /api/goals/:id
 * Delete a goal
 */
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const goal = await Goal.findOne({
      where: {
        id: params.id,
        user_id: session.user.id,
      },
    });

    if (!goal) {
      return NextResponse.json({ error: 'Goal not found' }, { status: 404 });
    }

    await goal.destroy();

    return NextResponse.json({ message: 'Goal deleted successfully' });
  } catch (error) {
    console.error('Error deleting goal:', error);
    return NextResponse.json({ error: 'Failed to delete goal' }, { status: 500 });
  }
}
