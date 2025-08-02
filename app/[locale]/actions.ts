'use server';
import { cookies } from 'next/headers';

export async function testAction() {
  const cookieStore = await cookies();
  cookieStore.set({
    name: 'theme',
    value: 'dark',
    httpOnly: true,
    secure: true,
    path: '/',
    sameSite: 'lax',
    priority: 'high',
    maxAge: 1,
  });
  return 1;
}
