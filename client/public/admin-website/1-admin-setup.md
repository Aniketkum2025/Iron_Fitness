# 1️⃣ Admin Dashboard ka Dhaancha (Setup)

---

## 🏗️ AdminLayout — member jaisa hi, bas data alag

`layouts/AdminLayout.jsx` bilkul `DashboardLayout` jaisa hai:

```jsx
<Sidebar links={adminNavLinks} roleLabel="Admin Panel" ... />
<Topbar user={adminProfile} roleLabel="Gym Manager" menuItems={ADMIN_MENU} ... />
<main><Outlet /></main>
```

**Faayda:** Sidebar aur Topbar dubara nahi banaye — wahi member wale components,
sirf props badle. Yahi **reusability** ki taakat hai.

---

## 🔧 Topbar ko "role-aware" banana

Pehle Topbar sirf member ke liye tha (links fixed the). Admin ke liye bhi chale,
isliye 2 nayi **props** add kiye:

```jsx
function Topbar({ roleLabel = 'Member', menuItems = MEMBER_MENU, ... }) { ... }
```

- `roleLabel` = naam ke niche "Member" ya "Gym Manager".
- `menuItems` = dropdown ke links (member ke alag, admin ke alag).
- **Default value** di hai (`= 'Member'`) — isliye purana member dashboard bina badle chalta raha.

> **Seekh:** jab ek component ko 2 jagah use karna ho, fixed cheezein hata ke
> **props** bana do. Default value se purana code na toote.

---

## 🔀 Admin routes (AppRoutes.jsx)

```jsx
<Route element={<AdminLayout />}>
  <Route path="/admin" element={<AdminHome />} />
  <Route path="/admin/members" element={<Members />} />
  ...12 routes...
</Route>
```

Member jaisa hi nested pattern.

---

## 🗂️ Admin data (data/admin/)

```
data/admin/
├── index.js           → sab ko re-export (chhota barrel)
├── dashboard.js       → adminProfile, adminNavLinks, adminStats,
│                         adminQuickActions, adminActivity
├── members.js         → adminMembers, memberStatusFilters
├── subscriptions.js   → adminSubscriptions, subscriptionStatusFilters
├── payments.js        → adminPayments, paymentStatusFilters
├── invoices.js        → adminInvoices
├── attendance.js      → adminAttendance, adminAttendanceStats
├── messages.js        → adminMessages
├── reports.js         → revenueByMonth, memberGrowth, planDistribution, reportSummary
└── settings.js        → gymSettings, settingsTabs, settingsToggles
```

Import (barrel se):
```jsx
import { adminMembers, adminStats } from '../../data/data.js';
```

> **Reuse:** Trainers page aur ManagePlans page **public ka hi data** use karte
> hain (`trainers`, `plans`) — alag copy nahi banai.

---

## 🆕 Naye shared components (admin ke liye bane, sab use kar sakte hain)

| Component | Kaam |
|-----------|------|
| **Modal** (`common/Modal.jsx`) | Popup — add/edit/confirm ke liye. Esc/backdrop pe band. |
| **Pagination** (`common/Pagination.jsx`) | Table ke page numbers (prev/next). |
| **QrScanner** (`qr/QrScanner.jsx`) | Reception ka live QR scanner (attendance). |

Aage → [2-concepts-used.md](2-concepts-used.md)
