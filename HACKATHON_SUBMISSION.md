# 🏆 Hackathon Submission Guide

## ✅ What's Ready

Your project is **clean and ready** for submission! All unnecessary files have been removed.

## 📋 What You Need to Do NOW

### 1. Setup Database (5 minutes)

**Go to Supabase:**
1. Visit https://supabase.com
2. Sign up (free account)
3. Click **"New Project"**
4. Name: `eco-route`
5. **SAVE THE DATABASE PASSWORD** (you'll need it!)
6. Wait 2 minutes for setup
7. Go to **Settings** → **Database**
8. Find **"Connection string"** → Click **"URI"** tab
9. Copy the string (looks like):
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres
   ```
10. **Replace `[YOUR-PASSWORD]`** with the password you saved

### 2. Create Backend .env File

**In `backend/` folder**, create a file named `.env`:

```
DATABASE_URL=postgresql://postgres:YOUR_ACTUAL_PASSWORD@db.xxxxx.supabase.co:5432/postgres
PORT=3001
NODE_ENV=development
```

**Example:**
```
DATABASE_URL=postgresql://postgres:mypassword123@db.abcdefgh.supabase.co:5432/postgres
PORT=3001
NODE_ENV=development
```

### 3. Install & Run Backend

```bash
cd backend
npm install
npm run dev
```

✅ You should see:
- "Database initialized"
- "Backend server running on http://localhost:3001"

**Keep this terminal open!**

### 4. Create Frontend .env.local File

**In `frontend/` folder**, create a file named `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### 5. Install & Run Frontend

**Open a NEW terminal:**

```bash
cd frontend
npm install
npm run dev
```

✅ Open **http://localhost:3000** in your browser

### 6. Test Everything

1. **Place Order Page**: Enter an address, click "Place Order"
2. **Repeat 10 times** with different addresses
3. **Status Page**: Watch the progress bar fill up
4. **Orders Page**: See orders change from pending → assigned → delivered

---

## 🎤 Demo Script for Judges

### Opening (30 seconds)
"This is Eco-Route - a smart delivery system that batches orders and optimizes routes for fuel efficiency. It's built as a **long-running workflow**, not a simple CRUD app."

### Show Features (2 minutes)
1. **"Watch me place an order"** → Show order form
2. **"The system collects orders"** → Show status page with progress
3. **"Once we hit 10 orders"** → Show threshold reached
4. **"The workflow automatically processes"** → Show backend terminal logs
5. **"Orders get optimized and assigned"** → Show orders page with status changes

### Key Points to Mention
- ✅ "No Redis needed - database handles all state"
- ✅ "Automatic workflow orchestration"
- ✅ "Route optimization for fuel efficiency"
- ✅ "Production-ready on free tiers"

### Closing (30 seconds)
"The entire system runs on free tiers - Supabase for database, Railway for backend, Vercel for frontend. It's ready for production deployment."

---

## 📁 Files Structure (What Judges Will See)

```
RouteWise/
├── backend/
│   ├── src/              # Clean, organized code
│   ├── package.json      # Dependencies
│   └── .env              # Your database config (not in git)
│
├── frontend/
│   ├── app/              # Next.js pages
│   ├── package.json      # Dependencies
│   └── .env.local        # API config (not in git)
│
├── README.md             # Project overview
└── NEXT_STEPS.md         # Setup instructions
```

---

## 🚀 Optional: Deploy for Live Demo

### Backend → Railway (FREE)
1. Go to https://railway.app
2. Sign up → New Project → Deploy from GitHub
3. Select `backend` folder
4. Add environment variable: `DATABASE_URL` (your Supabase connection string)
5. Copy the deployment URL

### Frontend → Vercel (FREE)
1. Go to https://vercel.com
2. Sign up → New Project → Import GitHub repo
3. Select `frontend` folder
4. Add environment variable: `NEXT_PUBLIC_API_URL` = your Railway URL + `/api`
5. Deploy!

---

## ✅ Final Checklist

Before submitting:

- [ ] Database created on Supabase
- [ ] `backend/.env` file created with correct `DATABASE_URL`
- [ ] Backend runs successfully (`npm run dev`)
- [ ] `frontend/.env.local` file created
- [ ] Frontend runs successfully (`npm run dev`)
- [ ] Can place orders
- [ ] Can see orders in orders page
- [ ] Status page shows workflow progress
- [ ] Tested with 10 orders - workflow processes automatically
- [ ] Code is clean (no unnecessary files)
- [ ] README.md is updated

---

## 🎯 What Makes This Impressive

1. **Workflow Pattern** - Not just CRUD, but long-running stateful workflows
2. **No Infrastructure Complexity** - No Redis, no cron jobs, no message queues
3. **Clean Architecture** - Frontend → API → Workflow separation
4. **Production Ready** - Deployable on free tiers
5. **Real-World Problem** - Fuel efficiency matters for small businesses

---

**You're ready! Good luck with your hackathon! 🚀**

