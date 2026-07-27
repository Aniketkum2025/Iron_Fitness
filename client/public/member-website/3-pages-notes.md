# 3️⃣ Page by Page Notes — Member Dashboard

> Har page: kya dikhta hai + concepts + data.

---

## 1. 🏠 DashboardHome (`/dashboard`)

**Kya:** Welcome banner + **days-left ring**, 4 stat cards, quick actions, recent payments, notifications, recent check-ins.

**Concepts:**
- Progress ring → SVG circle (`strokeDasharray`).
- `.slice(0,3)` → sirf pehle 3 payments/notifications dikhana.
- `.map()` → stats, quick actions, lists.
- `Link` → har section ka "View all".

**Data:** `memberProfile`, `memberSubscription`, `memberStats`, `dashboardQuickActions`, `memberPayments`, `memberNotifications`, `memberAttendance`.
**Reuse:** `StatCard`.

---

## 2. 👤 Profile (`/dashboard/profile`)

**Kya:** Avatar (camera button), badges (plan, member ID, joined), editable form.

**Concepts:**
- Bade form ka state (`form` object + `updateField`).
- Select dropdown (`genderOptions.map`).
- Save → fake success (`status = 'saved'`), `ErrorMessage` tone="success".

**Data:** `memberProfile`, `genderOptions`, `memberSubscription`.
**Reuse:** `Input`, `Button`, `ErrorMessage`.

---

## 3. 👑 MySubscription (`/dashboard/subscription`)

**Kya:** Expiry warning (agar 7 din se kam), current plan card + usage bar, included features, history table.

**Concepts:**
- Conditional warning → `daysLeft <= 7 && <banner>`.
- Usage bar → `width: ${progress}%`.
- `.find()` → `plans` mein se current plan ki features.
- `.map()` → features + history rows.
- Status badge color map (`STATUS_STYLES`).

**Data:** `memberSubscription`, `subscriptionHistory`, `plans`.

---

## 4. 💳 MyPayments (`/dashboard/payments`)

**Kya:** Summary stats (total paid, count), **search box**, payment table, invoice download button.

**Concepts:**
- `useMemo` → search filter (invoice/plan/method).
- `.reduce()` → total paid jodna.
- Method icon map (`METHOD_ICONS`).
- Empty state (conditional).

**Data:** `memberPayments`.
**Reuse:** `StatCard`.

---

## 5. 📅 MyAttendance (`/dashboard/attendance`)

**Kya:** Stat cards, **5-week heatmap**, check-in history table.

**Concepts:**
- **Nested `.map()`** → heatmap (weeks → days).
- `.map()` → stats + table rows.

**Data:** `attendanceStats`, `attendanceHeatmap`, `attendanceWeekdays`, `memberAttendance`.
**Reuse:** `StatCard`.

---

## 6. 🔲 MyQrCode (`/dashboard/qr-code`)

**Kya:** Personal check-in QR (SVG), how-it-works 3 steps, privacy note, Save/Refresh.

**Concepts:**
- `QrDisplay` component (member ID se QR).
- `.map(qrCheckinSteps)` → steps with number badge.

**Sahi behaviour:** Ye QR **gym reception pe scan** hota hai attendance ke liye — login/2FA nahi.

**Data:** `memberProfile`, `memberSubscription`, `qrCheckinSteps`.
**Reuse:** `QrDisplay`, `Button`.

---

## 7. 🔔 Notifications (`/dashboard/notifications`)

**Kya:** Header (unread count), All/Unread filter, list (read/delete per item), mark-all-read, empty states.

**Concepts:**
- List state — `.map()` (mark read), `.filter()` (delete/filter).
- Immutable updates.
- Tone color map (warning/success/info).
- 2 empty states (All khali vs Unread khali).

**Data:** `memberNotifications`, `notificationFilters`.

---

## 8. 🔑 ChangePassword (`/dashboard/change-password`)

**Kya:** Current/new/confirm fields, strength meter, live rule checklist, security tips.

**Concepts:**
- `scorePassword()` + `useMemo`.
- Validation → current bhara, new ≥ 8, new ≠ current, confirm match.
- `passwordRules.map()` → live tick/cross.

**Data:** `passwordRules`, `passwordStrengthLevels`, `passwordSecurityTips`.
**Reuse:** `Input`, `Button`, `ErrorMessage`.

---

## ✅ Member Dashboard summary

- Sab pages **DashboardLayout** ke andar (Sidebar + Topbar ek baar).
- Data `data/member/` se — pages sirf dikhate + thoda interact.
- Naye concepts: **SVG ring/heatmap/QR**, **bade form ka state**, **list add/remove/filter**, **password strength**.
- Reusable components (StatCard, Input, Button) se code chhota.
