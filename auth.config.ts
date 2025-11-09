import type { NextAuthConfig } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { getUserByEmail, comparePassword } from '@/lib/auth';
import { loginSchema } from '@/lib/validations/auth';

/**
 * NextAuth.js v5 configuration
 */
export default {
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        try {
          // Validate credentials
          const { email, password } = loginSchema.parse(credentials);

          // Get user from database
          const user = await getUserByEmail(email);

          if (!user) {
            return null;
          }

          // Compare password
          const isValid = await comparePassword(password, user.password_hash);

          if (!isValid) {
            return null;
          }

          // Return user object (without password_hash)
          return {
            id: user.id,
            email: user.email,
            name: user.full_name || user.email,
            image: user.avatar_url,
            subscriptionTier: user.subscription_tier,
            subscriptionStatus: user.subscription_status,
          };
        } catch (error) {
          console.error('Auth error:', error);
          return null;
        }
      },
    }),
  ],
  pages: {
    signIn: '/login',
    error: '/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.subscriptionTier = user.subscriptionTier;
        token.subscriptionStatus = user.subscriptionStatus;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.subscriptionTier = token.subscriptionTier as string;
        session.user.subscriptionStatus = token.subscriptionStatus as string;
      }
      return session;
    },
  },
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
} satisfies NextAuthConfig;
