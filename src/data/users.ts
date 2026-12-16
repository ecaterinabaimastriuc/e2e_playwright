import { env } from '../config/env';

const usernames: Record<string, string> = {
  standard: env.standardUser,
  'locked out': env.lockedOutUser,
};

// Accepts a role as written in scenarios, e.g. "standard user".
export function getUsername(role: string): string {
  const username = usernames[role.replace(/ user$/, '')];
  if (!username) {
    const known = Object.keys(usernames).map((name) => `${name} user`).join(', ');
    throw new Error(`Unknown user "${role}". Known users: ${known}`);
  }
  return username;
}
