# 🚀 PROJECT: LINK
### Multi-Role Hotel Management System (Frontend Demo — Updated Plan)

---

# 🎯 OBJECTIVE

Build a **frontend-only demo system** using:

- Existing ShadCN components:
  - `login-04`
  - `dashboard-01`

We will:
- Use them as the base UI
- Modify styling ONLY (no redesign)
- Add system logic (multi-role flow)
- Use mock data (no backend)

---

# 🎨 DESIGN RULES (UPDATED)

## Colors (STRICT)

- White → Main background
- Accent → `#05ff83`
- Text → keep default (DO NOT change font styles)

---

## Usage

- Buttons → `#05ff83`
- Active states → `#05ff83`
- Borders / highlights → `#05ff83`
- Background → white

⚠️ Do NOT change:
- Typography
- Spacing system
- Layout structure

---

# 🧠 SYSTEM FLOW

## STEP 1 — ADMIN ENTRY (FIRST SCREEN)

Use:
👉 `login-04` component (as-is)

### Behavior

This is NOT a normal login.

It is:
👉 **System initializer**

### Demo Credentials

- Username: `admin`
- Password: `123`

### After success:

```ts
isSystemInitialized = true

STEP 2 — PORTAL SELECTION

Create a new page:
👉 PortalSelect.tsx

UI Layout

Use:

ShadCN Card
Grid layout
Portals

Display 4 options:

Housekeeping
Front Desk
Management
Admin
Each card:
Title
Small description
Placeholder image
Button: “Enter”


Navigation

Each portal routes to:

/login/:role


STEP 3 — ROLE LOGIN

Reuse:
👉 login-04

Logic
Role	Username	Password
Admin	admin	123
Housekeeping	housekeeping	123
Front Desk	frontdesk	123
Management	management	123


After login

Redirect to:

/dashboard/:role
STEP 4 — DASHBOARD

Use:
👉 dashboard-01 (DO NOT rebuild)

Behavior

Change content dynamically based on role.

ROLE CONTENT
ADMIN
System overview cards
Users (mock list)
Status
HOUSEKEEPING
Cleaning tasks
Room status
Checklist UI
FRONT DESK
Check-in / check-out panel
Guest list (mock)
MANAGEMENT
Reports cards
Statistics blocks


ROLE CONTENT
ADMIN
System overview cards
Users (mock list)
Status
HOUSEKEEPING
Cleaning tasks
Room status
Checklist UI
FRONT DESK
Check-in / check-out panel
Guest list (mock)
MANAGEMENT
Reports cards
Statistics blocks


data.ts
export const users = [
  { username: "admin", role: "admin", password: "123" },
  { username: "housekeeping", role: "housekeeping", password: "123" },
  { username: "frontdesk", role: "frontdesk", password: "123" },
  { username: "management", role: "management", password: "123" }
];
mockAuth.ts
export const login = (username: string, password: string) => {
  if (password !== "123") return null;

  return {
    username,
    role: username
  };
};


⚙️ STATE MANAGEMENT

Use React state:

isSystemInitialized
currentUser
currentRole
🎯 UI RULES
Use ONLY ShadCN components
No custom raw HTML unless necessary
Use Button variants
Use Cards for layout
Keep spacing clean


🖼️ IMAGES

Use placeholders ONLY:

🚫 RESTRICTIONS
NO backend
NO API calls
NO database
NO real auth
🧪 EXPECTED FLOW
App starts → Admin login
Admin logs in
Portal selection appears
Select role
Role login
Dashboard loads

🏁 FINAL GOAL

A clean working demo that shows:

Multi-role system
Dashboard usage
Controlled UI using ShadCN
Expandable structure

🔥 FUTURE (NOT NOW)
Laravel backend
PostgreSQL / Supabase
Real authentication
Electron desktop version

    NB: what we have in those sample we have do not delete them use them all for trasmorming them all into our hotel system. 