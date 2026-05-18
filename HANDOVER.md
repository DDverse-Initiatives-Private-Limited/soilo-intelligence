# Soilo Intelligence — Developer Handover Document

**Platform**: Soil Intelligence Dashboard  
**Version**: 0.1.0  
**Date**: May 2026  
**Live URL**: https://soilo-intelligence.vercel.app  
**Repository**: https://github.com/DDverse-Initiatives-Private-Limited/soilo-intelligence

---

## Table of Contents

1. [Tech Stack](#1-tech-stack)
2. [Environment Variables](#2-environment-variables)
3. [Project Structure](#3-project-structure)
4. [Authentication](#4-authentication)
5. [API Endpoints](#5-api-endpoints)
6. [Pages & Routes](#6-pages--routes)
7. [Dashboard Pages — Functional Requirements](#7-dashboard-pages--functional-requirements)
8. [Data Types](#8-data-types)
9. [State Management](#9-state-management)
10. [UI System](#10-ui-system)
11. [Deployment](#11-deployment)
12. [Known Limitations & Next Steps](#12-known-limitations--next-steps)

---

## 1. Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 16.2.6 |
| UI Library | React | 19.2.4 |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS + CSS Variables | 4.x |
| Auth | Firebase Auth (client + admin) | 12.x / 13.x |
| Charts | Recharts | 3.8.1 |
| World Map | react-simple-maps | 3.0.0 |
| Icons | lucide-react | 1.14.0 |
| State | React Context + localStorage | — |
| Deployment | Vercel (Next.js community adapter) | — |

**Key npm scripts:**

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build → copies to .vercel/output
npm start        # Start production server
npm run lint     # ESLint
```

---

## 2. Environment Variables

### `.env.local` (never committed — required for local dev and Vercel)

```env
# Firebase Client SDK (public — safe in browser)
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyD98z7is0w8tPShnU4MWLJPwmt6cZ3_5CY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=soilo-intelligence.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=soilo-intelligence
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=soilo-intelligence.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=430829769510
NEXT_PUBLIC_FIREBASE_APP_ID=1:430829769510:web:0ce3b369c956bb4694a7e7

# Admin guard — only this email can access /admin and /api/admin/*
NEXT_PUBLIC_ADMIN_EMAIL=thesoilo.ai@gmail.com

# Firebase Admin SDK (server-only — never expose to client)
FIREBASE_ADMIN_PROJECT_ID=soilo-intelligence
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-fbsvc@soilo-intelligence.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN RSA PRIVATE KEY-----\n...\n-----END RSA PRIVATE KEY-----\n"
```

> **Security rule**: `FIREBASE_ADMIN_PRIVATE_KEY` and `FIREBASE_ADMIN_CLIENT_EMAIL` must only live in `.env.local` (gitignored) and Vercel environment variables. Never commit them.

---

## 3. Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout — wraps all pages with providers
│   ├── globals.css             # Global styles, CSS variables, theme tokens
│   ├── page.tsx                # / → redirects to /login
│   ├── login/
│   │   └── page.tsx            # Login page (Firebase email/password)
│   ├── dashboard/
│   │   └── page.tsx            # Main dashboard shell (auth-protected)
│   ├── admin/
│   │   └── page.tsx            # Admin user management (admin-only)
│   └── api/
│       └── admin/
│           └── users/
│               └── route.ts    # REST API for user management
│
├── components/
│   └── dashboard/
│       ├── Layout.tsx          # DashboardShell, Navbar, Sidebar
│       ├── pages.tsx           # All 9 dashboard page components
│       ├── ui.tsx              # Shared UI: Icon, ThemeProvider, StatCard, etc.
│       ├── Modal.tsx           # All modal components
│       ├── Toast.tsx           # Toast notification system
│       └── WorldMap.tsx        # react-simple-maps world map
│
├── lib/
│   ├── store.tsx               # Global app state (Context + localStorage)
│   ├── auth-context.tsx        # Firebase auth context
│   ├── firebase.ts             # Firebase client SDK init
│   ├── firebase-admin.ts       # Firebase Admin SDK init (server-side only)
│   └── data.ts                 # Static/seed data (nav, frameworks, compliance matrix)
│
├── types/
│   └── react-simple-maps.d.ts  # TypeScript declarations for react-simple-maps
│
└── proxy.ts                    # Next.js 16 middleware (route protection + redirects)
```

---

## 4. Authentication

### Flow

```
User → /login (Firebase signInWithEmailAndPassword)
     → Firebase returns ID token
     → onAuthStateChanged fires → AuthContext updates
     → Redirect to /dashboard
     → Each protected page checks useAuth().user
     → If null → redirect to /login
```

### Admin Access

- Admin email is set by `NEXT_PUBLIC_ADMIN_EMAIL` (currently `thesoilo.ai@gmail.com`)
- The `/admin` page and `/api/admin/users` endpoint both enforce this check
- API verifies by decoding the Firebase ID token server-side via Admin SDK

### Key files

| File | Purpose |
|------|---------|
| `src/lib/firebase.ts` | Initialises Firebase client app (idempotent) |
| `src/lib/firebase-admin.ts` | Initialises Firebase Admin SDK (server only, lazy init) |
| `src/lib/auth-context.tsx` | `AuthProvider` + `useAuth()` hook — exposes `{ user, loading }` |
| `src/proxy.ts` | Next.js 16 middleware — public routes bypass, `/` → `/login` |

### Creating users

Users cannot self-register. New accounts must be created via the `/admin` panel or directly in the Firebase console. All accounts are email/password only.

---

## 5. API Endpoints

### Base URL
- Production: `https://soilo-intelligence.vercel.app/api`
- Local: `http://localhost:3000/api`

---

### `GET /api/admin/users`

List all Firebase Auth users.

**Auth required**: Yes — `Authorization: Bearer <Firebase ID Token>` (admin email only)

**Response `200`:**
```json
{
  "users": [
    {
      "uid": "abc123",
      "email": "user@example.com",
      "displayName": "John Doe",
      "disabled": false,
      "createdAt": "2026-01-15T10:00:00Z",
      "lastSignIn": "2026-05-10T08:30:00Z"
    }
  ]
}
```

**Error responses:**
```json
{ "error": "Unauthorized" }           // 401 — missing or invalid token
{ "error": "Forbidden" }              // 403 — valid token but not admin email
{ "error": "Failed to list users" }   // 500 — Firebase error
```

---

### `POST /api/admin/users`

Create a new user account.

**Auth required**: Yes (admin only)

**Request body:**
```json
{
  "email": "newuser@example.com",
  "password": "SecurePassword123",
  "displayName": "Jane Smith"
}
```

**Response `200`:**
```json
{
  "uid": "xyz789",
  "email": "newuser@example.com"
}
```

**Error responses:**
```json
{ "error": "Email and password required" }   // 400
{ "error": "Unauthorized" }                  // 401
{ "error": "Failed to create user" }         // 500
```

---

### `DELETE /api/admin/users`

Delete a user account by UID. Admin cannot delete their own account.

**Auth required**: Yes (admin only)

**Request body:**
```json
{
  "uid": "abc123"
}
```

**Response `200`:**
```json
{ "success": true }
```

**Error responses:**
```json
{ "error": "UID required" }                   // 400
{ "error": "Cannot delete your own account" } // 400
{ "error": "Unauthorized" }                   // 401
{ "error": "Failed to delete user" }          // 500
```

---

### `PATCH /api/admin/users`

Update a user's password or disabled status.

**Auth required**: Yes (admin only)

**Request body (one or both fields):**
```json
{
  "uid": "abc123",
  "password": "NewPassword456",
  "disabled": true
}
```

**Response `200`:**
```json
{ "success": true }
```

**Error responses:**
```json
{ "error": "UID required" }           // 400
{ "error": "Unauthorized" }           // 401
{ "error": "Failed to update user" }  // 500
```

---

> **Note**: Currently there is no backend API for fields, devices, reports, or alerts. All of that data is stored in `localStorage` on the client. The developer's primary task will be to replace this with real API endpoints backed by a database. See [Section 12](#12-known-limitations--next-steps) for details.

---

## 6. Pages & Routes

| Route | Auth | Description |
|-------|------|-------------|
| `/` | Public | Redirects to `/login` |
| `/login` | Public | Email/password login, theme toggle |
| `/dashboard` | Required | Main app shell with 9 sub-pages |
| `/admin` | Admin only | User management (CRUD via Firebase) |

### Dashboard sub-pages (client-side routing via state)

Navigation is handled entirely client-side — there is no URL change when switching dashboard pages. The current page is stored in React state in `src/app/dashboard/page.tsx`.

| Page key | Component | Description |
|----------|-----------|-------------|
| `overview` | `OverviewPage` | Summary stats, world map, activity feed |
| `fields` | `FieldsPage` | Field inventory management |
| `insights` | `InsightsPage` | AI insights, charts |
| `recommendations` | `RecommendationsPage` | Agronomic & compliance recommendations |
| `fleet` | `FleetPage` | IoT device management |
| `reports` | `ReportsPage` | Report generation & downloads |
| `compliance` | `CompliancePage` | Framework tracking, deadlines, audit trail |
| `alerts` | `AlertsPage` | Soil & device alerts |
| `settings` | `SettingsPage` | Toggles, notifications, integrations |

---

## 7. Dashboard Pages — Functional Requirements

### 7.1 Overview Page

**Purpose**: At-a-glance summary of the entire platform.

| Feature | Requirement |
|---------|------------|
| Stat cards | Show: Active Fields, Avg Soil Health Index, Devices Online, Active Alerts, Reports Generated, CSRD Readiness % |
| World map | Display field locations as colored pins (green ≥80 health, amber ≥65, red <65); hover tooltip shows field name, city, health, last tested date |
| Health gauge | Half-circle gauge showing average soil health (0–100); animated on load |
| 16 soil parameters | Grid of all 16 parameter status indicators (modal expandable) |
| Active filings | List of upcoming compliance filing deadlines |
| OC trend chart | 4-season organic carbon trend (area chart) |
| Activity feed | Last N activity events (tests run, alerts triggered, devices added, reports generated) |
| Empty states | All sections show icon + message + CTA when no data exists |

---

### 7.2 Fields Page

**Purpose**: Manage agricultural fields. Core entity of the platform.

| Feature | Requirement |
|---------|------------|
| Add field | Modal form: name, city, country, acreage (ha), crop type, lat, lng (GPS), notes |
| Field validation | Name, city, country are required |
| Status filter | Tabs: All / Active / Moderate / Attention |
| Crop filter | Dropdown filter by crop type |
| Search | Real-time filter by name, city, or country |
| Table columns | Name, Location, Acreage, Crop, Status (pill), Health score, Last Tested, Actions |
| View action | Opens FieldDetailModal showing all 8 soil parameters (pH, OC, N, P, K, EC, moisture, temp) |
| Test action | Opens InitiateTestModal — selects online device from fleet |
| Report action | Navigates to Reports page |
| Delete action | Confirmation modal before deletion |
| Empty state | "No fields yet" + "Add Your First Field" CTA button |

**Field data model**: See [Section 8 — Data Types](#8-data-types).

---

### 7.3 Insights Page

**Purpose**: Visual analytics and AI-generated soil insights.

| Feature | Requirement |
|---------|------------|
| AI insights | 3 headline cards with icon, title, description (e.g. pH drift detected, carbon sequestration opportunity) |
| Parameter distribution | Bar chart: 8 parameters × (optimal / moderate / deficient) field counts |
| Regional comparison | Grouped bar chart: 5 regions × current vs previous health score |
| 12-month trend | Multi-line chart: pH, OC, NPK over 12 months |
| Empty state | All chart sections show placeholder when no fields are added |

> **Note**: Currently shows static/seed data. Backend integration needed to make these real.

---

### 7.4 Recommendations Page

**Purpose**: Actionable recommendations for field improvement and compliance.

| Feature | Requirement |
|---------|------------|
| Tab toggle | "Agronomic" vs "Compliance-Driven" views |
| Recommendation card | Field ID, urgency level (critical/warning/info), parameter, action description, estimated yield/carbon impact |
| Mark as Applied | Updates status in store; shows success toast |
| Dismiss | Updates status in store; card grays out |
| Filter by status | Show Pending / Applied / Dismissed |
| Empty state | Show when no fields exist |

---

### 7.5 Fleet Page

**Purpose**: Manage Soilo IoT soil testing devices.

| Feature | Requirement |
|---------|------------|
| Add device | Modal: SKU (Soilo Scout / Soilo Essence), assigned field, serial number, purchase date |
| Device table | Columns: Device ID, SKU, Assigned Field, Status (Online/Offline pill), Battery %, Signal (bars), Tests run, Last sync |
| Battery warning | Show amber warning when battery < 20% |
| View action | Inline detail panel with all device metadata |
| Reassign action | Modal: select new field from existing fields list |
| Delete action | Confirmation modal |
| Empty state | "No devices registered" + "Add First Device" CTA |

**Device SKUs:**
- `Soilo Scout` — basic sensor (ID prefix: `SS-`)
- `Soilo Essence` — advanced sensor (ID prefix: `SE-`)

---

### 7.6 Reports Page

**Purpose**: Generate and manage soil + compliance reports.

| Feature | Requirement |
|---------|------------|
| Generate report | Modal with: report type, date range, number of fields, format (PDF/CSV/Excel) |
| Report types | 13 types: Soil Health Summary, Carbon MRV, Parameter Analysis, Fleet Performance, Custom, ESRS E4, ESRS E2, Verra VCS MRV, ACR Annual Report, EU CAP, UK SFI, USDA Conservation, Corporate CSRD |
| Generation simulation | 2.5s "Generating" status → auto-updates to "Ready" |
| Pre-selected type | When navigated from Compliance page, modal opens with type pre-filled |
| Download | Toast notification on click (file download not yet implemented) |
| Delete | Confirmation modal + removes from list |
| Status display | "Generating" (amber spinner) vs "Ready" (green pill) |
| Scheduled reports | Toggles for: Weekly Soil Summary, Monthly Carbon Report, Quarterly Fleet Report |
| Empty state | "No reports yet" + "Generate First Report" CTA |

---

### 7.7 Compliance Page

**Purpose**: Track regulatory compliance frameworks, deadlines, and audit trail.

| Feature | Requirement |
|---------|------------|
| Framework cards | 5 frameworks with: name, jurisdiction, completion %, progress bar, status action button |
| Frameworks | CSRD/ESRS E4 (EU), Verra VCS VM0042 (Global), American Carbon Registry (USA), EU CAP Eco-Schemes (EU), UK SFI (UK) |
| Framework actions | "Generate Report" (pre-selects type in Reports modal), "Setup Required" (opens SetupFrameworkModal), "View Gaps", "Generate MRV", "Pilot" |
| Filing deadlines | 6 upcoming deadlines with months remaining indicator, status pill |
| Parameter compliance matrix | Grid: 10 parameters × 9 frameworks, showing required / monitored / not applicable |
| Audit trail | Log of compliance events with timestamp, actor, action, framework |
| Empty state | N/A (static compliance data, not user-driven) |

---

### 7.8 Alerts Page

**Purpose**: Monitor and resolve soil health and device alerts.

| Feature | Requirement |
|---------|------------|
| Filter tabs | All / Critical / Warning / Info / Resolved |
| Alert card | Severity badge, title, field name, location, parameter, timestamp, Resolve button |
| Severity colors | Critical = red, Warning = amber, Info = blue |
| Resolve | Updates alert to resolved = true; moves to Resolved tab |
| View field | Navigates to Fields page |
| Bell count | Unresolved alert count shown in navbar bell icon |
| Empty state | "No alerts" with appropriate message per filter tab |

---

### 7.9 Settings Page

**Purpose**: Configure alert thresholds, scheduled reports, notification channels, and integrations.

| Section | Toggles |
|---------|---------|
| Alert Thresholds | pH Threshold, Organic Carbon, NPK Levels, EC Levels, Device Offline, Weather Risk, CSRD Data Gap, MRV Frequency, Pilot Report Ready, Compliance Deadline |
| Scheduled Reports | Weekly Soil Summary, Monthly Carbon Report, Quarterly Fleet Report |
| Notification Channels | Email, SMS, WhatsApp |
| Integrations | Connect/Disconnect buttons for external services |

All toggles persist to localStorage via the app store. "Save Changes" button shows a success toast.

---

## 8. Data Types

All core types are defined in `src/lib/store.tsx`.

### Field
```typescript
interface Field {
  id: string;           // Format: "F-XXXX" (e.g. F-A3B2)
  name: string;
  city: string;
  country: string;
  acreage: number;      // In hectares
  crop: string;         // e.g. "Corn", "Soybean", "Wheat"
  lat: number;          // GPS latitude
  lng: number;          // GPS longitude
  notes: string;
  createdAt: string;    // ISO 8601
  status: 'Active' | 'Moderate' | 'Attention';
  health: number;       // 0–100 composite score
  pH: number;           // e.g. 6.5
  oc: number;           // Organic Carbon %, e.g. 2.0
  tested: string;       // Human-readable date or "Not tested yet"
}
```

### Device
```typescript
interface Device {
  id: string;           // "SS-XXXX" (Scout) or "SE-XXXX" (Essence)
  sku: 'Soilo Scout' | 'Soilo Essence';
  assignedField: string; // Field name string
  serialNumber: string;
  purchaseDate: string;
  online: boolean;
  battery: number;       // 0–100
  signal: number;        // 0–4 bars
  tests: number;         // Total tests run
  sync: string;          // Human-readable "2 hours ago", "Just now", etc.
}
```

### Report
```typescript
interface Report {
  id: string;           // Format: "RPT-XXXXXX"
  name: string;
  type: string;         // One of the 13 report types
  date: string;         // "May 13, 2026"
  fields: number;       // Number of fields included
  format: string;       // "PDF" | "CSV" | "Excel"
  size: string;         // "2.4 MB" or "—" if not ready
  status: 'Ready' | 'Generating';
}
```

### AlertItem
```typescript
interface AlertItem {
  id: string;
  sev: 'critical' | 'warning' | 'info';
  title: string;
  field: string;         // Field name
  loc: string;           // Location string
  param: string;         // Soil parameter affected
  t: string;             // Timestamp string "2h ago", "Yesterday"
  resolved: boolean;
}
```

### Toggles
```typescript
interface Toggles {
  // Alert thresholds
  phThreshold: boolean;
  organicCarbon: boolean;
  npk: boolean;
  ec: boolean;
  deviceOffline: boolean;
  weatherRisk: boolean;
  csrdDataGap: boolean;
  mrvFrequency: boolean;
  pilotReportReady: boolean;
  complianceDeadline: boolean;
  // Scheduled reports
  weeklySoilSummary: boolean;
  monthlyCarbonReport: boolean;
  quarterlyFleetReport: boolean;
  // Notification channels
  emailNotif: boolean;
  smsNotif: boolean;
  whatsappNotif: boolean;
}
```

---

## 9. State Management

All app state lives in `src/lib/store.tsx` using React Context + localStorage.

### localStorage keys

| Key | Content |
|-----|---------|
| `soilo_fields` | `Field[]` |
| `soilo_devices` | `Device[]` |
| `soilo_reports` | `Report[]` |
| `soilo_alerts` | `AlertItem[]` |
| `soilo_toggles` | `Toggles` |
| `soilo_integrations` | `Record<string, boolean>` |
| `soilo_recs` | `Record<string, RecommendationStatus>` |
| `soilo_theme` | `'dark' \| 'light'` |

### Store actions (via `useStore()`)

```typescript
// Fields
addField(f: Omit<Field, 'id' | 'createdAt' | 'health' | 'pH' | 'oc' | 'tested' | 'status'>): void
removeField(id: string): void

// Devices
addDevice(d: Omit<Device, 'id' | 'online' | 'battery' | 'signal' | 'tests' | 'sync'>): void
removeDevice(id: string): void
reassignDevice(id: string, field: string): void

// Reports
addReport(r: { name, type, fields, format }): string  // returns new report ID
updateReport(id: string, patch: Partial<Report>): void
removeReport(id: string): void

// Alerts
resolveAlert(id: string): void

// Settings
setToggle(key: keyof Toggles, value: boolean): void
setIntegration(key: string, value: boolean): void
setRecommendation(id: string, status: RecommendationStatus): void

// Navigation (cross-page from store)
navigate(page: string): void  // e.g. navigate('fields'), navigate('reports:ESRS E4')
setNavigate(fn: (page: string) => void): void
```

### Toast notifications (via `useToast()`)

```typescript
showToast(type: 'success' | 'error' | 'warning' | 'info', title: string, description?: string): void
removeToast(id: string): void
```

---

## 10. UI System

### Theme

Two themes via CSS classes on `<body>`: `theme-dark` (default) and `theme-light`.

CSS variables used throughout:

| Variable | Purpose |
|----------|---------|
| `--bg-0` to `--bg-3` | Background layers (darkest → lightest) |
| `--border`, `--border-soft` | Border colors |
| `--green-1` to `--green-3` | Brand green (primary, mid, muted) |
| `--text-1` to `--text-mute` | Text hierarchy |
| `--warn` | Amber / warning color |
| `--danger` | Red / critical color |
| `--gold` | Gold accent |

### CSS utility classes

```css
.card          /* Bordered card with hover */
.card-flat     /* Card without hover effect */
.btn           /* Base button */
.btn-primary   /* Green primary button */
.btn-ghost     /* Subtle ghost button */
.input         /* Styled input field */
.pill          /* Status badge base */
.pill-green    /* Green badge */
.pill-amber    /* Amber badge */
.pill-red      /* Red badge */
.pill-blue     /* Blue badge */
.nav-item      /* Sidebar nav button */
.modal-overlay /* Full-screen modal backdrop */
.modal-card    /* Modal container */
.toast-slide   /* Slide-in animation for toasts */
.fade-in       /* Fade-up entrance animation */
.search-dropdown     /* Search results dropdown */
.search-result-item  /* Single search result row */
```

---

## 11. Deployment

### Platform: Vercel

**Branch strategy:**
- `main` → Production deployment (auto-deploys on push)
- Feature branches → Preview deployments

**Build command** (in `package.json`):
```bash
next build && mkdir -p .vercel && cp -r .next/output .vercel/output
```

**Why the copy step?** Next.js 16's Vercel adapter writes output to `.next/output/` but Vercel CLI reads from `.vercel/output/`. The copy step bridges them.

**`.npmrc`** (required for Vercel):
```
legacy-peer-deps=true
```
This allows `react-simple-maps@3.0.0` to install alongside React 19 (it declares peer dep for React 16–18 but works fine with 19).

**Vercel environment variables** to configure:
- All `NEXT_PUBLIC_*` variables
- `FIREBASE_ADMIN_PROJECT_ID`
- `FIREBASE_ADMIN_CLIENT_EMAIL`
- `FIREBASE_ADMIN_PRIVATE_KEY`

---

## 12. Known Limitations & Next Steps

### Critical: No backend data persistence

All field, device, report, and alert data is currently stored in **browser localStorage only**. This means:
- Data is lost when the user clears browser storage
- Data is not shared across devices or users
- There is no real-time data from Soilo IoT devices

**Recommended next steps:**

| Priority | Task |
|----------|------|
| P0 | Set up a database (Firestore or PostgreSQL via Supabase/Planetscale) |
| P0 | Create REST or GraphQL API for fields, devices, reports, alerts CRUD |
| P0 | Replace localStorage store with API calls (keep the same store interface) |
| P1 | Real IoT device data ingestion (MQTT or HTTP from Soilo Scout/Essence) |
| P1 | Real soil test results — store pH, OC, NPK per test per field |
| P1 | Report file generation (PDF/CSV) and cloud storage (Firebase Storage or S3) |
| P2 | Email/SMS/WhatsApp notification delivery (SendGrid, Twilio) |
| P2 | Real AI/ML recommendations engine (replace static recommendation cards) |
| P2 | Real chart data (Insights page) from field test history |
| P3 | Multi-tenant support (multiple organisations) |
| P3 | URL-based navigation (each dashboard page gets its own URL) |

### Minor issues

- Compliance page data is fully static (`src/lib/data.ts`). Framework completion % and deadlines need to come from a real backend
- Report downloads show a toast but don't download a real file
- Initiate Test modal selects a device but doesn't actually trigger a test
- The world map loads country geometry from an external CDN (`cdn.jsdelivr.net`) — consider self-hosting for offline/intranet deployments

---

*Prepared for developer handover — May 2026*
