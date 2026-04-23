# API sketch

Rough shape for when the backend exists (replaces the static product data in the app).

## Base

- Base path: `/api/v1`
- Response format: JSON
- Auth: Bearer JWT (for customer and admin protected endpoints)

## Auth

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

## Products and Categories

- `GET /products?category=&search=&sort=&page=&pageSize=`
- `GET /products/:id`
- `GET /categories`

## Cart and Wishlist

- `GET /cart`
- `POST /cart/items`
- `PATCH /cart/items/:itemId`
- `DELETE /cart/items/:itemId`
- `GET /wishlist`
- `POST /wishlist/items`
- `DELETE /wishlist/items/:itemId`

## Checkout and Orders

- `POST /checkout/session`
- `POST /orders`
- `GET /orders`
- `GET /orders/:id`

## Subscriptions

- `GET /subscriptions/plans`
- `POST /subscriptions`
- `PATCH /subscriptions/:id`
- `DELETE /subscriptions/:id`

## Admin

- `GET /admin/orders`
- `GET /admin/customers`
- `POST /admin/products`
- `PATCH /admin/products/:id`
- `DELETE /admin/products/:id`

## Common Response Shapes

```json
{
  "success": true,
  "data": {},
  "error": null
}
```

```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Readable error message"
  }
}
```
