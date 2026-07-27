# 1️⃣ Member Dashboard ka Dhaancha (Setup)

> Yahan koi naya package nahi — wahi React + Router + Tailwind. Bas **layout**
> alag hai (sidebar wala).

---

## 🏗️ Dashboard 3 hisso se banta hai

```
┌─────────────────────────────────────────┐
│  Topbar (title, bell, user menu)         │  ← upar
├──────────┬──────────────────────────────┤
│          │                               │
│ Sidebar  │   <Outlet/>  (asli page)      │
│ (menu)   │                               │
│          │                               │
└──────────┴──────────────────────────────┘
   left                content
```

1. **Sidebar** (`components/layout/Sidebar.jsx`) — left menu.
2. **Topbar** (`components/layout/Topbar.jsx`) — upar bar.
3. **DashboardLayout** (`layouts/DashboardLayout.jsx`) — dono ko jodता hai + `<Outlet/>`.

---

## 🧩 Sidebar.jsx

**Kya:** Logo, "Member Area" label, 8 menu links, "Back to Website".

**Concepts:**
- `.map(links)` → menu items banate hain.
- `NavLink` + `end` → current page orange highlight.
- Mobile pe **drawer** — `isOpen` prop se andar/bahar slide (`translate-x`).
- Backdrop (kaali transparent layer) click pe band.

**Reusable:** Ye component **admin bhi use karta hai** — sirf `links` aur `roleLabel` props alag dete hain.

```jsx
<Sidebar links={memberNavLinks} roleLabel="Member Area" isOpen={open} onClose={close} />
```

---

## 🧩 Topbar.jsx

**Kya:** Hamburger (mobile), page title + subtitle, notification bell (unread badge), user avatar dropdown.

**Concepts:**
- `useState` → `menuOpen` (dropdown khula ya nahi).
- Badge → `unreadCount > 0 && <span>`.
- Dropdown items `.map(menuItems)` — **props se aate hain** (member ke alag, admin ke alag).

```jsx
<Topbar title="Dashboard" user={memberProfile} unreadCount={2} menuItems={MEMBER_MENU} />
```

---

## 🧩 DashboardLayout.jsx

**Kya:** Sab jodता hai. Route ke hisaab se title set karta hai.

**Concepts:**
- `useState` → `sidebarOpen` (mobile).
- `useLocation()` → abhi ka URL → us page ka title (`PAGE_META` object se).
- `.filter()` → unread notifications ginana.
- `<Outlet/>` → yahan asli page (DashboardHome/Profile/...) aata hai.

```jsx
const meta = PAGE_META[pathname];          // route → title
const unreadCount = memberNotifications.filter(n => !n.read).length;
```

---

## 🔀 Routes kaise nested hain (AppRoutes.jsx)

```jsx
<Route element={<DashboardLayout />}>
  <Route path="/dashboard" element={<DashboardHome />} />
  <Route path="/dashboard/profile" element={<Profile />} />
  ...
</Route>
```

- Bahar wala `Route` = layout (Sidebar+Topbar).
- Andar wale = pages jo `<Outlet/>` mein aate hain.
- Matlab Sidebar/Topbar sirf ek baar bante hain, page badalta rehta hai.

---

## 🗂️ Member ka data kahan (data/member/)

```
data/member/
├── profile.js         → memberProfile, genderOptions
├── subscription.js    → memberSubscription, subscriptionHistory
├── payments.js        → memberPayments
├── attendance.js      → memberAttendance, attendanceStats, attendanceHeatmap, attendanceWeekdays
├── notifications.js   → memberNotifications, notificationFilters
└── dashboard.js       → memberStats, dashboardQuickActions, qrCheckinSteps,
                          passwordSecurityTips, memberNavLinks
```

Sab `data/data.js` (barrel) se export hote hain, isliye import aise:
```jsx
import { memberProfile, memberStats } from '../../data/data.js';
```

Aage → [2-concepts-used.md](2-concepts-used.md)
