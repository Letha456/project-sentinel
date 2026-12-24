import { randomUUID } from 'node:crypto';

export type User = { email: string; password: string };

// A new, unique user every time. Nothing is hard-coded or reused.
export function newUser(): User {
  const id = randomUUID();
  return { email: `user-${id}@example.com`, password: `Pw!${id.slice(0, 12)}` };
}
