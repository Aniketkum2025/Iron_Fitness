# 3️⃣ Page by Page Notes — Admin Dashboard

> Har page: kya dikhta hai + concepts + data.

---

## 1. 📊 AdminHome (`/admin`)

**Kya:** 4 KPI cards (members, revenue, check-ins, trainers), quick actions, **revenue bar chart**, membership split bars, recent activity feed.

**Concepts:**
- Bar chart → CSS height se (`.map` + `%`).
- `.reduce()` → total members.
- Activity feed → tone color map + `.map()`.

**Data:** `adminStats`, `adminQuickActions`, `revenueByMonth`, `planDistribution`, `adminActivity`.
**Reuse:** `StatCard`.

---

## 2. 👥 Members (`/admin/members`) — SABSE IMPORTANT

**Kya:** Status filter, search, table (avatar+name+plan+status), pagination, **Add/Edit modal**, block/delete.

**Concepts (sab ek jagah):**
- `useState` × kai → members, query, status, page, modal, editing, form.
- `useMemo` → filter + search.
- `.slice()` → pagination.
- Modal → CRUD (create/update/delete).
- `.map()` (update), `.filter()` (delete).

**Data:** `adminMembers`, `memberStatusFilters`, `plans`.
**Reuse:** `Input`, `Button`, `Modal`, `Pagination`.

---

## 3. 🪪 Trainers (`/admin/trainers`)

**Kya:** Trainer cards grid, edit + delete-confirm modal, add button.

**Concepts:** `.filter()` (delete), confirm modal (`size="sm"`), `useState` list.

**Data:** `trainers` (public wala reuse).
**Reuse:** `Modal`, `Button`.

---

## 4. 👑 ManagePlans (`/admin/plans`)

**Kya:** 3 plan cards, **active/hidden toggle**, edit-pricing modal (name, price, days).

**Concepts:** toggle switch, `.map()` (update plan), Modal form, `Number()` (text → number).

**Data:** `plans` (reuse).
**Reuse:** `Modal`, `Input`, `Button`.

---

## 5. 📋 Subscriptions (`/admin/subscriptions`)

**Kya:** Status filter, table (member, plan, period, amount, status), renew/cancel buttons.

**Concepts:** `useMemo` filter, `.map()` (renew/cancel status update), status color map.

**Data:** `adminSubscriptions`, `subscriptionStatusFilters`.

---

## 6. 💳 Payments (`/admin/payments`)

**Kya:** Summary cards (collected, pending), filter, search, table, refund button.

**Concepts:** `.reduce()` (total), `.filter()` (search+status), `.map()` (refund), conditional refund button.

**Data:** `adminPayments`, `paymentStatusFilters`.
**Reuse:** `StatCard`.

---

## 7. 🧾 Invoices (`/admin/invoices`)

**Kya:** Search, table (invoice no, member, amount, status), download + email buttons.

**Concepts:** `useMemo` search, status color map, `.map()` rows.

**Data:** `adminInvoices`.

---

## 8. 📅 Attendance (`/admin/attendance`)

**Kya:** Stat cards (today, currently-in, peak), scan CTA, today's check-in table ("In Gym"/"Left").

**Concepts:** `.map()`, status badge with live dot (conditional).

**Data:** `adminAttendance`, `adminAttendanceStats`.
**Reuse:** `StatCard`.

---

## 9. 📷 ScanPage (`/admin/scan`)

**Kya:** Live QR scanner (left), last check-in result (right), session log.

**Concepts:**
- `QrScanner` component + `requestAnimationFrame` animation.
- `useCallback` → scan handler.
- On scan → result card + log mein add.
- Rotate through mock members (`scanIndex % pool.length`).

**Data:** `adminAttendance` (mock scan pool).
**Reuse:** `QrScanner`, `Button`.

> **Sahi behaviour:** attendance check-in scanner — login/2FA nahi.

---

## 10. 📨 Messages (`/admin/messages`)

**Kya:** Inbox list (left) + selected message detail (right), reply box, delete.

**Concepts:**
- Master-detail (`activeId` + `.find()`).
- Click → mark read (`.map()`).
- Delete (`.filter()`).
- Reply textarea (controlled), send disabled jab khali.

**Data:** `adminMessages`.
**Reuse:** `Button`.

---

## 11. 📈 Reports (`/admin/reports`)

**Kya:** Summary cards, **revenue bar chart**, **member-growth SVG line chart**, plan distribution.

**Concepts:**
- Bar chart (CSS height).
- Line chart (SVG `path` — `buildLine()` helper `x,y` calculate karke path banata hai).
- `.reduce()` totals, `%` widths.

**Data:** `reportSummary`, `revenueByMonth`, `memberGrowth`, `planDistribution`.
**Reuse:** `StatCard`.

---

## 12. ⚙️ Settings (`/admin/settings`)

**Kya:** 4 tabs (General / Notifications / Billing / Security), gym form, toggles, security rows.

**Concepts:**
- `useState` → active tab; tab ke hisaab se content (conditional).
- Form state (General).
- Toggles (`.map()` update).

**Data:** `gymSettings`, `settingsTabs`, `settingsToggles`.
**Reuse:** `Input`, `Button`, `ErrorMessage`.

---

## ✅ Admin Dashboard summary

- **Tables** har jagah → filter (`useMemo`) + search + pagination (`slice`).
- **Modal** → add/edit/confirm (CRUD).
- **Charts** → bina library, SVG + CSS.
- **Scanner** → attendance check-in.
- Data `data/admin/` se; Trainers/Plans public data reuse.
- Sab kuch `useState` + `.map()` + `.filter()` + conditional ka combination.

---

## 🎓 Poore project ka nichod (teeno sections)

| Kaam | React ka tarika |
|------|-----------------|
| Data dikhana | `.map()` list → cards/rows |
| Cheez badalna | `useState` + `setX` |
| Search/filter | `useMemo` + `.filter()` |
| Dikhana/chupana | condition (`&&`, `? :`) |
| Form | controlled input + `useState` object |
| Page pe load/scroll/key | `useEffect` |
| Alag pages | `react-router-dom` (Route, Link, Outlet, useParams) |
| Repeat na karna | reusable components + `data/` folder |
| Icons/charts | inline SVG (no library) |

**Bas yahi 9 cheezein baar-baar — poora front-end inhi se bana hai.** 💪
