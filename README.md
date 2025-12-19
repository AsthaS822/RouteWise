# Eco-Route 🚚

**Smart delivery route optimization system for small shops**

A backend system that intelligently batches delivery orders and optimizes routes for fuel efficiency using workflow orchestration.

## 🎯 What It Does

- Collects delivery orders from multiple sources
- Waits until 10 orders arrive (configurable threshold)
- Calculates fuel-efficient delivery routes
- Automatically assigns available drivers
- Tracks delivery progress in real-time
- **No Redis needed** - Database handles all state

## 🚀 Quick Start

### 1. Get Database (Supabase - FREE)

1. Go to https://supabase.com → Sign up
2. Create new project → Save password
3. Settings → Database → Copy connection string
4. Replace `[YOUR-PASSWORD]` with your password

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:
```
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@db.xxxxx.supabase.co:5432/postgres
PORT=3001
```

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

```bash
npm run dev
```

Open **http://localhost:3000**

## 📁 Project Structure

```
RouteWise/
├── backend/          # Express API + Workflow
│   ├── src/
│   │   ├── api/      # API endpoints
│   │   ├── db/       # Database operations
│   │   └── workflows/# Workflow logic
│   └── .env          # Database connection
│
└── frontend/         # Next.js app
    ├── app/          # Pages
    └── .env.local    # API URL
```

## 🛠️ Tech Stack

- **Backend**: Node.js, Express, PostgreSQL
- **Frontend**: Next.js 14, React
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Railway (backend), Vercel (frontend)

## 📖 See NEXT_STEPS.md for detailed setup instructions
