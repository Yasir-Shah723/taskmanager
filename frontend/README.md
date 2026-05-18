# FlowTask — Premium Productivity Dashboard

A modern, production-quality task management application built with React, featuring a premium SaaS aesthetic inspired by Linear, Notion, and modern productivity tools.

![FlowTask](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat&logo=tailwind-css)

## Features

- **Dashboard** — Greeting, stats, today's tasks, progress rings, calendar, activity timeline
- **Task Management** — CRUD, priorities, due dates, categories, tags, search, filter, sort, drag-and-drop
- **Analytics** — Recharts visualizations for weekly productivity, priorities, categories
- **Productivity** — Pomodoro timer, focus tips, daily goals, streak counter
- **Settings** — Theme toggle, layout preferences, Pomodoro config, profile, reset data
- **Premium UI** — Glassmorphism, animations (Framer Motion), command palette, notifications, keyboard shortcuts
- **Persistence** — LocalStorage via Zustand persist middleware

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React + Vite | UI framework & build tool |
| Tailwind CSS v4 | Styling |
| Framer Motion | Animations |
| Zustand | State management |
| React Router | Routing |
| Recharts | Analytics charts |
| @dnd-kit | Drag and drop |
| react-hot-toast | Notifications |
| date-fns | Date utilities |

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘/Ctrl + K` | Command palette |
| `⌘/Ctrl + N` | New task |
| `⌘/Ctrl + /` | Keyboard shortcuts |
| `⌘/Ctrl + Shift + D` | Toggle dark mode |
| `⌘/Ctrl + 1-3` | Navigate pages |
| `ESC` | Close modals |

## Project Structure

```
src/
├── animations/       # Framer Motion variants
├── components/
│   ├── analytics/    # Chart components
│   ├── dashboard/    # Dashboard widgets
│   ├── layout/       # Sidebar, Navbar, PageLoader
│   ├── modals/       # Task, Command palette, etc.
│   ├── productivity/ # Pomodoro timer
│   ├── tasks/        # Task cards, filters, list
│   └── ui/           # Reusable UI primitives
├── data/             # Sample data generators
├── hooks/            # Custom React hooks
├── layouts/          # Page layouts
├── pages/            # Route pages
├── store/            # Zustand store
└── utils/            # Helpers & constants
```

## Deployment

### Vercel

1. Push code to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy

### Netlify

1. Push code to GitHub
2. Import at [netlify.com](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy

Or use the Netlify CLI:

```bash
npm run build
npx netlify deploy --prod --dir=dist
```

## Data Storage

All data is stored in the browser's LocalStorage under the key `flowtask-storage`. No backend or database is required. Use **Settings → Reset Data** to restore sample tasks.

## License

MIT — free to use for portfolio and internship projects.
