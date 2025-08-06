import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { prisma } from './db';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';

const JWT_SECRET = process.env.JWT_SECRET;

// Traditional JWT Functions
export function createToken(userId) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '1h' });
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

// Unified User Fetching
export async function getCurrentUser() {
  // First try Supabase auth
  const supabase = createClientComponentClient();
  const { data: { user: supabaseUser } } = await supabase.auth.getUser();

  if (supabaseUser) {
    // Sync with Prisma if needed
    const user = await prisma.user.findUnique({
      where: { email: supabaseUser.email },
      select: { id: true, email: true, name: true }
    });
    
    if (!user) {
      // Create new user in Prisma if they don't exist
      const newUser = await prisma.user.create({
        data: {
          email: supabaseUser.email,
          name: supabaseUser.user_metadata?.full_name || supabaseUser.email.split('@')[0],
          authProvider: 'google'
        },
        select: { id: true, email: true, name: true }
      });
      return newUser;
    }
    return user;
  }

  // Fall back to JWT auth if no Supabase user
  const token = cookies().get('token')?.value;
  if (!token) return null;

  try {
    const { userId } = verifyToken(token);
    return await prisma.user.findUnique({ 
      where: { id: userId },
      select: { id: true, email: true, name: true }
    });
  } catch (error) {
    return null;
  }
}

// Hybrid Auth Handler
export async function handleAuth(user) {
  if (user.authProvider === 'google') {
    // For Google auth, we rely on Supabase session
    return { user };
  } else {
    // For email/password auth, create JWT token
    const token = createToken(user.id);
    cookies().set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60,
      path: '/',
    });
    return { user, token };
  }
}

// Google Auth Functions
export async function handleGoogleSignIn() {
  const supabase = createClientComponentClient();
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${location.origin}/api/auth/callback`,
    },
  });
  
  if (error) throw error;
}

export async function handleSignOut() {
  const supabase = createClientComponentClient();
  await supabase.auth.signOut();
  
  // Also clear JWT cookie if exists
  cookies().delete('token');
}