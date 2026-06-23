# DriveFleet — Smart Car Rental Platform

**Live Site:** [https://drivefleet-client.vercel.app](https://drivefleet-client.vercel.app)

DriveFleet is a full-stack car rental platform where users can explore premium vehicles, view detailed car specs, make bookings, and manage their listings — all with a secure and modern experience.

## Features

- **Secure JWT Authentication** — HTTPOnly cookie-based tokens keep sessions safe across all private routes; Google OAuth sign-in supported alongside email/password.
- **Full Car CRUD** — Authenticated users can add cars with images, price, type, seat capacity and location; owners can update or delete their own listings with confirmation modals.
- **Booking System with Driver Option** — Book any available car for a custom number of days, request a driver, add special notes, and track all bookings (Confirmed / Completed / Cancelled) from a personal dashboard.
- **Live Search & Filter** — Explore Cars page uses MongoDB `$regex` for real-time name search and `$in` for car-type filtering; debounced input prevents excessive API calls.
- **Responsive Modern UI** — Built with plain Tailwind CSS on a dark navy/blue theme; fully responsive across mobile, tablet and desktop with smooth animations and a consistent design system.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), Tailwind CSS, React Hot Toast |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT (HTTPOnly cookies), Google OAuth 2.0 |
| Deployment | Vercel (frontend), Render (backend) |

## Project Structure

```
drivefleet-client/          # Next.js frontend
├── app/                    # App Router pages
│   ├── page.js             # Home
│   ├── explore-cars/       # All cars with search/filter
│   ├── car/[id]/           # Car details + booking modal
│   ├── add-car/            # Add listing (private)
│   ├── my-bookings/        # User bookings (private)
│   ├── my-added-cars/      # User listings with CRUD (private)
│   ├── login/              # Login page
│   └── register/           # Register page
├── components/             # Reusable UI components
├── contexts/               # AuthContext (JWT state)
└── lib/                    # Axios API instance

drivefleet-server/          # Express.js backend
├── routes/                 # auth, cars, bookings
├── models/                 # User, Car, Booking schemas
└── middleware/             # JWT auth middleware
```

## Getting Started

### Backend

```bash
cd drivefleet-server
npm install
cp .env.example .env
# Fill in MONGODB_URI, JWT_SECRET, GOOGLE_CLIENT_ID, CLIENT_URL
npm run dev
```

### Frontend

```bash
cd drivefleet-client
npm install
cp .env.local.example .env.local
# Fill in NEXT_PUBLIC_API_URL, NEXT_PUBLIC_GOOGLE_CLIENT_ID
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Environment Variables

**Backend (`drivefleet-server/.env`)**
```
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your_google_client_id
```

**Frontend (`drivefleet-client/.env.local`)**
```
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_client_id
```
