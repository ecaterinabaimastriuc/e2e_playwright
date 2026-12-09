import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env'), quiet: true });

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name} (see .env.example)`);
  }
  return value;
}

export const env = {
  baseUrl: required('BASE_URL'),
  standardUser: required('STANDARD_USER'),
  lockedOutUser: required('LOCKED_OUT_USER'),
  password: required('USER_PASSWORD'),
  checkout: {
    firstName: required('CHECKOUT_FIRST_NAME'),
    lastName: required('CHECKOUT_LAST_NAME'),
    postalCode: required('CHECKOUT_POSTAL_CODE'),
  },
};
