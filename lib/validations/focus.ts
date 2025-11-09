import { z } from 'zod';

/**
 * Start focus session schema
 */
export const startFocusSessionSchema = z.object({
  task_id: z.string().uuid('Invalid task ID'),
  duration_minutes: z.number().int().min(1).max(120).optional().default(25),
});

/**
 * Update focus session schema
 */
export const updateFocusSessionSchema = z.object({
  completed_minutes: z.number().int().min(0).optional(),
  status: z.enum(['active', 'paused', 'completed', 'abandoned']).optional(),
  notes: z.string().max(1000, 'Notes must be less than 1000 characters').optional(),
});

/**
 * Complete focus session schema
 */
export const completeFocusSessionSchema = z.object({
  notes: z.string().max(1000, 'Notes must be less than 1000 characters').optional(),
});

export type StartFocusSessionInput = z.infer<typeof startFocusSessionSchema>;
export type UpdateFocusSessionInput = z.infer<typeof updateFocusSessionSchema>;
export type CompleteFocusSessionInput = z.infer<typeof completeFocusSessionSchema>;
