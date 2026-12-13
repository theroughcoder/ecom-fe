# ecom-frontend (Bluesdare)

Storefront and admin UI for the ecom platform. Customers browse and search products, manage a cart,
check out and pay, and follow their orders. Admins get a dashboard plus product, order and user
management.

- React 18 (Create React App), React Router 6, React Bootstrap, axios
- Responsive: 2 products per row on phones up to 5 on wide screens, a slide-over category drawer, and
  filters you swipe sideways on phones

## Getting started

```bash
npm install
npm start        # http://localhost:3000, reloads on save
npm run build    # production build in build/
```

The backend services must be running. The easiest way is the local Docker stack.

## Configuration

The API base URLs come from `.env` (development) and `.env.production` (build):

| Variable | Service | Local default |
|---|---|---|
| `REACT_APP_PRODUCT_URL` | ecom-product-be | `http://localhost:8080` |
| `REACT_APP_USER_URL` | ecom-user-be | `http://localhost:8081` |
| `REACT_APP_ORDER_URL` | ecom-order-be | `http://localhost:8082` |
| `REACT_APP_PAYMENT_URL` | ecom-payment-be | `http://localhost:8083` |
| `REACT_APP_NOTIFICATION_URL` | ecom-notification-be | `http://localhost:8084` |

`REACT_APP_*` values are built into the JavaScript that ships to the browser, so anyone can read them.
Only ever put public URLs in them, never keys or secrets.

When the app runs through the stack's gateway (http://localhost:8000), the build leaves these empty
and every call uses a relative `/api/...` path.

## Screens

| Area | Routes |
|---|---|
| Shop | `/` (home, categories, featured products), `/search`, `/product/:id`, `/cart` |
| Checkout | `/signin`, `/signup`, `/shipping`, `/payment`, `/placeorder`, `/order/:id` |
| Account | `/profile`, `/orderhistory` |
| Admin | `/admin/dashboard`, `/admin/products`, `/admin/orders`, `/admin/users`, `/admin/user/:id` |

The login token is kept in the app's state (`userInfo.token`) and sent as `Authorization: Bearer <token>`.
Payment happens inside an iframe served by ecom-payment-be, so this app never handles card details.

## Styling

Theme values (colours, radii, shadows) are CSS variables at the top of `src/App.css`. Breakpoints:
992px (tablet) and 768px (phone), plus a small-phone tweak at 380px. Animations turn off when the
user's system asks for reduced motion.

## Admin access and page titles

- **Admin menu.** The user service's sign-in response sends `role` (`USER` / `ADMIN`). `src/Store.js`
  turns it into `userInfo.isAdmin` on sign-in, sign-up, profile update and page reload, and the navbar and
  `AdminRoute` check that flag. New accounts are always `USER`, so the first admin has to be promoted in
  the database. The flag only controls what the UI shows: the backend doesn't enforce roles yet (see the
  ecom-user-be README).
- **Tab titles.** Each page sets its own title with `react-helmet-async`. `App.js` sets a default of
  "Bluesdare", which is used on pages that don't set one, so the tab never keeps a stale title from the
  previous page.
