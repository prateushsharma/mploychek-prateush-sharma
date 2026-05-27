# MPloyChek User Portal

A full-stack **Angular 17 + Node.js/Express** SPA for digital background verification management.

## Tech Stack

- **Frontend:** Angular 17 (standalone components, signals, lazy-loaded routes)
- **Backend:** Node.js + Express + TypeScript
- **Database:** MongoDB (Mongoose ODM)
- **Auth:** JWT-based authentication with role-based access control

## Features

- **Login** — Authenticate with User ID, Password, and Role selection (General User / Admin)
- **Dashboard** — View user profile, verification records in a table, summary stats, and configurable API delay to demonstrate async processing
- **Admin Panel** — Full CRUD for user management (create, edit, delete users in MongoDB)
- **Role-Based Access** — Route guards + API middleware enforcing General User vs Admin permissions
- **Modular Architecture** — Core services, interceptors, guards, and feature modules following Angular best practices

## Project Structure

```
src/app/
├── core/               # Singleton services, guards, interceptors, models
│   ├── guards/
│   ├── interceptors/
│   ├── models/
│   └── services/
├── features/           # Lazy-loaded feature components
│   ├── auth/           # Login page
│   ├── dashboard/      # User dashboard with records table
│   └── admin/          # Admin user management panel
└── shared/             # Reusable components (StatusBadge, etc.)

server/
├── src/
│   ├── controllers/    # Auth + User route handlers
│   ├── middleware/      # JWT auth + role authorization
│   ├── models/         # Mongoose schemas (User, Record)
│   ├── routes/         # Express route definitions
│   ├── seed/           # Database seeding script
│   └── utils/          # JWT helpers, delay simulation
```

## Setup

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### Backend

```bash
cd server
npm install
cp .env.example .env   # configure MONGO_URI and JWT_SECRET
npm run dev            # starts on http://localhost:3000
```

### Frontend

```bash
npm install
npm start              # starts on http://localhost:4200 (proxies API to :3000)
```

### Seed Credentials

| User ID  | Password   | Role         |
|----------|------------|--------------|
| admin01  | Admin@123  | Admin        |
| user01   | User@123   | General User |
| user02   | User@123   | General User |
| user03   | User@123   | General User |

## API Delay Demo

The dashboard includes a configurable delay parameter (0-5000ms) that gets passed to the backend API. This demonstrates async processing with loading states, skeleton UIs, and Angular signals reactivity.
