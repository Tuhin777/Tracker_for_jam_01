# IIT JAM Chemistry 2026 - Study Tracker 🎓

A beautiful, gamified study tracker for IIT JAM Chemistry exam preparation with glassmorphism design, dual themes, and real-time features.

## ✨ Features

- 📱 **Mobile-First Design** - Bottom navigation on mobile, sidebar on desktop
- 🎨 **Dual Theme** - Soft Pastel Lavender (Light) & Deep Midnight Neon (Dark)
- 🔥 **GitHub-Style Heatmap** - Visualize your study consistency
- ⏰ **Countdown Timer** - Track days until IIT JAM 2026
- 📊 **Progress Tracking** - Video watched & notes read per topic
- 💬 **Real-time Doubts** - Community Q&A section
- 🏆 **Leaderboard** - Compare progress with study buddies
- 🎯 **138 Topics** - Complete IIT JAM Chemistry syllabus
- ✨ **Smooth Animations** - Framer Motion powered transitions

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. Set Up Environment Variables

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local` and add your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Where to get these:**
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Click on "Settings" → "API"
4. Copy the `URL` and `anon/public` key

### 3. Set Up Database

You already have the database schema! Run either:

**For Supabase:**
- Run `supabase_schema.sql` in your Supabase SQL Editor
- Run `seed_syllabus.json` data import

**For Oracle:**
- Run `oracle_schema.sql` in SQL*Plus
- Run `seed_syllabus_oracle.sql`

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
nextjs-app/
├── app/
│   ├── (dashboard)/          # Authenticated routes
│   │   ├── dashboard/        # Main dashboard
│   │   ├── syllabus/         # Syllabus browser
│   │   ├── progress/         # Progress tracking
│   │   ├── doubts/           # Q&A section
│   │   └── profile/          # User profile
│   ├── globals.css           # Global styles with glassmorphism
│   └── layout.tsx            # Root layout
├── components/
│   ├── BottomNav.tsx         # Mobile navigation
│   ├── Sidebar.tsx           # Desktop navigation
│   ├── CountdownTimer.tsx    # Exam countdown
│   ├── Heatmap.tsx           # GitHub-style activity
│   └── ThemeToggle.tsx       # Dark/light mode switch
├── contexts/
│   └── ThemeContext.tsx      # Theme management
├── lib/
│   ├── supabase.ts           # Supabase client
│   └── utils.ts              # Helper functions
└── types/
    └── index.ts              # TypeScript definitions
```

## 🎨 Design System

### Colors

**Light Mode (Soft Pastel Lavender)**
- Background: `#F8F6FF`
- Primary: `#C4B5FD`
- Accent: `#8B5CF6`

**Dark Mode (Deep Midnight Neon)**
- Background: `#0F0A1F`
- Primary: `#7C3AED`
- Accent: `#C084FC`

### Glassmorphism Classes

```jsx
// Card
<div className="glass-card p-6">
  Content
</div>

// Button
<button className="glass-button">
  Click me
</button>

// Primary Action
<button className="btn-primary">
  Continue Learning
</button>

// Input
<input className="input-field" />
```

## 🔧 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Supabase (or Oracle)
- **Icons**: Lucide React
- **Video Player**: react-youtube
- **Charts**: Recharts
- **Confetti**: react-confetti
- **Date Utils**: date-fns

## 📱 Responsive Design

### Mobile (<768px)
- Bottom navigation bar
- Stacked layouts
- Touch-optimized buttons
- Swipe gestures ready

### Desktop (≥768px)
- Left sidebar navigation
- Multi-column layouts
- Hover effects
- Keyboard shortcuts ready

## 🎯 Key Features Implementation

### 1. Video Tracking

```typescript
// Automatically mark video as watched when ended
<YouTube
  videoId={topic.youtube_video_id}
  onEnd={() => markVideoWatched(topic.id)}
/>
```

### 2. Progress Heatmap

The heatmap shows activity for the last 365 days:
- Level 0 (gray): No activity
- Level 1 (light): 1-2 topics
- Level 2 (medium): 3-4 topics
- Level 3 (bright): 5-6 topics
- Level 4 (brightest): 7+ topics

### 3. Countdown Timer

Real-time countdown to IIT JAM 2026 (Feb 8, 2026):
- Days, Hours, Minutes, Seconds
- Auto-updates every second
- Animated number transitions

### 4. Theme Toggle

Respects system preference by default:
- Saves preference to localStorage
- Smooth color transitions
- Icon animation on toggle

## 🔒 Security Notes

### For Production:

1. **Enable Row Level Security (RLS)** on all Supabase tables
2. **Hash passwords** before storing (already in Oracle schema)
3. **Validate user input** on client and server
4. **Use HTTPS** for all external links
5. **Sanitize** YouTube IDs and Drive links

### Current Security Setup:

- RLS policies already defined in schema
- Admin-only routes for syllabus management
- User can only modify own progress
- Public read for syllabus and resources

## 📚 Database Schema

See the database files:
- `supabase_schema.sql` - PostgreSQL/Supabase
- `oracle_schema.sql` - Oracle SQL*Plus
- `seed_syllabus.json` or `seed_syllabus_oracle.sql` - Content data

**Main Tables:**
- `users` - User profiles
- `syllabus` - 138 chemistry topics
- `progress` - User completion tracking
- `doubts` - Q&A messages
- `resources` - Formulas and links

## 🎬 Next Steps

### Phase 4: Syllabus Browser
- [ ] Topic cards with YouTube embeds
- [ ] PDF viewer modal
- [ ] Checkbox for completion
- [ ] Subject/chapter filtering

### Phase 5: Community Features
- [ ] Real-time doubt chat
- [ ] Leaderboard with rankings
- [ ] Study buddies widget
- [ ] Reply threading

### Phase 6: Polish
- [ ] Confetti on completion
- [ ] Profile picture upload
- [ ] Study hours tracker
- [ ] Welcome back messages

## 🐛 Troubleshooting

**Theme not persisting?**
- Check localStorage in browser DevTools
- Clear cache and reload

**Supabase connection issues?**
- Verify `.env.local` variables
- Check Supabase project is active
- Confirm RLS policies are set

**Build errors?**
- Delete `.next` folder
- Run `npm install` again
- Check Node.js version (≥18)

## 📝 License

Built with ❤️ for IIT JAM Chemistry 2026 aspirants

---

**Happy Studying! May the force be with you! 🚀**
