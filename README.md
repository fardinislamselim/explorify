# Explorify Backend

A backend service for Explorify built with Node.js, Express, TypeScript, Prisma, and MongoDB—featuring OTP-based authentication, Property/Room Category/Booking/Review management, Billing, and Stripe & SSLCommerz payment integrations.

## Live Deployment

* **Production URL:** `[https://hotel-backend-a545oqu0n-disentra.vercel.app/](https://hotel-backend-a545oqu0n-disentra.vercel.app/)`
* **Health Check:** `[https://hotel-backend-a545oqu0n-disentra.vercel.app/api/v1/health](https://hotel-backend-a545oqu0n-disentra.vercel.app/api/v1/health)`

---

## Tech Stack

* **Runtime & Framework:** Node.js, Express, TypeScript
* **Database & ORM:** MongoDB, Prisma ORM
* **Authentication & Security:** JWT (`HS256`), `bcryptjs`, `cookie-parser`, `helmet`, `cors`, `express-rate-limit`
* **Payments:** Stripe (PaymentIntents + raw webhook verification), SSLCommerz (HTTPS API flow)
* **Media & Mail:** Cloudinary, Nodemailer (SMTP)
* **Logging & Tooling:** Winston (console-only on serverless runtimes, daily rotating files locally), Morgan, ESLint, TypeScript (`tsc`)

---

## Project Structure

```text
backend/
├── api/
│   └── index.ts                      # Vercel serverless entry point
├── src/
│   ├── app.ts                        # Express app, rate limiters, raw webhook, CORS, error handlers
│   ├── server.ts                     # DB connect, conditional DNS fallback, graceful shutdown
│   ├── app/
│   │   ├── config/                   # App & env configuration
│   │   ├── constants/                # Shared messages & constants
│   │   ├── errors/                   # ApiError & error utilities
│   │   ├── lib/                      # Prisma client, logger
│   │   ├── middlewares/              # auth, globalErrorHandler, notFound
│   │   ├── modules/
│   │   │   ├── auth/                 # Auth & OTP flows
│   │   │   ├── billing/              # Invoices & extra charges
│   │   │   ├── bookings/             # Booking CRUD & status updates
│   │   │   ├── dashboard/            # Overview, operations, revenue stats
│   │   │   ├── health/               # Health check service
│   │   │   ├── properties/           # Property controller/service/interface
│   │   │   ├── reviews/              # Reviews, replies, rating aggregates
│   │   │   └── roomCategories/       # Room category controller/service/interface
│   │   ├── routes/                   # Route aggregator (/api/v1)
│   │   └── utils/                    # catchAsync, sendResponse, httpStatus, stripe, sslcommerz
│   └── types/                        # Express request augmentations (e.g., IAuthUser)
├── vercel.json                       # Vercel routing & build configuration
└── .env.example
```

---

## Security & Hardening Highlights

* **Rate Limiting:** General API limiter and a dedicated brute-force/OTP limiter for `/api/v1/auth` (`express-rate-limit`).
* **Webhook Raw Body Ordering:** `express.raw({ type: 'application/json' })` mounted on `/api/v1/payments/webhook` before `express.json()`.
* **Auth & RBAC:** `Bearer` header with `accessToken` cookie fallback, `HS256` algorithm enforcement, DB-backed `isDeleted`/blocked/verification checks, and role normalization (`ROOM-KEEPER` / `ROOM_KEEPER` -> `HOUSEKEEPING`).
* **Payment Hardening:** Explicit `apiVersion` for Stripe, `{ cause: err }` on webhook signature errors, and `https.request` with safe string length checks for SSLCommerz.
* **Proxy & DNS Safety:** `trust proxy` enabled, `x-powered-by` disabled, and conditional DNS override only when `ENABLE_PUBLIC_DNS_OVERRIDE=true`.
* **Serverless-Safe Logging:** Automatically disables file-based log rotation (`winston-daily-rotate-file`) on Vercel/AWS Lambda to prevent read-only filesystem (`EROFS`) crashes.
* **Graceful Shutdown:** Closes the HTTP server and disconnects Prisma cleanly on `SIGTERM`, `SIGINT`, `unhandledRejection`, and `uncaughtException`.

---

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
# Server & Environment
NODE_ENV=development
PORT=5000
ENABLE_PUBLIC_DNS_OVERRIDE=false

# Frontend & CORS
CORS_ORIGIN="http://localhost:3000"
FRONTEND_URL="http://localhost:3000"

# Database (Prisma + MongoDB)
DATABASE_URL="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/hostel_management?retryWrites=true&w=majority"

# Logging
LOG_LEVEL=debug

# JWT & Auth Security
JWT_ACCESS_SECRET="change_me_access_secret"
JWT_ACCESS_EXPIRES_IN="1d"
JWT_REFRESH_SECRET="change_me_refresh_secret"
JWT_REFRESH_EXPIRES_IN="7d"
BCRYPT_SALT_ROUNDS=12

# SMTP / Nodemailer
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your_email@example.com"
SMTP_PASS="your_app_password"
SMTP_FROM="Explorify <noreply@explorify.com>"

# Cloudinary
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"

# Stripe
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
STRIPE_WEBHOOK_SECRET="whsec_your_stripe_webhook_secret"

# SSLCommerz
SSLCOMMERZ_STORE_ID="your_store_id"
SSLCOMMERZ_STORE_PASSWORD="your_store_password"
SSLCOMMERZ_IS_LIVE=false
SSLCOMMERZ_SUCCESS_URL="http://localhost:5000/api/v1/payments/ssl/success"
SSLCOMMERZ_FAIL_URL="http://localhost:5000/api/v1/payments/ssl/fail"
SSLCOMMERZ_CANCEL_URL="http://localhost:5000/api/v1/payments/ssl/cancel"
SSLCOMMERZ_IPN_URL="http://localhost:5000/api/v1/payments/ssl/ipn"
```

---

## Local Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Start development server
npm run dev

# 4. Type-check, lint, and build
npx tsc --noEmit
npm run lint
npm run build
```

---

## API Overview (Base: `/api/v1`)

* `GET /` — Root server/health response
* `GET /api/v1/health` — Health check
* **Auth:** Register, OTP verify/resend, Login + OTP verify, Forgot/Reset password, Refresh token
* **Properties:** `GET /properties`, `POST /properties`, `GET /properties/:id`, `PATCH /properties/:id`, `DELETE /properties/:id`
* **Room Categories:** `GET /room-categories`, `POST /room-categories`, `GET /room-categories/:id`, `PATCH /room-categories/:id`, `DELETE /room-categories/:id`
* **Bookings:** `GET /bookings`, `POST /bookings`, `GET /bookings/:id`, `PATCH /bookings/:id/status`
* **Reviews:** `GET /reviews`, `GET /reviews/room/:roomId`, `POST /reviews`, `PATCH /reviews/:id`, `PATCH /reviews/:id/reply`, `DELETE /reviews/:id`
* **Billing:** Booking invoice fetch and extra charge updates
* **Dashboard:** Overview stats, today's operations, revenue report
* **Payments:** Stripe payment intent + `POST /payments/webhook`; SSLCommerz init + `success`, `fail`, `cancel`, `ipn` callbacks

---

## Deployment (Vercel)

This project is deployed to Vercel as a serverless Express application using `npm` (`prisma generate && tsc`):

```bash
vercel --prod
```

---

# THANK YOU
