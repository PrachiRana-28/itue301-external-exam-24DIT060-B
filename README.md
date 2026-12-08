# SwiftParcel – Courier Booking & Tracking System

## Project Overview
SwiftParcel is a courier booking and tracking web application. Customers can register, log in, book parcels, view their bookings, and cancel parcels that have not yet been processed. Agents can manage hub operations and update parcel statuses.

## Technology Stack
- Frontend: React, Vite, React Router
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JWT and bcrypt
- Caching: node-cache
- Notifications: Node.js EventEmitter

## Project Structure
```text
SwiftParcel/
├── frontend/
├── backend/
├── screenshots/
├── README.md
└── .env.example
```

## Main Features
- Customer registration and login
- JWT-based authentication and role-based authorization
- Parcel booking with server-side charge calculation
- View and filter customer parcels
- Cancel parcels in booked status
- Agent hub management and parcel status updates
- Hub caching with a 60-second TTL
- Asynchronous booking notification using EventEmitter
- Lazy loading of the Agent Panel

## Parcel Charge Calculation
Base charge = ₹50 + (₹20 × weight in kg)

For express delivery, the calculated amount is multiplied by 1.5.

The backend calculates the charge to prevent users from manipulating the price from the frontend.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/auth/register` | Register customer |
| POST | `/api/v1/auth/login` | Customer login |
| GET | `/api/v1/hubs` | Get hubs |
| PATCH | `/api/v1/hubs/:id` | Update hub (agent) |
| POST | `/api/v1/parcels` | Book parcel |
| GET | `/api/v1/parcels/my` | Get customer parcels |
| PATCH | `/api/v1/parcels/:id/cancel` | Cancel parcel |
| PATCH | `/api/v1/parcels/:id/status` | Update parcel status (agent) |

Protected endpoints require a JWT Bearer token.

## Caching
The hub list is cached using node-cache with a 60-second TTL. The API returns `X-Cache: MISS` when data is fetched from MongoDB and `X-Cache: HIT` when cached data is served. Updating a hub invalidates the cache.

## Event-Driven Notification
When a parcel is booked, the backend emits a `parcel-booked` event. A listener simulates an SMS notification asynchronously. The booking response does not wait for the notification process to finish.

## Frontend Performance
The Agent Panel is loaded using React lazy loading and Suspense. The production build generates a separate JavaScript chunk for the Agent Panel.

Latest production build:
- Main JavaScript: 172.46 kB
- Agent Panel chunk: 0.87 kB
- CSS: 2.06 kB

## REST Maturity
The API follows Richardson Maturity Model Level 2 by using resource-based URLs, HTTP methods, and HTTP status codes. Hypermedia controls are not implemented.

## Setup Instructions

### Backend
```bash
cd backend
npm install
npm run dev
```

Configure the backend `.env` file using the values in `.env.example`.

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Database
MongoDB database: `swiftparcel`

Seed the courier hubs:
```bash
cd backend
node seed.js
```

## Security
- Passwords are hashed using bcrypt.
- JWT is used for authentication.
- Role-based middleware protects agent endpoints.
- Environment variables are stored in `.env`, which must not be committed to GitHub.
