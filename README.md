# TAHWAL Assessment Dashboard

A production-grade digital transformation assessment dashboard built with Next.js, TypeScript, and Tailwind CSS. This comprehensive dashboard provides real-time insights into compliance scores, progress tracking, and performance metrics for digital governance initiatives.

## 📋 Features

- **Project Timeline Tracking** - Visual timeline with milestone tracking and status indicators
- **Real-time Statistics** - Overall progress, completed criteria, evidence documents, and upload tracking
- **Progress Status Grid** - 10 category cards tracking strategy, operations, IT, governance, and more
- **Compliance Scoring** - Circular progress indicators for compliance and audit readiness
- **Performance Analytics** - 12-month performance trends with interactive bar charts
- **Evidence Management** - Detailed evidence tracking with tabs for evidences and data tables
- **Activity Feed** - Recent activities and document uploads with timestamps
- **Leader Rankings** - Top performing perspective leaders with percentage scores
- **Responsive Design** - Modern UI with consistent color scheme and smooth interactions
- **Navigation** - Full navigation system with sidebar for all major sections

## 🚀 Tech Stack

- **Framework:** [Next.js 16.1.6](https://nextjs.org/) with App Router and Turbopack
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/) (Radix UI)
- **Icons:** [Lucide React](https://lucide.dev/)
- **State Management:** React Hooks (useState, usePathname)

## 📦 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** 18.x or higher
- **npm** 8.x or higher (comes with Node.js)
- **Git** (optional, for cloning)

## ⚙️ Installation

1. **Clone or download the project:**
   ```bash
   cd /path/to/project/dashboard
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Verify installation:**
   ```bash
   npm list --depth=0
   ```

## 🎯 Running the Project

### Development Mode

Run the development server with hot-reload:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

- Changes to files are automatically reflected
- Fast Refresh is enabled by default
- Turbopack is used for faster compilation

### Production Build

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Start the production server:**
   ```bash
   npm start
   ```

The optimized build will be available at [http://localhost:3000](http://localhost:3000)

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## 📁 Project Structure

```
dashboard/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── page.tsx             # Dashboard home (/)
│   │   ├── layout.tsx           # Root layout with sidebar
│   │   ├── globals.css          # Global styles
│   │   ├── details/[id]/        # Evidence details page
│   │   ├── tasks/               # Tasks list page
│   │   ├── documents/           # Documents grid page
│   │   ├── perspectives/        # Perspectives page
│   │   ├── reports/             # Reports page
│   │   └── users-roles/         # Users & Roles page
│   ├── components/
│   │   └── layout/
│   │       ├── Sidebar.tsx      # Navigation sidebar
│   │       └── Header.tsx       # Top header with search
│   ├── data/
│   │   ├── dashboard.json       # Dashboard data (timeline, stats, charts)
│   │   └── details.json         # Evidence details data
│   ├── lib/
│   │   └── utils.ts             # Utility functions (cn)
│   └── types/
│       └── index.ts             # TypeScript type definitions
├── public/                       # Static assets
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── tailwind.config.ts            # Tailwind CSS configuration
└── next.config.ts                # Next.js configuration
```

## 🗺️ Available Routes

| Route | Description |
|-------|-------------|
| `/` | Main dashboard with timeline, stats, and charts |
| `/details/[id]` | Evidence details with tabs (Evidences/Table) |
| `/tasks` | Tasks management page |
| `/documents` | Documents library |
| `/perspectives` | Perspectives overview |
| `/reports` | Reports and analytics |
| `/users-roles` | User and role management |

## 🎨 Key Components

### Layout Components
- **Sidebar** - Navigation with TAHWUL logo and 6 main sections
- **Header** - Search bar and user profile dropdown

### Dashboard Components
- **Timeline** - Project milestones with status dots
- **StatCard** - Statistics display cards
- **CategoryCard** - Progress category cards with colored status indicators
- **CircularProgress** - Circular progress charts (compliance, audit readiness)
- **BarChart** - 12-month performance visualization
- **LeaderItem** - Top performer display
- **ActivityItem** - Recent activity feed items

### Details Components
- **EvidencesTab** - Evidence table with objective, criteria, weightage
- **TableTab** - Detailed data tables with results

## 📊 Data Structure

The dashboard uses JSON files for data management:

### dashboard.json
```json
{
  "timeline": { "year": 2026, "milestones": [...] },
  "stats": [...],
  "progressCategories": [10 categories],
  "complianceScore": { "percentage": 65 },
  "topLeaders": [3 leaders],
  "recentActivities": [...],
  "monthlyPerformance": [12 months],
  "auditReadiness": { "percentage": 80 }
}
```

### details.json
```json
{
  "breadcrumb": [...],
  "title": "...",
  "counters": { "delayed": 4, "inProgress": 5, ... },
  "evidences": {...},
  "table": [...],
  "leaders": [...],
  "results": [...],
  "providedEvidences": [...]
}
```

## 🎨 Color Scheme

| Element | Color Code | Usage |
|---------|-----------|--------|
| Sidebar | `#1A3A5C` | Dark blue navigation |
| Background | `#F8FAFC` | Light gray page background |
| Borders | `#E5E9EF` | Soft borders and dividers |
| Primary Text | `#1F2937` | Main content text |
| Secondary Text | `#6B7280`, `#9CA3AF` | Labels and meta info |
| Success/Green | `#22C55E`, `#10B981` | Completed, positive status |
| Warning/Orange | `#F59E0B` | Pending, in-progress |
| Error/Red | `#EF4444` | Delayed, overdue |
| Info/Blue | `#3B82F6` | Charts, links |

## 🔧 Customization

### Modifying Data

1. **Dashboard data:** Edit `src/data/dashboard.json`
2. **Details data:** Edit `src/data/details.json`

### Adding New Pages

1. Create folder in `src/app/[page-name]/`
2. Add `page.tsx` file
3. Add route to sidebar navigation in `src/components/layout/Sidebar.tsx`

### Styling Changes

- Global styles: `src/app/globals.css`
- Tailwind config: `tailwind.config.ts`
- Component-level: Inline Tailwind classes

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub repository
2. Import project to [Vercel](https://vercel.com)
3. Configure build settings (auto-detected)
4. Deploy

### Deploy to Other Platforms

Build the production bundle:
```bash
npm run build
```

The output will be in `.next/` directory. Ensure your hosting platform supports Node.js and can run `npm start`.

## 📝 Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Create optimized production build |
| `npm start` | Run production server |
| `npm run lint` | Check code with ESLint |

## 🔍 Troubleshooting

### Port Already in Use
If port 3000 is busy:
```bash
lsof -ti :3000 | xargs kill -9
npm run dev
```

### Build Errors
Clear cache and rebuild:
```bash
rm -rf .next
npm run build
```

### Dependencies Issues
Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 License

This project is private and proprietary.

---

**Built with ❤️ using Next.js and modern web technologies**
