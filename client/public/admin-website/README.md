# 🛡️ Admin Dashboard — Notes (Hinglish)

> Gym operator/manager ka control panel — members, payments, reports sab manage.

---

## 📁 Is folder ki files

| File | Kya milega |
|------|-----------|
| [1-admin-setup.md](1-admin-setup.md) | AdminLayout, role-aware Topbar, admin routes, data structure |
| [2-concepts-used.md](2-concepts-used.md) | Table + search + filter + pagination, Modal (CRUD), charts (SVG), scanner |
| [3-pages-notes.md](3-pages-notes.md) | **Page by page** — 12 admin pages |

---

## 🧭 Admin ke 12 pages

| # | Page | URL | Kya |
|---|------|-----|-----|
| 1 | AdminHome | `/admin` | Overview + charts + activity |
| 2 | Members | `/admin/members` | Member list, search, CRUD, block |
| 3 | Trainers | `/admin/trainers` | Trainer manage (edit/delete) |
| 4 | ManagePlans | `/admin/plans` | Plans edit + active toggle |
| 5 | Subscriptions | `/admin/subscriptions` | Assign/renew/cancel |
| 6 | Payments | `/admin/payments` | Transactions + refund |
| 7 | Invoices | `/admin/invoices` | Invoice list, download/email |
| 8 | Attendance | `/admin/attendance` | Aaj ke check-ins |
| 9 | ScanPage | `/admin/scan` | Live QR scanner |
| 10 | Messages | `/admin/messages` | Enquiry inbox + reply |
| 11 | Reports | `/admin/reports` | Revenue + growth charts |
| 12 | Settings | `/admin/settings` | Gym config (tabs) |

---

## 🎯 Flow

```
AppRoutes  →  AdminLayout (Sidebar + Topbar + <Outlet/>)
   →  koi admin page  →  data/admin/* se data
```

Admin, member wale **same Sidebar/Topbar components** use karta hai — bas alag
`links` aur `menuItems` props deta hai. (Isi ko "reusable component" kehte hain.)
