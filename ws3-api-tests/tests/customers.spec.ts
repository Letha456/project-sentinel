import { test, expect, expectResponse, knownDefect } from '../testSetUps/apiSetUp';
import { newCustomer } from '../data/customers';
import { customerSchema, loginSchema, textContaining, validationErrorSchema } from '../schemas/schemas';

const register = (email: string, password: string) => ({ data: { email, password, passwordRepeat: password } });

test.describe('Customers', () => {
  test.describe('Positive', () => {
    test('New customer can register', async ({ request }) => {
      const { email, password } = newCustomer();
      const response = await request.post('/api/Users/', register(email, password));

      const body = await expectResponse(response, 201, customerSchema);
      expect(body.data.email).toBe(email);
    });

    test('Registered customer can log in', async ({ request, customerA }) => {
      const response = await request.post('/rest/user/login', { data: { email: customerA.email, password: customerA.password } });

      const body = await expectResponse(response, 200, loginSchema);
      expect(body.authentication.umail).toBe(customerA.email);
    });
  });

  test.describe('Negative', () => {
    test('Wrong password is refused', async ({ request, customerA }) => {
      const response = await request.post('/rest/user/login', { data: { email: customerA.email, password: newCustomer().password } });

      await expectResponse(response, 401, textContaining('Invalid email or password'));
    });

    test('Email that is already registered is refused', async ({ request, customerA }) => {
      const response = await request.post('/api/Users/', register(customerA.email, customerA.password));

      await expectResponse(response, 400, validationErrorSchema);
    });

    test('Invalid email is refused', knownDefect('Registration API accepts an invalid email address'), async ({ request }) => {
      const { email, password } = newCustomer();
      const response = await request.post('/api/Users/', register(email.replace('@example.com', ''), password));

      await expectResponse(response, 400, validationErrorSchema);
    });
  });

  // The register form asks for 5-40 characters, so the server should enforce it too.
  test.describe('Boundary', () => {
    for (const length of [5, 40]) {
      test(`Password of ${length} characters is accepted`, async ({ request }) => {
        const response = await request.post('/api/Users/', register(newCustomer().email, 'a'.repeat(length)));

        await expectResponse(response, 201, customerSchema);
      });
    }

    for (const length of [4, 41]) {
      test(`Password of ${length} characters is refused`, knownDefect('Registration API does not enforce the password length'), async ({ request }) => {
        const response = await request.post('/api/Users/', register(newCustomer().email, 'a'.repeat(length)));

        await expectResponse(response, 400, validationErrorSchema);
      });
    }
  });
});
