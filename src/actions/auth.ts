'use server';

import { users } from '@/lib/data';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(prevState: any, formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const role = formData.get('role') as 'admin' | 'student';

  // Basic validation
  if (!email || !password || !role) {
    return { message: 'Please fill all fields.' };
  }

  const user = users.find((u) => u.email === email && u.role === role);

  // In a real app, you'd check a hashed password.
  // Here we just check if user exists and password is 'password'
  if (!user || password !== 'password') {
    return { message: 'Invalid credentials.' };
  }

  // Set a session cookie
  cookies().set('session', JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // One week
    path: '/',
  });

  if (user.role === 'admin') {
    redirect('/admin/dashboard');
  } else {
    redirect('/student/dashboard');
  }
}

export async function logout() {
  cookies().delete('session');
  redirect('/');
}

export async function getSession() {
  const sessionCookie = cookies().get('session')?.value;
  if (!sessionCookie) {
    return null;
  }
  try {
    return JSON.parse(sessionCookie);
  } catch (error) {
    console.error('Failed to parse session cookie:', error);
    return null;
  }
}
