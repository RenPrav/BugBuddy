# BugBuddy – Bug Log & Fix Tracker

A modern, responsive bug tracking application built with React, TypeScript, and Supabase. Track bugs, set priorities, manage deadlines, and ship fixes faster.

![BugBuddy](https://via.placeholder.com/1200x630/6366f1/ffffff?text=BugBuddy)

## Features

- 🐛 **Bug Tracking** – Log bugs with title, description, technology, priority, status, and deadlines
- 🔍 **Advanced Filtering** – Filter by priority, status, technology, and date
- 📊 **Priority Management** – Sort bugs by priority (Critical, High, Medium, Low)
- 🔄 **Status Workflow** – Track bugs through Open → In Progress → Fixed → Closed
- 🎨 **Dark/Light Theme** – Beautiful UI with theme toggle support
- 📱 **Responsive Design** – Works seamlessly on desktop and mobile
- 🔔 **Toast Notifications** – Real-time feedback for all actions
- 💾 **Supabase Backend** – Persistent storage with Supabase database

## Tech Stack

- **Frontend**
  - React 18.3
  - TypeScript 5.8
  - React Router 6.30
  - TanStack Query (React Query) 5.83
  - React Hook Form 7.61

- **UI Components**
  - shadcn/ui (Radix UI primitives)
  - Tailwind CSS 3.4
  - Lucide Icons
  - Class Variance Authority

- **Backend**
  - Supabase (PostgreSQL database)

- **Build & Dev**
  - Vite 5.4
  - Vitest (Testing)
  - Playwright (E2E Testing)
  - ESLint 9.32

## Prerequisites

- Node.js 18+ or Bun 1.0+
- A Supabase project (free tier works)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd dev-bug-desk-main
```

### 2. Install dependencies

Using npm:
```bash
npm install
```

Or using Bun:
```bash
bun install
```

### 3. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Create a `bugs` table with the following schema:

```sql
CREATE TABLE bugs (
  id BIGSERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  technology TEXT NOT NULL,
  priority TEXT NOT NULL CHECK (priority IN ('Low', 'Medium', 'High', 'Critical')),
  status TEXT NOT NULL CHECK (status IN ('Open', 'In Progress', 'Fixed', 'Closed')),
  solution TEXT,
  date TEXT NOT NULL,
  deadline TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

3. Get your Supabase credentials from Settings → API
4. Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

### 4. Run the development server

```bash
npm run dev
```

Or with Bun:
```bash
bun run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run build:dev` | Build for development mode |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run test` | Run tests with Vitest |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure

```
dev-bug-desk-main/
├── src/
│   ├── components/
│   │   ├── ui/           # shadcn/ui components
│   │   ├── AddBugModal.tsx
│   │   ├── AppHeader.tsx
│   │   ├── BugCard.tsx
│   │   ├── DateFilter.tsx
│   │   ├── NavLink.tsx
│   │   └── ThemeToggle.tsx
│   ├── hooks/
│   │   ├── useBugs.ts    # Bug management hooks
│   │   ├── use-toast.ts
│   │   └── use-mobile.tsx
│   ├── integrations/
│   │   └── supabase/     # Supabase client & types
│   ├── lib/
│   │   ├── types.ts      # TypeScript types
│   │   └── utils.ts      # Utility functions
│   ├── pages/
│   │   ├── Index.tsx     # Main bug tracker page
│   │   └── NotFound.tsx
│   ├── App.tsx
│   └── main.tsx
├── public/
├── supabase/
├── .env
├── package.json
└── README.md
```

## Usage

### Adding a Bug

1. Click the **+** floating action button (bottom right)
2. Fill in the bug details:
   - Title
   - Description
   - Technology (Java, Python, JavaScript, React, SQL, Other)
   - Priority (Low, Medium, High, Critical)
   - Status (Open, In Progress, Fixed, Closed)
   - Date
   - Deadline (optional)
   - Solution (optional)
3. Click **Log Bug**

### Filtering Bugs

- Use the **filter icon** in the header to show filter options
- Filter by Priority, Status, or Technology
- Use the **Date Filter** to filter by specific date
- Click **Clear filters** to reset all filters

### Searching

Use the search bar in the header to search bugs by title.

### Updating Status

Click the status dropdown on any bug card to change its status.

### Deleting a Bug

Click the delete button on a bug card to remove it permanently.

## Testing

Run unit tests:
```bash
npm run test
```

Run E2E tests with Playwright:
```bash
npx playwright test
```

## Building for Production

```bash
npm run build
npm run preview  # Preview the production build locally
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Your Supabase anon/public key |

---

**BugBuddy** – Track bugs, ship fixes. 🐛✨
