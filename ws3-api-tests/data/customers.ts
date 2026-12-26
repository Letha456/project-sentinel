import { randomUUID } from 'node:crypto';

export type Credentials = { email: string; password: string };

// A new customer every time, so tests never share an account.
export function newCustomer(): Credentials {
  const id = randomUUID();
  return { email: `testUser-${id}@example.com`, password: `Pw!${id.slice(0, 12)}` };
}

export const address = {
  fullName: 'Sipho Sehlapelo',
  mobileNum: 821234567,
  zipCode: '2000',
  streetAddress: '1 Test Street',
  city: 'Johannesburg',
  state: 'Gauteng',
  country: 'South Africa',
};

// 4111... is a well-known test card number, not a real card.
export const card = { fullName: 'Sipho Sehlapelo', cardNum: 4111111111111111, expMonth: 12, expYear: 2090 };
