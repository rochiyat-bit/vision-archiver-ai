import { z } from 'zod';

/**
 * Create milestone schema
 */
export const createMilestoneSchema = z.object({
  goal_id: z.string().uuid('Invalid goal ID'),
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  description: z.string().max(5000, 'Description must be less than 5000 characters').optional(),
  target_date: z.string().date('Invalid date format').optional(),
  status: z.enum(['not_started', 'in_progress', 'completed']).optional().default('not_started'),
});

/**
 * Update milestone schema
 */
export const updateMilestoneSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters').optional(),
  description: z.string().max(5000, 'Description must be less than 5000 characters').optional(),
  target_date: z.string().date('Invalid date format').optional().nullable(),
  status: z.enum(['not_started', 'in_progress', 'completed']).optional(),
  completion_date: z.string().datetime('Invalid datetime format').optional().nullable(),
  sort_order: z.number().int().min(0).optional(),
});

export type CreateMilestoneInput = z.infer<typeof createMilestoneSchema>;
export type UpdateMilestoneInput = z.infer<typeof updateMilestoneSchema>;
