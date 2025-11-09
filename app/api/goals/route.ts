import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { Goal, Milestone, Task } from '@/models';
import { createGoalSchema } from '@/lib/validations/goal';
import { hasReachedLimit, TIER_LIMITS } from '@/lib/subscription';

/**
 * GET /api/goals
 * Get all goals for the authenticated user
 */
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const vision_id = searchParams.get('vision_id');
    const status = searchParams.get('status');
    const include_archived = searchParams.get('include_archived') === 'true';

    const where: any = { user_id: session.user.id };

    if (vision_id) where.vision_id = vision_id;
    if (status) where.status = status;
    if (!include_archived) where.is_archived = false;

    const goals = await Goal.findAll({
      where,
      include: [
        {
          model: Milestone,
          as: 'milestones',
        },
        {
          model: Task,
          as: 'tasks',
        },
      ],
      order: [['sort_order', 'ASC'], ['created_at', 'DESC']],
    });

    return NextResponse.json({ goals });
  } catch (error) {
    console.error('Error fetching goals:', error);
    return NextResponse.json({ error: 'Failed to fetch goals' }, { status: 500 });
  }
}

/**
 * POST /api/goals
 * Create a new goal
 */
export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check subscription limits
    const goalCount = await Goal.count({ where: { user_id: session.user.id } });
    const tier = session.user.subscriptionTier as keyof typeof TIER_LIMITS;

    if (hasReachedLimit(tier, 'maxGoals', goalCount)) {
      return NextResponse.json(
        {
          error: 'Goal limit reached',
          message: `You have reached the maximum number of goals for your ${tier} plan`,
        },
        { status: 403 }
      );
    }

    const body = await req.json();
    const validatedData = createGoalSchema.parse(body);

    const goal = await Goal.create({
      ...validatedData,
      user_id: session.user.id,
    });

    return NextResponse.json({ goal }, { status: 201 });
  } catch (error: any) {
    console.error('Error creating goal:', error);

    if (error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: 'Failed to create goal' }, { status: 500 });
  }
}
