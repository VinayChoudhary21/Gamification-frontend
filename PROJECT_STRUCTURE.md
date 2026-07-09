# Smart Education Dashboard - Project Structure

## Tech Stack
- ⚛️ **React 19.2** (functional components only)
- ⚡ **Vite 8.1**
- 🎨 **Tailwind CSS 4.3**
- 🗺️ **React Router DOM 7**
- 📊 **Recharts** (XP trend & distribution charts)
- 🔗 **Axios** (configured with interceptors)
- 🔍 **React Hook Form** (ready to use)
- 🎯 **React Icons** (FaIcons, MdIcons, HiIcons)

## Architecture
Feature-based architecture following SOLID principles and DRY philosophy.

```
src/
├── api/
│   └── axios.js                    # Axios instance with interceptors
│
├── assets/
│   └── images/icons/fonts/         # (created when needed)
│
├── components/
│   ├── ui/                         # 🔥 REUSABLE UI COMPONENTS
│   │   ├── Avatar/
│   │   ├── Badge/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── ProgressBar/
│   │   ├── SearchBar/
│   │   └── Spinner/
│   │
│   └── layout/
│       ├── Navbar/                 # Top navbar with stats, search, notifications
│       └── Sidebar/                # Collapsible sidebar with nav sections
│
├── features/                       # 🎯 FEATURE-BASED MODULES
│   └── dashboard/
│       ├── pages/
│       │   └── Dashboard.jsx       # Main dashboard page
│       ├── components/             # Dashboard-specific components
│       │   ├── StatsRow.jsx
│       │   ├── LevelCard.jsx
│       │   ├── SkillProgress.jsx
│       │   ├── TodaysChallenges.jsx
│       │   ├── DailyMissions.jsx
│       │   ├── BadgesShowcase.jsx
│       │   ├── XPTrendChart.jsx
│       │   ├── XPDistribution.jsx
│       │   ├── StreakCalendar.jsx
│       │   ├── GlobalLeaderboard.jsx
│       │   ├── RecentAchievements.jsx
│       │   ├── UpcomingRewards.jsx
│       │   ├── AICoachCard.jsx
│       │   └── QuickAccess.jsx
│       └── services/
│           └── dashboardData.js    # Mock data for dashboard
│
├── layouts/
│   └── MainLayout.jsx              # Layout with sidebar + navbar + content
│
├── routes/
│   └── AppRoutes.jsx               # All app routes with placeholders
│
├── styles/
│   └── (utilities can go here)
│
├── utils/
│   └── constants/helpers/validators (created when needed)
│
├── context/
│   └── (global state - created when needed)
│
├── App.jsx                         # Root app with BrowserRouter
├── main.jsx                        # React entry point
└── index.css                       # Tailwind + custom utilities
```

## Dashboard Features Implemented

### 📊 Dashboard Components
✅ **Stats Row** - Total XP, Current Level, Coins, Badges, Global Rank  
✅ **Level Card** - Hexagonal level badge with XP progress  
✅ **Skill Progress** - 5 skill bars with color-coded progress  
✅ **Today's Challenges** - 5 gamified challenge cards with completion tracking  
✅ **Daily Missions** - Mission list with XP/coin rewards  
✅ **Badges Showcase** - Grid of earned badges  
✅ **XP Trend Chart** - Line chart with last 7 days data (Recharts)  
✅ **XP Distribution** - Donut chart showing XP by category (Recharts)  
✅ **Streak Calendar** - May 2025 calendar with active/missed days  
✅ **Global Leaderboard** - Top 5 rankings with medals  
✅ **Recent Achievements** - Recent milestone cards  
✅ **Upcoming Rewards** - Progress bars for unlocking rewards  
✅ **AI Coach Recommendation** - Personalized learning suggestions  
✅ **Quick Access** - 8 quick links to arenas  

### 🎨 Reusable UI Components (All Built)
- ✅ Avatar (with online status, rank badge)
- ✅ Badge (8 color variants)
- ✅ Button (6 variants, loading state, icons)
- ✅ Card (hover effects, glass morphism option)
- ✅ ProgressBar (8 color options, animated)
- ✅ SearchBar (with keyboard shortcut, clear button)
- ✅ Spinner (5 sizes)

### 🧭 Navigation
- ✅ Sidebar (collapsible, 4 sections with 24+ menu items)
- ✅ Navbar (search, streak/coins/gems chips, notifications badge, user avatar)
- ✅ Responsive mobile drawer
- ✅ All routes wired with placeholder pages

## Color Palette
```css
Primary: #5d72ff (Purple-Blue gradient)
Gold: #f59e0b → #f97316
Success: #10b981 → #059669
Background: #0f1120 (dark-900)
Cards: #1a1d2e (dark-800)
```

## Running the Project

### Development
\`\`\`bash
npm run dev
\`\`\`
→ Runs on http://localhost:5174

### Production Build
\`\`\`bash
npm run build
npm run preview
\`\`\`

### Lint
\`\`\`bash
npm run lint
\`\`\`

## Adding a New Feature

### Example: Adding "Students" Feature
\`\`\`
src/features/students/
├── pages/
│   ├── StudentList.jsx
│   ├── AddStudent.jsx
│   └── EditStudent.jsx
├── components/
│   ├── StudentCard.jsx
│   └── StudentForm.jsx
├── hooks/
│   └── useStudents.js
├── services/
│   └── studentService.js
└── validation/
    └── studentSchema.js
\`\`\`

### Steps:
1. Create feature folder structure
2. Create pages/components
3. Create service in \`studentService.js\` using axios instance
4. Add routes in \`AppRoutes.jsx\`
5. Update sidebar links in \`Sidebar.jsx\` if needed
6. Reuse UI components from \`components/ui/\`

## Rules to Follow

### 🚫 Never Duplicate Components
Before building UI, **always check** if a reusable component exists in \`components/ui/\`:
- Button, Input, Select, Modal, Card, Table, Loader, Badge, Avatar, SearchBar, etc.

If it doesn't exist → Create it in \`components/ui/\` first.

### 🎯 Feature-Based Structure
- Keep related pages/components/services together
- Each feature has its own folder with subfolders

### 📐 Styling Rules
- ✅ Use Tailwind utilities only
- ❌ No inline styles
- ❌ No Bootstrap
- Use custom utility classes in \`index.css\` for complex gradients/shadows

### 🔒 API Configuration
- Base URL in \`api/axios.js\`
- Token interceptor auto-adds \`Authorization\` header
- 401 responses auto-redirect to \`/login\`

### 🧪 State Management
Currently using React Context (not implemented yet).  
Architecture supports easy migration to:
- Redux Toolkit
- Zustand
- Jotai

## Future Features to Add
- Authentication (login/register pages)
- Protected routes with auth guard
- Forms with React Hook Form + validation
- Context providers for user state
- Real API integration (replace mock data)
- Individual arena pages (Coding Arena, SQL Arena, Brain Gym, etc.)

## Notes
- Mobile responsive (tested)
- Accessibility: semantic HTML, ARIA labels, keyboard navigation
- Charts: Recharts library for XP Trend and Distribution
- Performance: Lazy loading can be added for routes
- All placeholder pages display "🚧 Under Construction"

---

Built by Senior React Architect following Feature-Based Architecture + SOLID + DRY + KISS principles.
