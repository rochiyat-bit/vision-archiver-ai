/**
 * Subscription tier limits
 */
export const TIER_LIMITS = {
  free: {
    maxGoals: 3,
    maxAIImages: 1,
    maxVoiceRequests: 0,
    maxFocusSessions: 10,
    canExportData: false,
  },
  starter: {
    maxGoals: 10,
    maxAIImages: 10,
    maxVoiceRequests: 50,
    maxFocusSessions: 100,
    canExportData: true,
  },
  achiever: {
    maxGoals: 50,
    maxAIImages: 50,
    maxVoiceRequests: 200,
    maxFocusSessions: -1, // unlimited
    canExportData: true,
  },
  visionary: {
    maxGoals: -1, // unlimited
    maxAIImages: -1,
    maxVoiceRequests: -1,
    maxFocusSessions: -1,
    canExportData: true,
  },
} as const;

export type SubscriptionTier = keyof typeof TIER_LIMITS;

/**
 * Check if user has reached limit for a specific feature
 * @param tier - Subscription tier
 * @param feature - Feature to check
 * @param currentUsage - Current usage count
 * @returns True if limit reached
 */
export function hasReachedLimit(
  tier: SubscriptionTier,
  feature: keyof typeof TIER_LIMITS[SubscriptionTier],
  currentUsage: number
): boolean {
  const limit = TIER_LIMITS[tier][feature];

  // -1 means unlimited
  if (limit === -1) return false;

  // Boolean features
  if (typeof limit === 'boolean') return !limit;

  // Numeric limits
  return currentUsage >= limit;
}

/**
 * Get remaining usage for a feature
 * @param tier - Subscription tier
 * @param feature - Feature to check
 * @param currentUsage - Current usage count
 * @returns Remaining usage count (-1 for unlimited)
 */
export function getRemainingUsage(
  tier: SubscriptionTier,
  feature: keyof typeof TIER_LIMITS[SubscriptionTier],
  currentUsage: number
): number {
  const limit = TIER_LIMITS[tier][feature];

  // -1 means unlimited
  if (limit === -1) return -1;

  // Boolean features
  if (typeof limit === 'boolean') return limit ? 1 : 0;

  // Numeric limits
  return Math.max(0, limit - currentUsage);
}

/**
 * Check if user can access a feature
 * @param tier - Subscription tier
 * @param feature - Feature to check
 * @returns True if user can access feature
 */
export function canAccessFeature(
  tier: SubscriptionTier,
  feature: keyof typeof TIER_LIMITS[SubscriptionTier]
): boolean {
  const limit = TIER_LIMITS[tier][feature];

  if (typeof limit === 'boolean') return limit;

  return true;
}
