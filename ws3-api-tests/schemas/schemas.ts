// JSON Schemas: what each response must contain, and the type of each field.
const integer = { type: 'integer' };
const number = { type: 'number' };
const text = { type: 'string', minLength: 1 };

const object = (properties: Record<string, object>) => ({
  type: 'object',
  required: Object.keys(properties),
  properties,
});

// Most successful responses look like { "status": "success", "data": ... }
const success = (data: object) => object({ status: { const: 'success' }, data });
const list = (items: object) => ({ type: 'array', items });

// ---------- Successful responses ----------
export const customerSchema = success(object({ id: integer, email: text, role: { const: 'customer' }, isActive: { type: 'boolean' } }));

export const loginSchema = object({ authentication: object({ token: text, bid: integer, umail: text }) });

export const productListSchema = success(list(object({ id: integer, name: text, description: { type: 'string' }, price: number })));

export const basketItemSchema = success(object({ id: integer, ProductId: integer, quantity: integer }));

export const basketSchema = success(object({
  id: integer,
  UserId: integer,
  Products: list(object({ id: integer, name: text, price: number, BasketItem: object({ quantity: integer }) })),
}));

export const addressSchema = success(object({ id: integer, UserId: integer, fullName: text, streetAddress: text, city: text, country: text }));

export const orderPlacedSchema = object({ orderConfirmation: text });

export const orderListSchema = success(list(object({
  orderId: text,
  totalPrice: number,
  deliveryPrice: number,
  products: list(object({ id: integer, name: text, price: number, quantity: integer, total: number })),
})));

export const lastLoginSchema = object({ id: integer, email: text, lastLoginIp: { type: 'string' } });

// ---------- Refused requests ----------
export const errorMessageSchema = object({ error: text });

export const unauthorizedSchema = object({ status: { const: 'error' }, message: text });

export const validationErrorSchema = object({ message: text, errors: list(object({ field: text, message: text })) });

export const statusErrorSchema = object({ status: { const: 'error' }, data: text });

// Some refusals are plain text or a web page instead of JSON. The text must still say why.
export const textContaining = (words: string) => ({ type: 'string', pattern: words });
