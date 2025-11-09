import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { Task, Goal } from '@/models';
import { Op } from 'sequelize';

/**
 * GET /api/tasks/today
 * Get tasks scheduled for today
 */
export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const today = new Date().toISOString().split('T')[0];

    const tasks = await Task.findAll({
      where: {
        user_id: session.user.id,
        scheduled_date: today,
        status: {
          [Op.notIn]: ['completed', 'cancelled'],
        },
      },
      include: [
        {
          model: Goal,
          as: 'goal',
          attributes: ['id', 'title'],
        },
      ],
      order: [
        ['is_frog', 'DESC'],
        ['priority', 'DESC'],
        ['sort_order', 'ASC'],
      ],
    });

    return NextResponse.json({ tasks, date: today });
  } catch (error) {
    console.error('Error fetching today tasks:', error);
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
  }
}
