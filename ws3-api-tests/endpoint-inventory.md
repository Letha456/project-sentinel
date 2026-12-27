# API endpoint inventory (D5.1)
- **Author:** Sipho Sehlapelo
- **System:** URG Web Store (OWASP Juice Shop 20.5.0), run locally at `http://localhost:3000`
- **How it was found:** I used browser DevTools (Network tab) and a HAR capture while I was exploring the application and also during my exploratory test sessions.
- **Login needed:** "Yes" means the request was refused with 401 when sent without a bearer token, unless noted
- Long responses are shortened with `...`. IDs such as basket `6` are different for every user.

## Summary

| # | Method | Path | What it does | Login needed | Success code |
|---|---|---|---|---|---|
| 1 | POST | `/api/Users/` | Register a customer | No | 201 |
| 2 | POST | `/rest/user/login` | Log in and get a token | No | 200 |
| 3 | GET | `/rest/user/whoami` | Show who is logged in | No (reads the `token` cookie) | 200 |
| 4 | GET | `/rest/products/search?q=` | List or search products | No | 200 |
| 5 | GET | `/rest/products/{id}/reviews` | Show a product's reviews | No | 200 |
| 6 | POST | `/api/BasketItems/` | Add a product to a basket | Yes | 200 |
| 7 | PUT | `/api/BasketItems/{id}` | Change the quantity of a basket item | Yes | 200 |
| 8 | DELETE | `/api/BasketItems/{id}` | Remove a product from a basket | Yes | 200 |
| 9 | GET | `/rest/basket/{id}` | Show a basket and its products | Yes | 200 |
| 10 | POST | `/api/Addresss/` | Save a delivery address | Yes | 201 |
| 11 | GET | `/api/Addresss` | List saved addresses | Yes | 200 |
| 12 | GET | `/api/Addresss/{id}` | Show one saved address | Yes | 200 |
| 13 | GET | `/api/Deliverys` | List delivery options | No | 200 |
| 14 | POST | `/api/Cards/` | Save a payment card | Yes | 201 |
| 15 | GET | `/api/Cards` | List saved cards | Yes | 200 |
| 16 | GET | `/rest/wallet/balance` | Show the wallet balance | Yes | 200 |
| 17 | POST | `/rest/basket/{id}/checkout` | **Place the order** ("Place your order and pay") | Yes | 200 |
| 18 | GET | `/rest/order-history` | List the customer's orders (Account > Orders & Payment > Order History) | Yes, but returned 500 without a token | 200 |
| 19 | GET | `/rest/track-order/{orderId}` | Show one order (confirmation and tracking pages) | No (answered without a token) | 200 |
| 20 | GET | `/api/SecurityQuestions/` | List security questions (opening the register page) | No | 200 |
| 21 | POST | `/api/SecurityAnswers/` | Save the security answer (submitting the register form) | No | 201 |
| 22 | GET | `/rest/saveLoginIp` | Save the customer's last login IP (logging out) | Yes | 200 |
| 23 | GET | `/rest/admin/application-configuration` | Load the shop's settings (most pages) | No | 200 |

For endpoints that need a login, send this header: `Authorization: Bearer <token>`

## Examples

### 1. POST `/api/Users/`
Request:
```json
{ "email": "test@example.com", "password": "test@1234", "passwordRepeat": "test@1234" }
```
Response `201`:
```json
{ "status": "success", "data": { "id": 26, "email": "test@example.com", "role": "customer", "isActive": true, "...": "..." } }
```

### 2. POST `/rest/user/login`
Request:
```json
{ "email": "test@example.com", "password": "test@1234" }
```
Response `200`:
```json
{ "authentication": { "token": "<token>", "bid": 6, "umail": "test@example.com" } }
```
Wrong details, response `401` (plain text, not JSON): `Invalid email or password.`

### 3. GET `/rest/user/whoami`
Response `200` without the login cookie:
```json
{ "user": {} }
```

### 4. GET `/rest/products/search?q=`
Response `200`:
```json
{ "status": "success", "data": [ { "id": 1, "name": "Apple Juice (1000ml)", "description": "The all-time classic.", "price": 1.99, "deluxePrice": 0.99, "...": "..." } ] }
```

### 5. GET `/rest/products/1/reviews`
Response `200`:
```json
{ "status": "success", "data": [ { "_id": "uPmT7GaQNPZ9AyrrP", "product": 1, "author": "admin@juice-sh.op", "message": "One of my favorites!", "likesCount": 0, "likedBy": [] } ] }
```

### 6. POST `/api/BasketItems/`
Request:
```json
{ "ProductId": 1, "BasketId": "6", "quantity": 1 }
```
Response `200`:
```json
{ "status": "success", "data": { "id": 9, "ProductId": 1, "BasketId": "6", "quantity": 1, "...": "..." } }
```

### 7. PUT `/api/BasketItems/9`
Request:
```json
{ "quantity": 2 }
```
Response `200`:
```json
{ "status": "success", "data": { "id": 9, "ProductId": 1, "BasketId": 6, "quantity": 2, "...": "..." } }
```

### 8. DELETE `/api/BasketItems/9`
Response `200`:
```json
{ "status": "success", "data": {} }
```

### 9. GET `/rest/basket/6`
Response `200`:
```json
{ "status": "success", "data": { "id": 6, "coupon": null, "UserId": 26, "Products": [ { "id": 1, "name": "Apple Juice (1000ml)", "price": 1.99, "...": "..." } ] } }
```

### 10. POST `/api/Addresss/`
The shop spells it with three s's.

Request:
```json
{ "fullName": "Test Customer", "mobileNum": 821234567, "zipCode": "2000", "streetAddress": "1 Test Street", "city": "Johannesburg", "state": "Gauteng", "country": "South Africa" }
```
Response `201`:
```json
{ "status": "success", "data": { "id": 7, "UserId": 26, "fullName": "Test Customer", "...": "..." } }
```

### 11. GET `/api/Addresss`
Response `200`:
```json
{ "status": "success", "data": [ { "id": 7, "UserId": 26, "streetAddress": "1 Test Street", "city": "Johannesburg", "...": "..." } ] }
```

### 12. GET `/api/Addresss/7`
Response `200`:
```json
{ "status": "success", "data": { "id": 7, "UserId": 26, "streetAddress": "1 Test Street", "city": "Johannesburg", "...": "..." } }
```

### 13. GET `/api/Deliverys`
Response `200`:
```json
{ "status": "success", "data": [ { "id": 1, "name": "One Day Delivery", "price": 0.99, "eta": 1, "icon": "fas fa-rocket" } ] }
```

### 14. POST `/api/Cards/`
Request (a well-known test card number, not a real card):
```json
{ "fullName": "Sipho Sehlapelo", "cardNum": 4111111111111111, "expMonth": 12, "expYear": 2090 }
```
Response `201`:
```json
{ "status": "success", "data": { "id": 7, "UserId": 26, "fullName": "Sipho Sehlapelo", "cardNum": 4111111111111111, "expMonth": 12, "expYear": 2090 } }
```

### 15. GET `/api/Cards`
Response `200`:
```json
{ "status": "success", "data": [ { "id": 7, "UserId": 26, "fullName": "Sipho Sehlapelo", "cardNum": "************1111", "expMonth": 12, "expYear": 2090 } ] }
```

### 16. GET `/rest/wallet/balance`
Response `200`:
```json
{ "status": "success", "data": 0 }
```

### 17. POST `/rest/basket/6/checkout`
Sent when the customer clicks **Place your order and pay**. The website then calls `/rest/track-order/{orderId}`, `/rest/basket/{id}` and `/api/Addresss/{id}` to build the confirmation page.

Request:
```json
{ "couponData": "bnVsbA==", "orderDetails": { "paymentId": "7", "addressId": "7", "deliveryMethodId": "1" } }
```
Response `200`:
```json
{ "orderConfirmation": "5981-f530bbf75166b740" }
```

### 18. GET `/rest/order-history`
Response `200`:
```json
{ "status": "success", "data": [ { "orderId": "5981-f530bbf75166b740", "totalPrice": 4.97, "delivered": false, "products": [ { "id": 1, "name": "Apple Juice (1000ml)", "quantity": 2, "price": 1.99, "total": 3.98 } ], "...": "..." } ] }
```

### 19. GET `/rest/track-order/5981-f530bbf75166b740`
Response `200`:
```json
{ "status": "success", "data": [ { "orderId": "5981-f530bbf75166b740", "email": "t*s*@*x*mpl*.c*m", "totalPrice": 4.97, "deliveryPrice": 0.99, "delivered": false, "eta": "1", "products": [ { "id": 1, "name": "Apple Juice (1000ml)", "quantity": 2, "price": 1.99, "total": 3.98 } ], "...": "..." } ] }
```

### 20. GET `/api/SecurityQuestions/`
Response `200`:
```json
{ "status": "success", "data": [ { "id": 1, "question": "Your eldest siblings middle name?", "createdAt": "...", "updatedAt": "..." } ] }
```

### 21. POST `/api/SecurityAnswers/`
Request:
```json
{ "UserId": 26, "answer": "Mpho", "SecurityQuestionId": 1 }
```
Response `201`:
```json
{ "status": "success", "data": { "id": 23, "UserId": 26, "SecurityQuestionId": 1, "answer": "<hashed answer>", "...": "..." } }
```

### 22. GET `/rest/saveLoginIp`
Response `200` (shortened, so look at the full response in the Network tab):
```json
{ "id": 26, "email": "test@example.com", "role": "customer", "lastLoginIp": "127.0.0.1", "...": "..." }
```

### 23. GET `/rest/admin/application-configuration`
Response `200`:
```json
{ "config": { "server": { "port": 3000, "baseUrl": "http://localhost:3000" }, "application": { "name": "OWASP Juice Shop", "...": "..." }, "...": "..." } }
```

## AI use
I used Claude to organise this file in a better format and structure it properly for me .