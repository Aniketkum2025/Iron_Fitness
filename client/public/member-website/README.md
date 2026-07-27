# 👤 Member Dashboard — Notes (Hinglish)

> Login ke baad member ko jo dikhta hai — uska poora front-end.

---

## 📁 Is folder ki files

| File | Kya milega |
|------|-----------|
| [1-dashboard-setup.md](1-dashboard-setup.md) | Dashboard ka dhaancha — Sidebar, Topbar, DashboardLayout, nested routes, data |
| [2-concepts-used.md](2-concepts-used.md) | Yahan use hue khaas concepts — progress ring, count-up, heatmap, form state, filter |
| [3-pages-notes.md](3-pages-notes.md) | **Page by page** — Dashboard, Profile, Subscription, Payments, Attendance, QR, Notifications, ChangePassword |

---

## 🧭 Member Dashboard ke 8 pages

| # | Page | URL | Kya hai |
|---|------|-----|---------|
| 1 | DashboardHome | `/dashboard` | Overview — days left ring, stats, quick actions |
| 2 | Profile | `/dashboard/profile` | Details dekho/edit karo, avatar |
| 3 | MySubscription | `/dashboard/subscription` | Current plan + history |
| 4 | MyPayments | `/dashboard/payments` | Payment history + invoice download |
| 5 | MyAttendance | `/dashboard/attendance` | Check-in log + heatmap |
| 6 | MyQrCode | `/dashboard/qr-code` | Apna check-in QR code |
| 7 | Notifications | `/dashboard/notifications` | Alerts (read/unread) |
| 8 | ChangePassword | `/dashboard/change-password` | Password change |

---

## 🎯 Ek line mein flow

```
AppRoutes  →  DashboardLayout (Sidebar + Topbar + <Outlet/>)
   →  koi member page  →  data/member/* se data
```

> **Note:** Ye ek **design/UI project** hai. Login-check abhi nahi hai — seedha
> `/dashboard` khol sakte ho. Real app mein `ProtectedRoute` lagta hai.
