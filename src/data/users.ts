import { env } from '../config/env';

const usernames: Record<string, string> = {
  standard: env.standardUser,
  'locked out': env.lockedOutUser,
};

export function getUsername(role: string): string {
  const username = usernames[role];
  if (!username) {
    throw new Error(`Unknown user role "${role}". Known roles: ${Object.keys(usernames).join(', ')}`);
  }
  return username;
}
