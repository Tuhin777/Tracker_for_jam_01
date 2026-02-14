# 🚀 Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure Environment

```bash
# Copy the environment template
cp .env.local.example .env.local

# Edit .env.local and add your Supabase credentials
```

Get your credentials from: https://app.supabase.com → Your Project → Settings → API

## Step 3: Set Up Database

**Option A: Using Supabase**
1. Go to Supabase SQL Editor
2. Run the `supabase_schema.sql` file
3. Import data from `seed_syllabus.json`

**Option B: Using Oracle**
1. Connect to Oracle: `sqlplus username/password@database`
2. Run: `@oracle_schema.sql`
3. Run: `@seed_syllabus_oracle.sql`

## Step 4: Start Development Server

```bash
npm run dev
```

Open http://localhost:3000

## 🎉 You're Done!

The app is now running with:
- ✅ Glassmorphism UI
- ✅ Dark/Light themes
- ✅ Mobile & Desktop layouts
- ✅ 138 IIT JAM Chemistry topics

## Next: Build Features

1. **Syllabus Page** - Browse and complete topics
2. **Video Player** - Embed YouTube videos
3. **Progress Tracking** - Mark videos/notes as done
4. **Doubts Section** - Real-time Q&A
5. **Leaderboard** - Compare with friends

Refer to `README.md` for detailed documentation!
