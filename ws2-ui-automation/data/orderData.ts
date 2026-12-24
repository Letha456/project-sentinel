// Made-up details. 4111... is a well-known test card number, not a real card.
export const homeAddress = {
  fullName: 'Sipho Sehlapelo',
  mobileNum: '821234567',
  zipCode: '2000',
  streetAddress: '1 Something Street',
  city: 'Johannesburg',
  state: 'Gauteng',
  country: 'South Africa',
};

export const workAddress = { ...homeAddress, zipCode: '8001', streetAddress: '99 Work Avenue', city: 'Cape Town', state: 'Western Cape' };

export const card = { fullName: 'Test Customer', cardNum: '4111111111111111', expMonth: '12', expYear: '2090' };

export const oneDayDelivery = { name: 'One Day Delivery', price: 0.99 };

export type Address = typeof homeAddress;
export type Card = typeof card;

// The shop shows prices like 3.98¤
export const asPrice = (amount: number) => `${amount.toFixed(2)}¤`;
