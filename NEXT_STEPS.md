# 🚀 Next Steps - Hackathon Setup

## ⚡ Quick Setup (5 Minutes)

### Step 1: Get Database (FREE)

1. Go to **https://supabase.com** → Sign up (free)
2. Click **"New Project"**
3. Fill in:
   - Name: `eco-route`
   - Password: **SAVE THIS PASSWORD**
   - Region: Choose closest
4. Wait 2 minutes for setup
5. Go to **Settings** → **Database**
6. Copy the connection string (looks like):
   ```
   postgresql://postgres:[YOUR-PASSWORD]@db.xxxxx.supabase.co:5432/postgres
   ```
7. **Replace `[YOUR-PASSWORD]`** with your saved password

### Step 2: Backend Setup

```bash
cd backend
npm install
```

Create `.env` file in `backend/` folder:
```
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@db.xxxxx.supabase.co:5432/postgres
PORT=3001
NODE_ENV=development
```

Then start:
```bash
npm run dev
```

✅ You should see: "Database initialized" and "Backend server running"

### Step 3: Frontend Setup

Open **NEW terminal**:
```bash
cd frontend
npm install
```

Create `.env.local` file in `frontend/` folder:
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Then start:
```bash
npm run dev
```

✅ Open **http://localhost:3000** in browser

### Step 4: Test It!

1. Place 10 orders with different addresses
2. Watch the status page - progress bar fills up
3. Once 10 orders → workflow processes automatically
4. Check orders page - see status change: pending → assigned → delivered

---

## 📝 Files You Need to Create

### `backend/.env`
```
DATABASE_URL=your_supabase_connection_string_here
PORT=3001
NODE_ENV=development
```

### `frontend/.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

---

## 🎯 For Hackathon Demo

### What to Show:

1. **Place Orders** - Show the order form
2. **Status Dashboard** - Show progress bar filling up
3. **Workflow Processing** - Once 10 orders, show automatic processing
4. **Order Status Changes** - Show orders moving from pending → assigned → delivered

### Key Talking Points:

- ✅ **"This is NOT a CRUD app"** - It's a long-running workflow
- ✅ **"No Redis needed"** - Database handles all state
- ✅ **"Automatic batching"** - System waits for 10 orders, then processes
- ✅ **"Route optimization"** - Orders are optimized for fuel efficiency
- ✅ **"Production-ready"** - All free tiers (Supabase, Vercel, Railway)

---

## 🚢 Deployment (Optional - For Live Demo)

### Backend → Railway (FREE)
1. Go to railway.app → Sign up
2. New Project → Deploy from GitHub
3. Select `backend` folder
4. Add environment variable: `DATABASE_URL`
5. Deploy!

### Frontend → Vercel (FREE)
1. Go to vercel.com → Sign up
2. New Project → Import GitHub repo
3. Select `frontend` folder
4. Add environment variable: `NEXT_PUBLIC_API_URL` = your Railway URL
5. Deploy!

---

## ❓ Troubleshooting

**Backend won't start?**
- Check `.env` file exists in `backend/`
- Verify `DATABASE_URL` is correct
- Make sure you replaced `[YOUR-PASSWORD]` with actual password

**Frontend can't connect?**
- Make sure backend is running on port 3001
- Check `NEXT_PUBLIC_API_URL` in `frontend/.env.local`
- Open browser console (F12) to see errors

**Database connection failed?**
- Verify connection string in Supabase dashboard
- Check password is correct
- Make sure database is accessible

---

## ✅ Checklist Before Submission

- [ ] Database created on Supabase
- [ ] Backend `.env` file created with `DATABASE_URL`
- [ ] Backend running (`npm run dev` in backend folder)
- [ ] Frontend `.env.local` file created
- [ ] Frontend running (`npm run dev` in frontend folder)
- [ ] Can place orders successfully
- [ ] Can see orders in orders page
- [ ] Status page shows workflow progress
- [ ] Tested with 10 orders - workflow processes automatically

---

**That's it! You're ready for the hackathon! 🎉**

