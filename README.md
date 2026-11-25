# Hotel Sri Vari

Full-stack South Indian food-ordering app for customers and hotel staff.

## Features

- Browse menus by meal time, search dishes, and filter vegetarian options.
- Add items to a cart, view delivery fees and discounts, and check out with Razorpay or cash on delivery.
- Track order status; staff can manage the kitchen queue.
- Staff sign-in uses the server API—client-side demo authentication is disabled.

## Run locally

Requirements: Node.js and npm.

1. Install dependencies:

   ```sh
   cd server && npm install
   cd ../client && npm install
   ```

2. In `server/`, copy `.env.example` to `.env`. Set `MONGO_URI` and a private `JWT_SECRET`.
3. Start the database and API in separate terminals:

   ```sh
   cd server
   npm run db
   ```

   ```sh
   cd server
   npm start
   ```

4. Start the client in another terminal:

   ```sh
   cd client
   npm run dev
   ```

Open [http://localhost:5173](http://localhost:5173). To load sample dishes and delivery zones, run `npm run seed` from `server/`. Seeding replaces the delivery zones. Local development may use the demo staff account (`staff@hotelsrivar.com` / `staff123`); never use it in production.

## Deploy to Vercel

Configure these environment variables in the Vercel project before deploying:

- `MONGO_URI` — a production MongoDB connection string accessible to Vercel.
- `JWT_SECRET` — a long, unique secret.
- `STAFF_EMAIL` and `STAFF_PASSWORD` — credentials for a separately provisioned production staff account.

Deploy from the connected GitHub repository. Provision the production staff account and confirm menu prices, delivery zones, pickup details, and payment settings before accepting live orders. Never commit secrets or use the local demo credentials in production.

## Before launch

Menu prices are samples and need confirmation. Menu photos are placeholders; homepage photos are illustrative and credited in the site footer. Pickup location and customer support contact details have not been configured.
