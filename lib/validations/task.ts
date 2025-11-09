import { z } from 'zod';

/**
 * Create task schema
 */
export const createTaskSchema = z.object({
  goal_id: z.string().uuid('Invalid goal ID').optional(),
  milestone_id: z.string().uuid('Invalid milestone ID').optional(),
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  description: z.string().max(5000, 'Description must be less than 5000 characters').optional(),
  due_date: z.string().date('Invalid date format').optional(),
  due_time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)').optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional().default('medium'),
  status: z.enum(['backlog', 'todo', 'in_progress', 'completed', 'cancelled']).optional().default('backlog'),
  is_frog: z.boolean().optional().default(false),
  is_recurring: z.boolean().optional().default(false),
  recurrence_rule: z.any().optional(),
  estimated_duration: z.number().int().min(1).max(480).optional(),
  scheduled_date: z.string().date('Invalid date format').optional(),
});

/**
 * Update task schema
 */
export const updateTaskSchema = z.object({
  goal_id: z.string().uuid('Invalid goal ID').optional().nullable(),
  milestone_id: z.string().uuid('Invalid milestone ID').optional().nullable(),
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters').optional(),
  description: z.string().max(5000, 'Description must be less than 5000 characters').optional(),
  due_date: z.string().date('Invalid date format').optional().nullable(),
  due_time: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM)').optional().nullable(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']).optional(),
  status: z.enum(['backlog', 'todo', 'in_progress', 'completed', 'cancelled']).optional(),
  is_frog: z.boolean().optional(),
  is_recurring: z.boolean().optional(),
  recurrence_rule: z.any().optional(),
  estimated_duration: z.number().int().min(1).max(480).optional().nullable(),
  actual_duration: z.number().int().min(1).optional().nullable(),
  completed_at: z.string().datetime('Invalid datetime format').optional().nullable(),
  scheduled_date: z.string().date('Invalid date format').optional().nullable(),
  sort_order: z.number().int().min(0).optional(),
});

/**
 * Schedule task schema
 */
export const scheduleTaskSchema = z.object({
  scheduled_date: z.string().date('Invalid date format'),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
export type ScheduleTaskInput = z.infer<typeof scheduleTaskSchema>;
