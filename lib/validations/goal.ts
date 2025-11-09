import { z } from 'zod';

/**
 * Create goal schema
 */
export const createGoalSchema = z.object({
  vision_id: z.string().uuid('Invalid vision ID').optional(),
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  description: z.string().max(5000, 'Description must be less than 5000 characters').optional(),
  emotional_outcome: z.string().max(1000, 'Emotional outcome must be less than 1000 characters').optional(),
  target_date: z.string().date('Invalid date format').optional(),
  status: z.enum(['not_started', 'in_progress', 'completed', 'on_hold', 'abandoned']).optional().default('not_started'),
});

/**
 * Update goal schema
 */
export const updateGoalSchema = z.object({
  vision_id: z.string().uuid('Invalid vision ID').optional().nullable(),
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters').optional(),
  description: z.string().max(5000, 'Description must be less than 5000 characters').optional(),
  emotional_outcome: z.string().max(1000, 'Emotional outcome must be less than 1000 characters').optional(),
  target_date: z.string().date('Invalid date format').optional().nullable(),
  status: z.enum(['not_started', 'in_progress', 'completed', 'on_hold', 'abandoned']).optional(),
  completion_date: z.string().datetime('Invalid datetime format').optional().nullable(),
  is_archived: z.boolean().optional(),
  sort_order: z.number().int().min(0).optional(),
});

export type CreateGoalInput = z.infer<typeof createGoalSchema>;
export type UpdateGoalInput = z.infer<typeof updateGoalSchema>;
