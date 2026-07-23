# 🗂️ GymFlex — Complete MERN Folder Structure

> **Project:** GymFlex (Gym Management System)
> **Stack:** MongoDB · Express.js · React.js · Node.js (MERN)
> **Purpose:** Poore project ka final folder structure — **har file aur folder ka one-line kaam** saath mein.
> **Companion:** [MERN_Project_Roadmap.md](MERN_Project_Roadmap.md) · [MERN_Daily_Tasks.md](MERN_Daily_Tasks.md)

---

## 0) IS FILE KO KAISE PADHNA HAI

- Ye **industry-standard MERN structure** hai — ek din mein poora nahi banega, roadmap ke phases ke saath dhire-dhire banega.
- Is project mein **root khud CLIENT hai** (Vite React app root pe: `src/`, `index.html`, `vite.config.js`), aur **backend alag `server/` folder** mein hai.
- Har line ke aage `#` comment mein us file/folder ka **kaam** aur **kaunse phase** mein banega, likha hai.
- **Rule:** Ek file = ek kaam. Controller sirf logic, route sirf routing, model sirf schema. Mix mat karo.

---

## 1) TOP-LEVEL (Project Root)

```
gymflex/
├── .git/                   # 🔧 Git ka internal data (commits, branches, history) — `git init` se banta hai, chhedna nahi
├── .github/                # 🐙 GitHub config — CI/CD workflows, issue/PR templates (optional)
│   └── workflows/          # ⚙️ GitHub Actions (auto test/deploy on push) — optional
├── node_modules/           # 📦 Installed npm packages (frontend) — auto-banta hai `npm install` se, GIT MEIN NAHI
├── public/                 # 📁 Static files + ye docs (roadmap, structure) — Vite serve karta hai
├── src/                    # 🎨 React frontend ka poora code (CLIENT) — is project ka root hi client hai
├── server/                 # ⚙️ Express + Node backend (REST API) — alag folder
├── index.html              # 🌐 React app ka single HTML entry (Vite mount point)
├── vite.config.js          # ⚡ Vite config (plugins, dev server, build)
├── package.json            # 📦 Frontend dependencies + scripts (dev/build/lint)
├── package-lock.json       # 🔒 Exact package versions lock (auto-banta hai, GIT MEIN COMMIT karo)
├── .env                    # 🔑 Frontend secrets (VITE_API_URL) — GIT MEIN NAHI
├── .env.example            # 📋 Frontend env ka template (bina real secrets)
├── .gitignore              # 🚫 node_modules, .env, dist ignore
├── .oxlintrc.json          # 🧹 Linter config (code quality rules)
└── README.md               # 📖 Project intro, install steps, live link, screenshots
```

**Root `.gitignore` (kya ignore hoga):**
```
node_modules/     # installed packages (kabhi commit nahi)
.env              # secrets
.env.local
dist/             # build output
build/
*.log             # log files
.DS_Store
```

---

## 2) 🎨 CLIENT (React Frontend) — Full Tree with kaam

```
src/
├── api/
│   └── axios.js                    # Axios instance — baseURL + interceptors (token attach + auto-refresh)   [P3,6]
│
├── assets/
│   ├── images/                     # Hero, logos, backgrounds — saari static images                          [P8]
│   └── icons/                      # SVG icons                                                                [P8]
│
├── components/                     # 🔁 Reusable UI pieces (kisi bhi page mein use ho sakte hain)
│   ├── common/
│   │   ├── Button.jsx              # Reusable button (variants: primary/outline)                              [P2]
│   │   ├── Input.jsx               # Reusable form input + label + error                                      [P3]
│   │   ├── Loader.jsx              # Loading spinner (API wait ke time)                                        [P3]
│   │   ├── ErrorMessage.jsx        # Error text UI (red message box)                                          [P3]
│   │   ├── Modal.jsx               # Reusable popup/dialog (add/edit/confirm)                                  [P10]
│   │   └── Pagination.jsx          # Page number controls (prev/next)                                         [P14]
│   ├── layout/
│   │   ├── Navbar.jsx              # Public site ka top navbar + mobile menu                                  [P2,8]
│   │   ├── Footer.jsx              # Site footer (links, social, copyright)                                   [P2,8]
│   │   ├── Sidebar.jsx             # Dashboard ka left sidebar (menu links)                                   [P11,14]
│   │   └── Topbar.jsx              # Dashboard ka top bar (user, notifications, logout)                       [P11,14]
│   ├── home/
│   │   ├── Hero.jsx                # Landing hero (heading, CTA, background)                                  [P8]
│   │   ├── Features.jsx            # "Why choose us" features section                                         [P8]
│   │   ├── ProgramsGrid.jsx        # Gym programs cards grid                                                  [P8]
│   │   ├── TrainersPreview.jsx     # Home pe trainers ki jhalak                                               [P8]
│   │   ├── Testimonials.jsx        # Members ke reviews slider                                                [P8]
│   │   ├── StatsCounter.jsx        # Animated stats (members, trainers count)                                 [P8]
│   │   └── PricingPreview.jsx      # Home pe 3 plans ki preview                                               [P8]
│   ├── cards/
│   │   ├── PlanCard.jsx            # Ek membership plan ka card (price, features, subscribe)                  [P9]
│   │   ├── TrainerCard.jsx         # Ek trainer ka card (photo, specialization)                              [P9]
│   │   └── StatCard.jsx            # Admin dashboard ka ek stat box (icon + number)                          [P14]
│   └── qr/
│       ├── QrDisplay.jsx           # Member ka QR code render karta hai                                       [P13]
│       └── QrScanner.jsx           # Camera se QR scan (html5-qrcode)                                         [P13]
│
├── context/                        # 🌍 Global state (Context API — poore app mein data share)
│   ├── AuthContext.jsx             # user, login(), logout(), token — auth ka global state                   [P3,6]
│   └── ThemeContext.jsx            # Dark/light mode toggle state                                            [P3,9]
│
├── hooks/                          # 🪝 Custom reusable hooks (logic reuse)
│   ├── useAuth.js                  # AuthContext ka shortcut (const { user } = useAuth())                     [P3]
│   ├── useFetch.js                 # Data fetch + loading + error ek hook mein                                [P3]
│   └── useDebounce.js              # Search input ko delay (har keystroke pe API na chale)                    [P14]
│
├── layouts/                        # 📐 Page wrappers (Navbar/Sidebar + <Outlet/> se pages wrap)
│   ├── PublicLayout.jsx            # Navbar + Outlet + Footer (public pages ke liye)                          [P3]
│   ├── DashboardLayout.jsx         # Customer sidebar + topbar layout                                        [P11]
│   └── AdminLayout.jsx             # Admin sidebar + topbar layout                                           [P14]
│
├── pages/                          # 📄 Route pages (ek URL = ek page component)
│   ├── public/
│   │   ├── Home.jsx                # Landing page (saare home sections yahan)                                 [P8]
│   │   ├── About.jsx               # About us (story, mission, team)                                          [P8]
│   │   ├── Trainers.jsx            # Trainers listing (DB se dynamic)                                         [P9]
│   │   ├── TrainerDetail.jsx       # Ek trainer ki full detail (/trainers/:id)                                [P9]
│   │   ├── Classes.jsx             # Classes/programs listing                                                 [P9]
│   │   ├── Plans.jsx               # Membership plans/pricing page                                            [P9]
│   │   ├── Gallery.jsx             # Image gallery + lightbox                                                 [P9]
│   │   ├── Contact.jsx             # Contact form (DB save + email)                                           [P8]
│   │   └── NotFound.jsx            # 404 page (galat URL pe)                                                   [P3]
│   ├── auth/
│   │   ├── Login.jsx               # Login form                                                               [P6]
│   │   ├── Register.jsx            # Register/signup form                                                     [P6]
│   │   ├── ForgotPassword.jsx      # Email daalke reset link mangao                                           [P7]
│   │   └── ResetPassword.jsx       # Naya password set (token se)                                             [P7]
│   ├── customer/
│   │   ├── DashboardHome.jsx       # Member ka dashboard home (status, days-left, stats)                      [P11]
│   │   ├── Profile.jsx             # Profile view + edit + avatar upload                                      [P11]
│   │   ├── MySubscription.jsx      # Current plan + history                                                   [P11]
│   │   ├── MyPayments.jsx          # Payment history + invoice download                                       [P11]
│   │   ├── MyAttendance.jsx        # Check-in history table                                                  [P11]
│   │   ├── MyQrCode.jsx            # Member ka gym check-in QR                                                [P13]
│   │   ├── Notifications.jsx       # Notifications list                                                       [P11]
│   │   └── ChangePassword.jsx      # Password change form                                                     [P11]
│   └── admin/
│       ├── AdminHome.jsx           # Admin overview (total members, revenue, check-ins)                       [P14]
│       ├── Members.jsx             # Members list + search + filter + CRUD + block                            [P14]
│       ├── Trainers.jsx            # Trainers management (CRUD)                                                [P14]
│       ├── ManagePlans.jsx         # Membership plans CRUD                                                     [P10]
│       ├── Subscriptions.jsx       # Subscriptions assign/renew/cancel                                        [P14]
│       ├── Payments.jsx            # Payments list + filter + refund                                          [P14]
│       ├── Invoices.jsx            # Invoices list + download                                                 [P12]
│       ├── Attendance.jsx          # Attendance records + daily report                                        [P14]
│       ├── ScanPage.jsx            # Reception QR scan page (check-in)                                        [P13]
│       ├── Messages.jsx            # Contact/enquiry inbox                                                     [P14]
│       ├── Reports.jsx             # Revenue + member growth charts                                           [P14]
│       └── Settings.jsx            # Gym name, logo, contact settings                                         [P14]
│
├── routes/                         # 🔒 Routing + access guards
│   ├── AppRoutes.jsx               # Saare <Route> definitions ek jagah                                       [P3]
│   ├── ProtectedRoute.jsx          # Login zaroori — warna Login pe bhej do                                   [P6]
│   └── RoleRoute.jsx               # Role check (admin/customer/trainer) — warna block                        [P6]
│
├── services/                       # 📡 API call functions (component ↔ backend ka pul)
│   ├── authService.js              # register, login, refresh, logout, me                                     [P6]
│   ├── planService.js              # plans list + CRUD calls                                                  [P4,9]
│   ├── subscriptionService.js      # subscribe, renew, cancel calls                                           [P10]
│   ├── paymentService.js           # order, verify, history calls                                             [P12]
│   ├── attendanceService.js        # check-in, history calls                                                  [P13]
│   ├── userService.js              # profile, avatar, member CRUD calls                                       [P11]
│   └── adminService.js             # dashboard stats + admin calls                                            [P14]
│
├── utils/                          # 🔧 Chhote helper functions
│   ├── formatDate.js               # Date ko readable format mein badle                                       [ongoing]
│   ├── formatCurrency.js           # Amount ko ₹ (INR) format mein                                            [ongoing]
│   └── constants.js                # Roles, statuses, fixed values ek jagah                                   [ongoing]
│
├── App.jsx                         # Root component — providers + AppRoutes wrap                              [P3]
├── main.jsx                        # ReactDOM root render + Context providers mount                           [P0]
├── App.css                         # App-level styles                                                         [P0]
└── index.css                       # Tailwind directives + global CSS                                         [P0]
```

### Client folders — quick summary

| Folder | Kaam | Phase |
|--------|------|-------|
| `api/` | Axios instance + token interceptor | 3, 6 |
| `assets/` | Images + icons | 8 |
| `components/` | Reusable UI (common/layout/home/cards/qr) | 2–3 → ongoing |
| `context/` | Global state (auth, theme) | 3 |
| `hooks/` | Custom reusable logic | 3 |
| `layouts/` | Page wrappers with `<Outlet/>` | 3 |
| `pages/` | Route screens (public/auth/customer/admin) | 3 → ongoing |
| `routes/` | Protected + role-based routing | 6 |
| `services/` | API call functions | 4 → ongoing |
| `utils/` | Formatters, constants | ongoing |

---

## 3) ⚙️ SERVER (Express Backend) — Full Tree with kaam

```
server/
├── node_modules/                   # 📦 Installed npm packages (backend) — auto-banta hai, GIT MEIN NAHI       [P0]
│
├── config/
│   ├── db.js                       # MongoDB (Mongoose) connection setup                                     [P5]
│   └── cloudinary.js               # Cloudinary config (image/photo storage)                                 [P7]
│
├── controllers/                    # 🧠 Business logic (route ka asli kaam yahan hota hai)
│   ├── auth.controller.js          # register, login, refresh, logout, me, forgot/reset password             [P6]
│   ├── user.controller.js          # profile view/edit, avatar upload, admin member CRUD, block/unblock      [P11,14]
│   ├── plan.controller.js          # membership plan create/read/update/delete                               [P4,10]
│   ├── subscription.controller.js  # subscribe, renew, cancel, expiry + days-left logic                      [P10]
│   ├── payment.controller.js       # razorpay order + verify (signature), cash entry                         [P12]
│   ├── invoice.controller.js       # invoice PDF generate, download, email                                   [P12]
│   ├── attendance.controller.js    # QR check-in, validity check, history, reports                           [P13]
│   ├── trainer.controller.js       # trainer CRUD + public list                                              [P9,14]
│   ├── class.controller.js         # class/program CRUD + public list                                        [P9]
│   ├── contact.controller.js       # contact form save + admin inbox (read/reply)                            [P8,14]
│   ├── notification.controller.js  # notifications create, list, mark-read                                   [P11,15]
│   └── admin.controller.js         # dashboard stats (aggregations: members, revenue, check-ins)             [P14]
│
├── models/                         # 🗃️ Mongoose schemas (MongoDB documents ka structure)
│   ├── User.js                     # name, email, password(hash), role, phone, avatar, qrToken, status       [P5,6]
│   ├── MembershipPlan.js           # name, price, durationDays, features[], isActive                         [P5]
│   ├── Subscription.js             # user(ref), plan(ref), startDate, endDate, status                        [P5,10]
│   ├── Payment.js                  # user(ref), subscription(ref), amount, method, txnIds, status            [P5,12]
│   ├── Invoice.js                  # payment(ref), invoiceNo, total, pdfUrl                                  [P5,12]
│   ├── Attendance.js               # user(ref), checkInAt, checkOutAt                                         [P5,13]
│   ├── Trainer.js                  # user(ref), specialization, experience, bio                             [P5]
│   ├── Class.js                    # trainer(ref), name, schedule, capacity                                 [P5,9]
│   ├── ContactMessage.js           # name, email, message, isRead                                            [P5,8]
│   └── Notification.js             # user(ref), title, message, type, isRead                                [P5,15]
│
├── routes/                         # 🛣️ Endpoints (URL → middleware → controller)
│   ├── auth.routes.js              # /api/auth/*    (register, login, refresh, logout, reset)                [P6]
│   ├── user.routes.js              # /api/users/*   (profile, avatar, admin member CRUD)                     [P11,14]
│   ├── plan.routes.js              # /api/plans/*   (public read, admin write)                               [P4,10]
│   ├── subscription.routes.js      # /api/subscriptions/*  (subscribe, my, renew, cancel)                    [P10]
│   ├── payment.routes.js           # /api/payments/*  (order, verify, cash, list)                            [P12]
│   ├── invoice.routes.js           # /api/invoices/*  (generate, download, email)                            [P12]
│   ├── attendance.routes.js        # /api/attendance/*  (check-in, history, report)                          [P13]
│   ├── trainer.routes.js           # /api/trainers/*  (list, CRUD)                                           [P9,14]
│   ├── class.routes.js             # /api/classes/*   (list, CRUD)                                           [P9]
│   ├── contact.routes.js           # /api/contact/*   (submit, admin inbox)                                  [P8,14]
│   ├── notification.routes.js      # /api/notifications/*  (list, mark-read)                                 [P11,15]
│   └── admin.routes.js             # /api/admin/*     (stats, reports)                                       [P14]
│
├── middleware/                     # 🚦 Request ke beech chalne wala code
│   ├── auth.middleware.js          # protect (JWT verify → req.user) + authorize(...roles) RBAC              [P6]
│   ├── upload.middleware.js        # multer — file/image upload handle (size/type limit)                     [P7]
│   ├── validate.middleware.js      # express-validator errors ko clean response mein badle                   [P7]
│   ├── error.middleware.js         # centralized error handler + 404 notFound                                [P4]
│   └── rateLimit.middleware.js     # login/API pe rate limiting (brute-force rokna)                          [P16]
│
├── utils/                          # 🔧 Reusable helper functions
│   ├── generateTokens.js           # access + refresh JWT token banata hai                                   [P6]
│   ├── sendEmail.js                # Nodemailer wrapper (SMTP se email bheje)                                [P7]
│   ├── asyncHandler.js             # controller ke try/catch ka wrapper                                      [P4]
│   ├── ApiResponse.js              # standard success response { success, data, message }                    [P4]
│   ├── ApiError.js                 # custom error class (status + message)                                   [P4]
│   ├── generateInvoicePdf.js       # pdfkit se invoice PDF banata hai                                        [P12]
│   └── generateQrToken.js          # har member ke liye unique secure QR token                               [P13]
│
├── jobs/                           # ⏰ Scheduled tasks (node-cron se automatic chalte hain)
│   ├── expireSubscriptions.job.js  # roz — jinki endDate nikal gayi unhe "expired" mark kare                 [P15]
│   └── sendReminders.job.js        # roz — "membership 3 din mein expire" reminder email                     [P15]
│
├── validators/                     # ✅ Input validation rules (data check before controller)
│   ├── auth.validator.js           # register/login input rules                                              [P7]
│   ├── plan.validator.js           # plan create/update input rules                                          [P7]
│   └── payment.validator.js        # payment input rules                                                     [P12]
│
├── seed.js                         # 🌱 Demo data seeder (admin, plans, members insert)                       [P5]
├── index.js                        # 🚪 App entry — express app, middleware, routes, DB connect, start        [P4]
├── package.json                    # 📦 Backend dependencies + scripts (dev/start)                            [P0]
├── .env                            # 🔑 Backend secrets (DB URI, JWT, API keys) — GIT MEIN NAHI               [P4]
└── .env.example                    # 📋 Backend env ka template (bina real secrets)                           [P4]
```

### Server folders — quick summary

| Folder | Kaam | Phase |
|--------|------|-------|
| `config/` | DB + Cloudinary connection | 5, 7 |
| `models/` | Mongoose schemas | 5 |
| `controllers/` | Business logic | 4 → ongoing |
| `routes/` | Endpoints define | 4 → ongoing |
| `middleware/` | auth, upload, validation, errors, rate-limit | 4, 6, 7, 16 |
| `utils/` | tokens, email, PDF, helpers | ongoing |
| `jobs/` | cron scheduled tasks | 15 |
| `validators/` | input rules | 7 |
| `seed.js` | demo data | 5 |
| `index.js` | server entry point | 4 |

---

## 4) REQUEST KA FLOW (ek example — Login)

```
React <Login/> page
   │  authService.login(email, password)
   ▼
api/axios.js  ──POST /api/auth/login──▶  routes/auth.routes.js
   │                                          │
   │                                          ▼
   │                                   validate.middleware.js  (input check)
   │                                          │
   │                                          ▼
   │                                   controllers/auth.controller.js
   │                                          │  bcrypt.compare + generateTokens()
   │                                          ▼
   │                                   models/User.js  ◀──▶  MongoDB
   │                                          │
   ◀────── { user, accessToken } + refresh cookie ───────┘
   │
   ▼
AuthContext.login()  →  user global state  →  role ke hisaab se redirect
```

**Yaad rakho ye chain:** `route → middleware → controller → model → DB → response`. Har feature isi pattern pe banega.

---

## 5) FILE NAMING CONVENTIONS

| Type | Convention | Example |
|------|-----------|---------|
| React component/page | PascalCase | `PlanCard.jsx`, `Login.jsx` |
| React hook | camelCase, `use` prefix | `useAuth.js` |
| Backend model | PascalCase (singular) | `User.js`, `Subscription.js` |
| Backend controller | `name.controller.js` | `auth.controller.js` |
| Backend route | `name.routes.js` | `plan.routes.js` |
| Backend middleware | `name.middleware.js` | `auth.middleware.js` |
| Cron job | `name.job.js` | `sendReminders.job.js` |
| Utils/services | camelCase | `sendEmail.js`, `authService.js` |
| MongoDB collection | plural, lowercase (auto) | `users`, `membershipplans` |
| Env variables | UPPER_SNAKE_CASE | `JWT_SECRET`, `MONGO_URI` |

---

## 6) `.env` FILES (kya-kya hoga)

**server/.env.example:**
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173

# Auth
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_EXPIRY=7d

# Cloudinary (image storage)
CLOUDINARY_CLOUD_NAME=xxx
CLOUDINARY_API_KEY=xxx
CLOUDINARY_API_SECRET=xxx

# Email (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email
SMTP_PASS=your_app_password

# Razorpay (payments)
RAZORPAY_KEY_ID=xxx
RAZORPAY_KEY_SECRET=xxx
```

**.env.example (frontend — project root):**
```env
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=xxx
```

> ⚠️ **Kabhi `.env` Git mein commit mat karna.** Sirf `.env.example` (bina real secrets) commit karo.

---

## 7) BUILD ORDER (structure kis order mein banega)

| Step | Kya banega | Phase |
|------|-----------|-------|
| 1 | Root client (`src/` skeleton) + `server/` empty express | 0 |
| 2 | Client `components/`, `context/`, `layouts/`, `routes/`, `services/` | 3 |
| 3 | Server `routes/`, `controllers/`, `middleware/`, `utils/` | 4 |
| 4 | Server `config/db.js`, `models/`, `seed.js` | 5 |
| 5 | `auth.middleware.js`, `generateTokens.js`, auth routes/controllers | 6 |
| 6 | `upload.middleware.js`, `cloudinary.js`, `sendEmail.js`, `validators/` | 7 |
| 7 | Har feature ka page + service (client) + route/controller/model (server) | 8–14 |
| 8 | `jobs/` (cron) | 15 |
| 9 | Deployment configs + `README.md` + `.env.example` | 17 |

---

> 💡 **TIP:** Poora structure ek saath bhar mat do. Roadmap follow karo — jaise-jaise feature banega, uski file ka code likhte jao. Files abhi khaali (placeholder) hain, phase ke hisaab se bharo. **Empty file banana ≠ feature ready** — code roadmap ke din pe aayega.
