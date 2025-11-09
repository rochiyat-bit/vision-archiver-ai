import { z } from 'zod';

/**
 * Create vision schema
 */
export const createVisionSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters'),
  description: z.string().max(5000, 'Description must be less than 5000 characters').optional(),
  ai_image_url: z.string().url('Invalid image URL').optional(),
  ai_image_prompt: z.string().max(2000, 'Prompt must be less than 2000 characters').optional(),
  image_style: z
    .enum(['photorealistic', 'anime', 'cyberpunk', 'watercolor', 'digital_painting', 'minimalist', 'blueprint'])
    .optional()
    .default('photorealistic'),
});

/**
 * Update vision schema
 */
export const updateVisionSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be less than 200 characters').optional(),
  description: z.string().max(5000, 'Description must be less than 5000 characters').optional(),
  ai_image_url: z.string().url('Invalid image URL').optional(),
  ai_image_prompt: z.string().max(2000, 'Prompt must be less than 2000 characters').optional(),
  image_style: z
    .enum(['photorealistic', 'anime', 'cyberpunk', 'watercolor', 'digital_painting', 'minimalist', 'blueprint'])
    .optional(),
  is_archived: z.boolean().optional(),
  sort_order: z.number().int().min(0).optional(),
});

export type CreateVisionInput = z.infer<typeof createVisionSchema>;
export type UpdateVisionInput = z.infer<typeof updateVisionSchema>;
