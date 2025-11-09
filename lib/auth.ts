import bcrypt from 'bcryptjs';
import { User } from '@/models';

/**
 * Hash a password using bcrypt
 * @param password - Plain text password
 * @returns Hashed password
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Compare a password with a hash
 * @param password - Plain text password
 * @param hash - Hashed password
 * @returns True if password matches hash
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Get user by email
 * @param email - User email
 * @returns User or null
 */
export async function getUserByEmail(email: string) {
  return User.findOne({
    where: { email: email.toLowerCase() },
  });
}

/**
 * Get user by ID
 * @param id - User ID
 * @returns User or null
 */
export async function getUserById(id: string) {
  return User.findByPk(id);
}

/**
 * Create a new user
 * @param email - User email
 * @param password - User password
 * @param full_name - User full name (optional)
 * @returns Created user
 */
export async function createUser(email: string, password: string, full_name?: string) {
  const password_hash = await hashPassword(password);

  return User.create({
    email: email.toLowerCase(),
    password_hash,
    full_name,
    subscription_tier: 'free',
    subscription_status: 'active',
    email_verified: false,
    onboarding_completed: false,
  });
}
