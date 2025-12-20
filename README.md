# Route-Wise 🚚

**Smart delivery route optimization system for small shops**

A backend system that intelligently batches delivery orders and optimizes routes for fuel efficiency using workflow orchestration.

##  What It Does

- Collects delivery orders from multiple sources
- Waits until 10 orders arrive (configurable threshold)
- Calculates fuel-efficient delivery routes
- Automatically assigns available drivers
- Tracks delivery progress in real-time
- **No Redis needed** - Database handles all state

## Quick Start

### 1. Get Database (Neon PostgreSQL - FREE)

1. Go to https://neon.tech → Sign up
2. Click "Create a project"
3. Name: `eco-route`, choose region
4. Copy the connection string from dashboard (it's ready to use!)

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:
```
DATABASE_URL=postgresql://username:password@ep-xxxxx.us-east-2.aws.neon.tech/neondb?sslmode=require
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
Here I used Railway deployed backend URL   "NEXT_PUBLIC_API_URL=routewise-production-30e7.up.railway.app "

```bash
npm run dev
```

Open **http://localhost:3000**

## Project Structure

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

## Tech Stack

- **Backend**: Node.js, Express, PostgreSQL
- **Frontend**: Next.js 14, React
- **Database**: Neon (PostgreSQL)
- **Deployment**: Railway (backend), Vercel (frontend)


**MOTIA:-** Used Motia to move business logic out of the request-response cycle and into a durable workflow. This allowed to build a system that 'waits' for the most efficient moment to act, making  delivery routes more sustainable by design.

**How it solved problem**

Batching Engine: The system monitors the orders table for records with a pending status.

Threshold Trigger: Once the pendingCount reaches 10, the workflow orchestrator initiates the optimization process.

Driver Assignment: The system queries for the first available driver with a free status and updates them to busy.

Route Optimization: The backend sequences the 10 addresses to minimize travel distance before assigning the batch to the driver.

**System Monitoring**

**1. Live Status Tracking**
Check the /status page on the frontend to see:

Batch Progress: A real-time count of orders toward the next threshold.

System State: Current mode (waiting for orders or processing a batch).

Driver Fleet: Live status of all drivers in the system.

**2. API Verification**
Orders: [API_URL]/orders — View the lifecycle status of every order.
Workflow: [API_URL]/status — Check system-wide statistics and driver IDs.


**Vercel link** : https://route-wise-omega.vercel.app

**Railway Backend Link**:  https://routewise-production-30e7.up.railway.app


