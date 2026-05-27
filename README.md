# MPloyChek User Portal

A role-based user management portal built with **Angular 17** and **Node.js/Express** backend. Features JWT authentication, role-based access control (RBAC), and async data processing with configurable API delays.

## Tech Stack

### Frontend
- Angular 17 (Standalone Components, Signals)
- Angular Router with Route Guards
- Reactive Forms with validation
- SCSS with CSS custom properties

### Backend
- Node.js + Express + TypeScript
- JWT-based authentication
- MongoDB (via Mongoose) for persistent storage
- Configurable async processing with artificial delay simulation

## Features

- **Authentication** – Login with role-based access (General User / Admin)
- **User Dashboard** – View profile details and paginated record listings
- **Admin Panel** – Full user management (CRUD) with role assignment
- **Async Processing** – Configurable API delay parameter to demonstrate async handling
- **Lazy Loading** – Feature modules loaded on demand for performance
- **Interceptors** – Centralized auth token injection and error handling

## Project Structure

```
mploychek-user-portal/
├── src/                    # Angular frontend
│   ├── app/
│   │   ├── core/           # Guards, interceptors, services
│   │   ├── features/       # Feature modules (auth, dashboard, admin)
│   │   ├── shared/         # Reusable components, pipes, directives
│   │   └── app.config.ts
│   ├── assets/
│   └── environments/
├── server/                 # Express backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.ts
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas connection string)
- Angular CLI (`npm i -g @angular/cli`)

### Backend Setup
```bash
cd server
npm install
cp .env.example .env    # configure your MongoDB URI and JWT secret
npm run dev
```

### Frontend Setup
```bash
npm install
ng serve
```

Navigate to `http://localhost:4200`. The API proxies to `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | Public | Authenticate user |
| POST | `/api/auth/register` | Admin | Create new user |
| GET | `/api/users/me` | User | Get current user profile |
| GET | `/api/users/records` | User | Get user records (supports `?delay=ms`) |
| GET | `/api/users` | Admin | List all users |
| PUT | `/api/users/:id` | Admin | Update user |
| DELETE | `/api/users/:id` | Admin | Delete user |

## License

Private – Code assessment submission.
