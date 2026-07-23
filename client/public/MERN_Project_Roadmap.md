# 🏋️ GymFlex — MERN Stack Learning + Development Roadmap

> **Project:** GymFlex (Gym Management System)
> **Stack:** MongoDB · Express.js · React.js · Node.js (MERN)
> **Developer:** Aniket (Front-end → Full-stack MERN)
> **Roadmap banaya:** 18-July-2026 (Saturday)
> **Start:** 18-Jul-2026 · **End (target):** 14-Nov-2026 (~17 weeks / ~4 months)
> **Daily time:** 3 ghante raat ko (9:00 PM – 12:00 AM)
> **Approach:** *Learn while building* — pehle sab kuch seekhna nahi, project banate-banate seekhna.

---

## 0) IS FILE KO KAISE USE KARNA HAI (PEHLE YE PADHO)

- Ye file tumhari **single source of truth** hai. Roz raat 9 baje isko kholo, aaj ki date dekho, us din ka task karo, aur checkbox `[ ]` ko `[x]` kar do jab ho jaye.
- **Assumption:** Tum hafte mein **6 din** kaam karoge (Sunday = REST + revision), roz **3 ghante**.
- Har din 3 blocks mein bata hua hai:
  - 🎯 **Learning Goals** — aaj kya seekhna hai (theory).
  - 🛠️ **Practical Implementation** — aaj project mein kya banana/likhna hai.
  - 📝 **Homework** — agle din se pehle khud practice karne ke liye (optional par recommended).
- Har week ke end mein ek **Milestone / Checkpoint** hai. Jab tak wo achieve na ho, aage mat badho.
- **Jab atko:** pehle 20 min khud try karo → phir Google/MDN/docs → phir AI. Answer copy mat karna, **samajh ke likhna**. Warna backend logic kabhi nahi aayega.
- Roz kaam ke end mein **Git commit + push** karna. GitHub ke green boxes = discipline ka proof + free backup.

> ⚠️ **Golden Rule:** Ek din miss ho gaya to panic mat karna. Task ko agle din shift kar do, poora plan 1-2 din khisak jayega — koi baat nahi. **Consistency > Speed.**

---

## 1) 3-HOUR NIGHTLY ROUTINE (roz ka flow)

| Time | Kaam | Kyun |
|------|------|------|
| 9:00 – 9:20 PM | Kal ka note revise + aaj ka task padho | Context wapas load |
| 9:20 – 9:50 PM | 🎯 Concept seekho (docs/1 video) | Naya topic clear |
| 9:50 – 11:40 PM | 🛠️ Code karo (khud likho, copy nahi) | Real skill yahi banti hai |
| 11:40 – 12:00 AM | 📝 Daily log + Git commit + push | Backup + revision + discipline |

---

## 2) FINAL PROJECT SCOPE (MERN version — kuch bhi miss nahi)

**PUBLIC WEBSITE (bina login):** Home/Landing (hero, animation, CTA), About, Trainers, Classes/Programs, Gallery, Membership Plans/Pricing, Blog (optional), Contact (form → MongoDB + email), Fully responsive + Dark mode.

**AUTH SYSTEM:** Register, Login, Logout, Forgot/Reset password (email link), Email verification, Roles (Admin / Trainer / Customer), JWT **access + refresh token**, secure sessions.

**CUSTOMER DASHBOARD:** Profile edit + photo upload, Membership/Subscription status (active/expired + days left), Payment history + Invoice download (PDF), Mera QR code, Attendance history, Notifications.

**ADMIN DASHBOARD:** Overview stats (members, active subs, revenue, aaj ke check-ins), Members CRUD + search/filter + block/unblock, Trainers CRUD, Plans CRUD, Subscriptions manage, Payments/Invoices + refund mark, QR scan attendance, Contact messages inbox, Reports + charts, Settings.

**PAYMENTS:** Razorpay (India) test mode, Cash/manual entry (admin), Auto invoice PDF + email, Subscription auto-expire (cron).

**QR CODE:** Har member ka unique secure QR token → scan → attendance mark + membership validity check.

**REST API:** Poora backend REST API hi hai (MERN mein frontend/backend alag). JWT auth, JSON responses, proper status codes, Postman documentation.

**EXTRA (sellable/professional):** RBAC, validation everywhere, error handling, seed/demo data, `.env.example`, README, clean code, Git history, live demo link.

---

## 3) MERN kya hai + kyun (Laravel se difference)

| Cheez | Laravel (purana plan) | MERN (naya plan) |
|-------|----------------------|------------------|
| Language | PHP | **JavaScript** (frontend + backend dono) |
| Database | MySQL (SQL, tables) | **MongoDB** (NoSQL, documents/JSON) |
| Backend | Laravel framework | **Node.js + Express.js** |
| Frontend | Blade + Alpine | **React.js (SPA)** |
| ORM | Eloquent | **Mongoose** |
| Auth | Breeze / Sanctum | **JWT + Refresh tokens (khud banana)** |
| Architecture | Monolith (ek app) | **Decoupled** — React app + REST API alag |

**MERN ka fayda:** Ek hi language (JS) puri stack mein. React tumhe already aata hai (basic) — us par build karenge. Industry mein MERN developer ki demand high hai.

---

## 4) TOOLS / SOFTWARE (Phase 0 mein install)

- [ ] **Node.js LTS (v20+)** + npm — backend + frontend dono chalega
- [ ] **MongoDB** — local (MongoDB Community Server + Compass) YA **MongoDB Atlas** (free cloud — recommended)
- [ ] **MongoDB Compass** — database GUI (tables/documents dekhne ke liye)
- [ ] **VS Code** + Extensions:
  - ES7+ React/Redux snippets
  - Prettier + ESLint
  - Thunder Client (ya Postman) — API testing
  - GitLens
  - Tailwind CSS IntelliSense
  - DotENV
- [ ] **Postman** ya **Thunder Client** — REST API test
- [ ] **Git + GitHub account** — version control (MUST)
- [ ] **Vite** — React app fast bundler (`npm create vite@latest`)
- [ ] **Cloudinary account** (free) — image/photo storage
- [ ] **Razorpay test account** — payments
- [ ] **Gmail App Password / Mailtrap** — email testing
- [ ] **Figma** + **dbdiagram.io** — design + schema diagram (free)

---

## 5) MASTER SKILL LIST (poore roadmap mein cover hoga)

**JavaScript (base — strong karna hai):** `let/const`, arrow functions, template literals, destructuring, spread/rest, array methods (`map/filter/reduce/find`), objects, JSON, **Promises, async/await, fetch**, ES modules (`import/export`), `try/catch`, optional chaining.

**React:** Components (functional), JSX, props, state, `useState`, `useEffect`, `useContext`, `useRef`, custom hooks, conditional rendering, lists + keys, forms (controlled), **React Router (v6)**, **Context API** (global state), Axios (API calls), protected routes, environment variables.

**Node.js:** Runtime concept, modules (CommonJS + ESM), npm, `process.env`, file system basics, event loop idea, nodemon.

**Express.js:** Routing, middleware, `req`/`res`, route params + query, `express.json()`, controllers, routers, error-handling middleware, CORS, status codes, REST conventions.

**MongoDB + Mongoose:** Documents/collections, CRUD, `ObjectId`, schemas, models, validation, relationships (`ref` + `populate`), indexes, aggregation basics, `.env` connection string.

**Backend concepts:** REST API design, **JWT access + refresh token**, `bcrypt` password hashing, **RBAC (role-based access control)**, file uploads (`multer`), image storage (Cloudinary), email (Nodemailer), **pagination + search + filter**, validation (express-validator / Zod), centralized error handling, security (helmet, rate-limit, CORS, input sanitization), env secrets.

**Tools:** Git branching workflow, Postman collections, deployment (Vercel/Netlify + Render/Railway + MongoDB Atlas).

---

# 📅 PHASE-WISE DAY-BY-DAY PLAN (actual dates ke saath)

> Format har din: **🎯 Learn · 🛠️ Build · 📝 Homework**. Sunday = revision/rest.

---

## 🟢 PHASE 0 — SETUP & FOUNDATION
**Dates:** Sat 18-Jul → Sun 19-Jul-2026 · **Goal:** Machine ready, MERN skeleton chal jaye, Git set ho.

### [ ] Sat 18-Jul-2026 — Environment Setup
- 🎯 **Learn:** Node.js kya hai (JS ko browser ke bahar chalata hai), npm kya hai, MongoDB Atlas ka concept (cloud database).
- 🛠️ **Build:**
  - Node.js LTS install karo → verify: `node -v`, `npm -v`.
  - MongoDB Atlas pe free cluster banao (ya local MongoDB + Compass). Connection string copy karo.
  - Git config: `git config --global user.name` + `user.email`. GitHub pe **`gymflex`** repo banao (private/public).
  - VS Code extensions install karo (upar list).
- 📝 **Homework:** MongoDB Compass se Atlas cluster connect karke ek test database banao. `git`, `node`, `npm` versions ek note mein likho.

### [ ] Sun 19-Jul-2026 — Project Skeleton + Architecture samajhna
- 🎯 **Learn:** MERN architecture — React frontend (`client/`) ↔ HTTP/JSON ↔ Express API (`server/`) ↔ MongoDB. Monorepo folder structure.
- 🛠️ **Build:**
  - Root folder `gymflex/` banao. Andar do folder: `client/` aur `server/`.
  - `client/`: `npm create vite@latest client -- --template react` → `npm install` → `npm run dev` (React welcome dikhe).
  - `server/`: `npm init -y`, install `express`, ek `index.js` mein basic Express server jo `"GymFlex API running"` return kare (`node index.js`).
  - Root mein `.gitignore` (node_modules, .env), `README.md`. First commit + push.
- 📝 **Homework:** Ek diagram (kaagaz/Figma) banao: React ↔ Express ↔ MongoDB ka flow. README mein 4-line project intro likho.

> ✅ **MILESTONE 0:** GitHub pe `gymflex` repo, React + Express dono alag-alag chal rahe, MongoDB connected.

---

## 🟢 PHASE 1 — JAVASCRIPT REVISION (MERN ki neev)
**Week 1 · Mon 20-Jul → Sat 25-Jul-2026** · **Goal:** Modern JS (ES6+) comfortable — bina iske React/Node struggle karega.

> **Kyun:** MERN poori JavaScript pe khadi hai. Ek din JS pe invest = poore project mein smooth. Ye Laravel plan ke "PHP OOP" ka replacement hai.

### [ ] Mon 20-Jul — JS Basics Refresh
- 🎯 **Learn:** `let` vs `const` vs `var`, data types, template literals, arrow functions, `==` vs `===`.
- 🛠️ **Build:** Ek `js-practice/` folder mein 5 chhote scripts: variables, string interpolation, arrow function conversion. `node file.js` se run karo.
- 📝 **Homework:** 5 normal functions ko arrow functions mein convert karo.

### [ ] Tue 21-Jul — Arrays & Objects (MERN mein rozana use)
- 🎯 **Learn:** Array methods — `map`, `filter`, `find`, `reduce`, `forEach`, `some/every`. Object create/access, nested objects.
- 🛠️ **Build:** Ek `members` array of objects banao (name, plan, active). `map` se naam nikalo, `filter` se active members, `reduce` se total revenue.
- 📝 **Homework:** Ek array of numbers pe `map/filter/reduce` ke 3 examples likho.

### [ ] Wed 22-Jul — Destructuring, Spread/Rest, Optional Chaining
- 🎯 **Learn:** Object/array destructuring, spread (`...`), rest params, `?.` optional chaining, default params. (React props isi pe chalte hain.)
- 🛠️ **Build:** Ek user object se `const { name, email } = user` nikalo. Do arrays merge karo spread se. Nested object safely access karo `?.` se.
- 📝 **Homework:** Ek function banao jo rest params se unlimited numbers ka sum kare.

### [ ] Thu 23-Jul — Promises & Async/Await (SABSE IMPORTANT)
- 🎯 **Learn:** Synchronous vs asynchronous, callbacks, Promises (`then/catch`), `async/await`, `try/catch`. (Har API call, har DB query yahi hai.)
- 🛠️ **Build:** Ek fake async function (`setTimeout` promise) banao. `async/await` + `try/catch` se result print karo.
- 📝 **Homework:** Promise vs async-await ka difference apne words mein likho (interview question hai).

### [ ] Fri 24-Jul — Fetch API + JSON + ES Modules
- 🎯 **Learn:** `fetch()`, JSON parse/stringify, HTTP methods (GET/POST/PUT/DELETE) idea, `import/export` (ES modules).
- 🛠️ **Build:** Free public API (jaise `jsonplaceholder`) se `fetch` + `async/await` se data laakar console pe print karo. Do files banao aur `import/export` se connect karo.
- 📝 **Homework:** `map/filter` fetch ke result pe apply karke sirf specific fields print karo.

### [ ] Sat 25-Jul — JS Mini Challenge + Consolidation
- 🎯 **Learn:** `this` basics, higher-order functions, ternary, short-circuit (`&&`, `||`, `??`).
- 🛠️ **Build:** Ek chhota "Member Manager" console script — array mein member add/remove/list/filter-active (sirf functions + arrays, koi UI nahi). Puri JS revision isme lag jayegi.
- 📝 **Homework:** Week 1 ke saare concepts ka 1-page cheat sheet banao.

### [ ] Sun 26-Jul — 🔁 REVISION
- Week 1 notes revise. `map/filter/reduce` + `async/await` dubara likho bina dekhe. Confusing cheezein list karo.

> ✅ **MILESTONE 1:** Modern JS comfortable — array methods aur async/await bina Google ke likh sako.

---

## 🟢 PHASE 2 — REACT CORE
**Week 2 · Mon 27-Jul → Sat 1-Aug-2026** · **Goal:** React ki foundation pakki — components, props, state, hooks.

> **Kyun:** Tumhe basic React aata hai. Yahan usko solid karenge taaki poori public website + dashboards React mein ban sakein.

### [ ] Mon 27-Jul — Components & JSX
- 🎯 **Learn:** Functional components, JSX rules (ek parent, `className`, `{}` expressions), component export/import.
- 🛠️ **Build:** `client/src/components/` mein `Navbar`, `Footer`, `Button` components banao. `App.jsx` mein render karo.
- 📝 **Homework:** Ek `Card` component banao jo gym program dikhaye (hardcoded).

### [ ] Tue 28-Jul — Props (data pass karna)
- 🎯 **Learn:** Props kya hai, destructuring props, children prop, prop types idea.
- 🛠️ **Build:** `Card` ko reusable banao — `title`, `description`, `image` props se. `App` se 3 alag cards render karo (`.map` se array of programs).
- 📝 **Homework:** Ek `TrainerCard` props se banao (name, specialization, photo).

### [ ] Wed 29-Jul — State & useState
- 🎯 **Learn:** `useState` hook, state update, re-render concept, event handling (`onClick`, `onChange`).
- 🛠️ **Build:** Ek counter + ek toggle (dark/light text). Ek controlled input jo type karte hi live dikhaye.
- 📝 **Homework:** Ek "like button" banao jo count badhaye.

### [ ] Thu 30-Jul — Lists, Keys & Conditional Rendering
- 🎯 **Learn:** `.map()` se list render, `key` prop kyun zaroori, conditional rendering (`&&`, ternary).
- 🛠️ **Build:** Ek array of membership plans render karo cards mein. "No plans" message conditionally dikhao.
- 📝 **Homework:** Ek filter button banao jo sirf "active" plans dikhaye.

### [ ] Fri 31-Jul — useEffect (side effects)
- 🎯 **Learn:** `useEffect` hook, dependency array, mount/update/cleanup, kab chalta hai.
- 🛠️ **Build:** `useEffect` se `fetch` (public API) → data state mein save → list render. Loading state dikhao.
- 📝 **Homework:** `useEffect` ka dependency array `[]` vs `[value]` vs koi array nahi — teeno ka difference note karo.

### [ ] Sat 1-Aug — Forms + Controlled Components
- 🎯 **Learn:** Controlled inputs, form submit handle, multiple inputs ek state object mein.
- 🛠️ **Build:** Ek "Contact form" UI (name, email, message) — state mein store, submit pe console log + form reset.
- 📝 **Homework:** Form mein basic validation (empty check) add karo.

### [ ] Sun 2-Aug — 🔁 REVISION
- React core revise. Ek chhota "Todo app" (add/delete/toggle) khud banao bina tutorial dekhe — proof ki hooks samajh aa gaye.

> ✅ **MILESTONE 2:** React se components + hooks + forms + API fetch comfortably kar sako.

---

## 🟢 PHASE 3 — REACT ADVANCED (Routing + Context + Structure)
**Week 3 · Mon 3-Aug → Sat 8-Aug-2026** · **Goal:** Multi-page React app + global state + clean structure.

### [ ] Mon 3-Aug — React Router v6
- 🎯 **Learn:** `react-router-dom`, `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `useNavigate`, `useParams`.
- 🛠️ **Build:** Install `react-router-dom`. Routes setup: `/`, `/about`, `/trainers`, `/plans`, `/contact` (abhi dummy pages). Navbar links working.
- 📝 **Homework:** Ek dynamic route `/trainers/:id` banao jo `useParams` se id dikhaye.

### [ ] Tue 4-Aug — Nested Routes + Layouts
- 🎯 **Learn:** Layout routes, `Outlet`, 404 page, `index` route.
- 🛠️ **Build:** Ek `PublicLayout` (Navbar + `Outlet` + Footer) banao. Saare public pages usme wrap. 404 "Not Found" page add karo.
- 📝 **Homework:** Ek `DashboardLayout` skeleton (sidebar + outlet) bana ke rakho — baad mein kaam aayega.

### [ ] Wed 5-Aug — Context API (Global State)
- 🎯 **Learn:** Prop drilling problem, `createContext`, `useContext`, Provider, custom hook (`useAuth`).
- 🛠️ **Build:** `AuthContext` banao — `user`, `login()`, `logout()` (abhi dummy/localStorage). `main.jsx` mein Provider wrap.
- 📝 **Homework:** Ek `ThemeContext` (dark/light) banao aur Navbar mein toggle karke dikhao.

### [ ] Thu 6-Aug — Axios + API Layer
- 🎯 **Learn:** Axios vs fetch, base instance banana, interceptors ka idea (baad mein token ke liye), env variables (`VITE_API_URL`).
- 🛠️ **Build:** `src/api/axios.js` mein Axios instance (baseURL from `.env`). Ek `src/services/` folder plan karo (auth, plans, etc.).
- 📝 **Homework:** `.env` file mein `VITE_API_URL=http://localhost:5000/api` set karo.

### [ ] Fri 7-Aug — Custom Hooks + Reusable Components
- 🎯 **Learn:** Custom hooks (`useFetch`), component composition, loading/error UI patterns.
- 🛠️ **Build:** Ek `useFetch` custom hook banao. Reusable `Loader`, `ErrorMessage`, `Input`, `Button` components banao (dashboards mein reuse honge).
- 📝 **Homework:** `useFetch` ko public API pe test karo.

### [ ] Sat 8-Aug — Frontend Folder Structure Finalize
- 🎯 **Learn:** Scalable React structure — `components/`, `pages/`, `layouts/`, `context/`, `services/`, `hooks/`, `utils/`, `assets/`.
- 🛠️ **Build:** `client/src/` ko is structure mein reorganize karo. Tailwind CSS install + configure karo (`npm install -D tailwindcss postcss autoprefixer`). Ek test styled page.
- 📝 **Homework:** Structure ka screenshot README mein daalo.

### [ ] Sun 9-Aug — 🔁 REVISION + Checkpoint
- Router + Context revise. Poora `client/` commit karo. Frontend skeleton ready hona chahiye.

> ✅ **MILESTONE 3:** Multi-page React app with routing, global auth context, Axios layer, Tailwind, clean folder structure.

---

## 🟢 PHASE 4 — NODE.js + EXPRESS.js (Backend ki neev)
**Week 4 · Mon 10-Aug → Sat 15-Aug-2026** · **Goal:** REST API banana aa jaye — routing, middleware, controllers.

> **Kyun:** Ab tak frontend. Yahan se **backend** — data ka asli logic. Ye MERN ka "M-E-N" part hai.

### [ ] Mon 10-Aug — Node.js Fundamentals
- 🎯 **Learn:** Node runtime, modules (`require` vs `import`), `package.json`, npm scripts, `process.env`, event loop ka basic idea.
- 🛠️ **Build:** `server/` mein ES modules enable (`"type":"module"`). `nodemon` install (`npm i -D nodemon`), `npm run dev` script. Ek utility module banao aur import karke chalao.
- 📝 **Homework:** Node aur browser JavaScript mein 3 difference note karo.

### [ ] Tue 11-Aug — Express Basics + First Routes
- 🎯 **Learn:** Express app, `app.get/post/put/delete`, `req`/`res`, `res.json()`, status codes, `express.json()` middleware.
- 🛠️ **Build:** `server/index.js` — Express server (port 5000). Routes: `GET /api/health`, `GET /api/plans` (hardcoded array return). Postman/Thunder se test.
- 📝 **Homework:** Ek `POST /api/echo` banao jo body wapas JSON mein bheje.

### [ ] Wed 12-Aug — Middleware + CORS + Project Structure
- 🎯 **Learn:** Middleware kya hai (request ke beech ka code), `next()`, built-in vs custom, **CORS** (React se API call ke liye zaroori), logger middleware.
- 🛠️ **Build:** `cors` install + enable. Ek custom logger middleware (method + url print). Backend folder structure: `routes/`, `controllers/`, `models/`, `middleware/`, `config/`, `utils/`.
- 📝 **Homework:** React (`useFetch`) se `GET /api/plans` call karke UI mein dikhao — **pehla frontend↔backend connection!**

### [ ] Thu 13-Aug — Routers + Controllers (clean code)
- 🎯 **Learn:** `express.Router()`, controller functions alag, route params (`/:id`), query params (`?search=`).
- 🛠️ **Build:** `routes/plan.routes.js` + `controllers/plan.controller.js` mein plans logic shift karo. `index.js` clean rakho (`app.use('/api/plans', planRoutes)`).
- 📝 **Homework:** `GET /api/plans/:id` banao jo id se ek plan return kare.

### [ ] Fri 14-Aug — Error Handling + Env Config
- 🎯 **Learn:** `try/catch` in controllers, centralized **error-handling middleware**, `dotenv`, HTTP status codes (200/201/400/401/403/404/500).
- 🛠️ **Build:** `dotenv` setup (`.env` + `.env.example`). Global error middleware + `404 notFound` handler. Ek `asyncHandler` wrapper util banao.
- 📝 **Homework:** Ek route jaan-boojh ke fail karao aur dekho error middleware handle kar raha hai ya nahi.

### [ ] Sat 15-Aug — REST API Concepts Consolidation
- 🎯 **Learn:** REST principles, resource naming (`/api/members`), proper methods, consistent JSON response shape (`{ success, data, message }`).
- 🛠️ **Build:** Ek standard response helper banao. Saare existing routes ko consistent format do. Postman collection start karo (requests save).
- 📝 **Homework:** REST ke 6 status codes + kab use hote hain, likho (interview).

### [ ] Sun 16-Aug — 🔁 REVISION
- Express + middleware + controllers revise. Backend structure commit.

> ✅ **MILESTONE 4:** Working Express REST API (structured), React se connected, error handling ready.

---

## 🟢 PHASE 5 — MongoDB + Mongoose + DATABASE DESIGN
**Week 5 · Mon 17-Aug → Sat 22-Aug-2026** · **Goal:** Poora GymFlex database schema + real CRUD with MongoDB.

### [ ] Mon 17-Aug — MongoDB + Mongoose Connect
- 🎯 **Learn:** NoSQL vs SQL, documents/collections, `ObjectId`, Mongoose kya hai (ODM), connection.
- 🛠️ **Build:** `mongoose` install. `config/db.js` mein Atlas connect (string `.env` se). Server start pe "MongoDB connected" log.
- 📝 **Homework:** MongoDB document vs MySQL row ka difference note karo.

### [ ] Tue 18-Aug — Schemas & Models + First CRUD
- 🎯 **Learn:** `Schema`, `model`, field types, `required`, `default`, `timestamps`, CRUD methods (`create`, `find`, `findById`, `findByIdAndUpdate`, `findByIdAndDelete`).
- 🛠️ **Build:** `models/Plan.js` (MembershipPlan schema). Plan controller ko real MongoDB CRUD mein convert karo (hardcoded hatao). Postman se create/read/update/delete test.
- 📝 **Homework:** 2-3 plans DB mein add karke Compass mein dekho.

### [ ] Wed 19-Aug — Poora Schema Design (blueprint)
- 🎯 **Learn:** Schema relationships MongoDB mein — **referencing** (`ObjectId` + `ref`) vs embedding. `populate()`.
- 🛠️ **Build:** dbdiagram.io / kaagaz pe poora ER diagram banao. Saare models finalize karo (niche **Section: Database Schema** dekho).
- 📝 **Homework:** Har collection ka relationship (kaun kis se `ref`) likho.

### [ ] Thu 20-Aug — Core Models banao
- 🎯 **Learn:** Mongoose validation, enum, unique, sub-documents, `select: false` (password).
- 🛠️ **Build:** Models banao: `User` (role enum), `MembershipPlan`, `Subscription`, `Attendance`. Fields + validation set karo.
- 📝 **Homework:** `User` model mein email unique + role enum test karo.

### [ ] Fri 21-Aug — Baaki Models + Relationships
- 🎯 **Learn:** `populate()` deep dive, virtuals, refs across collections.
- 🛠️ **Build:** Models: `Payment`, `Invoice`, `Trainer`, `ContactMessage`, `Notification`. `Subscription` ko `User` + `Plan` se `ref` karo. Test `populate`.
- 📝 **Homework:** Ek subscription create karke `populate('user plan')` se full data nikaalo.

### [ ] Sat 22-Aug — Seeders / Demo Data
- 🎯 **Learn:** Seeding kya hai, script se bulk insert, `faker` library.
- 🛠️ **Build:** `server/seed.js` script — demo admin, trainer, customers, plans, subscriptions insert kare (`node seed.js`). Buyer/demo ke liye kaam aayega.
- 📝 **Homework:** Seed run karke Compass mein saara demo data verify karo.

### [ ] Sun 23-Aug — 🔁 REVISION + Checkpoint
- Schema + populate revise. Poora DB layer commit.

> ✅ **MILESTONE 5:** Complete MongoDB schema + all Mongoose models + real CRUD + seed data ready.

---

## 🟢 PHASE 6 — AUTHENTICATION (JWT + Refresh) + RBAC
**Week 6 · Mon 24-Aug → Sat 29-Aug-2026** · **Goal:** Secure register/login + roles + protected routes (backend + frontend dono).

> **Kyun:** Ye poore app ka darwaaza hai. JWT + refresh token industry standard hai — interview mein zaroor puchte hain.

### [ ] Mon 24-Aug — Password Hashing + Register API
- 🎯 **Learn:** `bcrypt`, salt, hashing kyun (plain password kabhi store nahi), Mongoose `pre('save')` hook.
- 🛠️ **Build:** `bcryptjs` install. `User` model mein pre-save hook se password hash. `POST /api/auth/register` — validate + create user (default role `customer`).
- 📝 **Homework:** Register karke DB mein hashed password dekho (plain nahi hona chahiye).

### [ ] Tue 25-Aug — JWT Login (Access Token)
- 🎯 **Learn:** JWT structure (header.payload.signature), `jsonwebtoken` sign/verify, access token concept, secret in `.env`.
- 🛠️ **Build:** `POST /api/auth/login` — email/password check, `bcrypt.compare`, JWT access token generate (short expiry, e.g. 15m) return.
- 📝 **Homework:** jwt.io pe apna token decode karke payload dekho.

### [ ] Wed 26-Aug — Refresh Token Flow
- 🎯 **Learn:** Access vs refresh token (kyun dono), refresh token httpOnly cookie mein store, `/refresh` endpoint, token rotation idea.
- 🛠️ **Build:** Refresh token generate (long expiry, e.g. 7d) → httpOnly cookie. `POST /api/auth/refresh` — cookie verify → naya access token. `POST /api/auth/logout` — cookie clear. (`cookie-parser` install.)
- 📝 **Homework:** Access aur refresh token ka difference + kyun dono, apne words mein likho (interview favourite).

### [ ] Thu 27-Aug — Auth Middleware + RBAC
- 🎯 **Learn:** `protect` middleware (token verify → `req.user`), **role-based access control** — `authorize('admin')` middleware.
- 🛠️ **Build:** `middleware/auth.js` — `protect` + `authorize(...roles)`. Protect karo: `GET /api/auth/me` (protect), plan create/delete (admin only). Test with/without token.
- 📝 **Homework:** Ek route ko sirf `admin` ke liye lock karo, customer token se 403 aana chahiye.

### [ ] Fri 28-Aug — Frontend Auth Integration
- 🎯 **Learn:** Token storage (access = memory/context, refresh = httpOnly cookie), Axios interceptor (auto-attach token + auto-refresh on 401).
- 🛠️ **Build:** React `AuthContext` ko real API se connect — Login/Register pages (forms) → API call → user in context. Axios interceptor: request pe token attach, 401 pe refresh retry.
- 📝 **Homework:** Login karke context mein user aana chahiye + refresh page pe logged in rehna chahiye (`/me` se rehydrate).

### [ ] Sat 29-Aug — Protected Routes + Role Redirect (Frontend)
- 🎯 **Learn:** `ProtectedRoute` component, role-based redirect (admin→/admin, customer→/dashboard), logout flow.
- 🛠️ **Build:** `ProtectedRoute` + `RoleRoute` components. Empty dashboards: `/admin`, `/dashboard`, `/trainer`. Login ke baad role ke hisaab se redirect. Logout button working.
- 📝 **Homework:** Teeno roles se login karke sahi dashboard pe pahunchne ka test karo.

### [ ] Sun 30-Aug — 🔁 REVISION
- Poora auth flow revise. Diagram banao: login → tokens → protected request → refresh. Commit.

> ✅ **MILESTONE 6:** Full JWT + refresh auth, RBAC, protected routes (backend + frontend). 3 roles alag dashboards.

---

## 🟢 PHASE 7 — BACKEND ESSENTIALS (Uploads, Validation, Email, Errors)
**Week 7 · Mon 31-Aug → Sat 5-Sep-2026** · **Goal:** File upload, image storage, validation, email, pagination — reusable backend features.

### [ ] Mon 31-Aug — Validation (express-validator / Zod)
- 🎯 **Learn:** Input validation kyun zaroori (never trust client), `express-validator` ya `zod`, validation middleware, error format.
- 🛠️ **Build:** Auth + plan routes pe validation middleware. Consistent validation error response. Frontend pe error messages dikhao.
- 📝 **Homework:** Register pe weak validation todo karke error dekho.

### [ ] Tue 1-Sep — File Upload (Multer)
- 🎯 **Learn:** `multipart/form-data`, `multer` middleware, memory vs disk storage, file size/type limits.
- 🛠️ **Build:** `multer` install. `middleware/upload.js` (image only, size limit). Ek test `POST /api/upload` route.
- 📝 **Homework:** Postman se image upload karke server pe aana verify karo.

### [ ] Wed 2-Sep — Image Storage (Cloudinary)
- 🎯 **Learn:** Local storage vs cloud, Cloudinary kyun (CDN, transform), upload flow.
- 🛠️ **Build:** Cloudinary account + keys `.env`. `utils/cloudinary.js`. Upload route Cloudinary pe bheje, URL return kare. User avatar upload endpoint.
- 📝 **Homework:** Ek image upload karke Cloudinary URL DB mein save + browser mein khol ke dekho.

### [ ] Thu 3-Sep — Pagination + Search + Filters
- 🎯 **Learn:** Pagination (`skip`/`limit`), search (regex), filtering (query params), sorting — bade lists ke liye must.
- 🛠️ **Build:** `GET /api/members?page=1&limit=10&search=&status=` — reusable pagination logic (admin members list ke liye). Response mein `total`, `page`, `pages`.
- 📝 **Homework:** Postman se page/search/filter params test karo.

### [ ] Fri 4-Sep — Email Integration (Nodemailer)
- 🎯 **Learn:** SMTP, `nodemailer`, Gmail App Password / Mailtrap, HTML email templates.
- 🛠️ **Build:** `utils/sendEmail.js`. Welcome email on register. Contact form → admin ko email. Test.
- 📝 **Homework:** Ek test email bhej ke inbox/Mailtrap mein verify karo.

### [ ] Sat 5-Sep — Forgot/Reset Password + Email Verify
- 🎯 **Learn:** Reset token (hashed, expiry), email link flow, email verification token.
- 🛠️ **Build:** `POST /forgot-password` (email link), `POST /reset-password/:token`. Email verify on register (optional token). Frontend reset page.
- 📝 **Homework:** Poora forgot→email→reset flow ek baar chala ke dekho.

### [ ] Sun 6-Sep — 🔁 REVISION + Checkpoint
- Uploads + email + pagination revise. Commit + Postman collection update.

> ✅ **MILESTONE 7:** Reusable backend — validation, Cloudinary uploads, pagination/search, email, password reset ready.

---

## 🟢 PHASE 8 — PUBLIC WEBSITE (Frontend — teri strength) — Part 1
**Week 8 · Mon 7-Sep → Sat 12-Sep-2026** · **Goal:** Landing page + core public pages, responsive, professional.

### [ ] Mon 7-Sep — Design + Master Layout
- 🎯 **Learn:** Design system (colors, fonts, spacing), Tailwind config, reusable layout.
- 🛠️ **Build:** Figma mein home wireframe + color palette. Tailwind theme (primary color, fonts). Final `Navbar` + `Footer` (responsive, mobile menu).
- 📝 **Homework:** Color palette + font README mein note karo.

### [ ] Tue 8-Sep — Home: Hero Section
- 🎯 **Learn:** Hero patterns, background image/video, CTA, responsive units.
- 🛠️ **Build:** Hero (heading, subtext, "Join Now" CTA, bg image). Fully responsive.
- 📝 **Homework:** Hero ko mobile pe check karke fix karo.

### [ ] Wed 9-Sep — Home: Features + Programs
- 🎯 **Learn:** Tailwind grid/flex, cards, hover effects.
- 🛠️ **Build:** "Why Us" features section + Programs cards grid (`.map`). Reusable `SectionTitle`, `Card`.
- 📝 **Homework:** Programs data ek array mein rakho (baad mein API se).

### [ ] Thu 10-Sep — Home: Trainers + Testimonials + Stats
- 🎯 **Learn:** Component reuse, counter animation idea.
- 🛠️ **Build:** Trainers preview section, testimonials slider (simple), stats counter (members, trainers).
- 📝 **Homework:** Testimonials array banao.

### [ ] Fri 11-Sep — Home: Pricing Preview + Footer polish
- 🎯 **Learn:** Pricing card design, newsletter input.
- 🛠️ **Build:** Pricing preview (3 plans, "Popular" badge), newsletter section, footer links polish. Full home responsive pass.
- 📝 **Homework:** Home ko tablet + mobile pe test karo.

### [ ] Sat 12-Sep — About + Contact Pages
- 🎯 **Learn:** Static content pages, form → API.
- 🛠️ **Build:** About page (story, mission, team). Contact page — form → `POST /api/contact` (MongoDB + email), success message.
- 📝 **Homework:** Contact form submit karke DB mein message + email verify karo.

### [ ] Sun 13-Sep — 🔁 REVISION
- Home + About + Contact commit. Responsive fixes.

> ✅ **MILESTONE 8:** Professional responsive landing page + About + working Contact (DB + email).

---

## 🟢 PHASE 9 — PUBLIC WEBSITE — Part 2 (Dynamic pages)
**Week 9 · Mon 14-Sep → Sat 19-Sep-2026** · **Goal:** DB-connected public pages (plans, trainers, classes, gallery).

### [ ] Mon 14-Sep — Plans/Pricing Page (dynamic)
- 🎯 **Learn:** API data in React, loading/error UI, `useEffect` + Axios.
- 🛠️ **Build:** `/plans` page — `GET /api/plans` se real plans, cards mein render, "Subscribe" button (login pe redirect).
- 📝 **Homework:** Loading spinner + empty state add karo.

### [ ] Tue 15-Sep — Trainers Listing Page
- 🎯 **Learn:** Grid of data, detail route.
- 🛠️ **Build:** `/trainers` — `GET /api/trainers` dynamic. `/trainers/:id` detail page (`useParams`).
- 📝 **Homework:** Trainer detail page pe specialization/bio dikhao.

### [ ] Wed 16-Sep — Classes / Programs Page
- 🎯 **Learn:** Backend list endpoint + frontend consume.
- 🛠️ **Build:** `Class` model + `GET /api/classes`. `/classes` page dynamic listing (schedule, trainer, capacity).
- 📝 **Homework:** Class ko trainer se `populate` karke naam dikhao.

### [ ] Thu 17-Sep — Gallery Page + Lightbox
- 🎯 **Learn:** Image grid, lightbox, lazy load.
- 🛠️ **Build:** `/gallery` — image grid (Cloudinary URLs), click pe lightbox (simple modal). Lazy loading.
- 📝 **Homework:** Gallery mobile pe check karo.

### [ ] Fri 18-Sep — Dark Mode + SEO + Animations
- 🎯 **Learn:** Tailwind dark mode, meta tags (`react-helmet`), scroll animations (AOS/Framer Motion basics).
- 🛠️ **Build:** Dark mode toggle (ThemeContext + Tailwind `dark:`). SEO meta tags per page. Subtle scroll animations.
- 📝 **Homework:** Dark mode saare pages pe test karo.

### [ ] Sat 19-Sep — Full Responsive + Performance Pass
- 🎯 **Learn:** Responsive debugging, image optimization, code splitting (`React.lazy`).
- 🛠️ **Build:** Saare public pages mobile/tablet/desktop test + fix. Route-based lazy loading. Commit + push.
- 📝 **Homework:** Lighthouse (Chrome) se performance score dekho.

### [ ] Sun 20-Sep — 🔁 REVISION + Checkpoint
- Poori public website review. Bug list banao.

> ✅ **MILESTONE 9:** Complete dynamic public website (DB-connected), dark mode, responsive, SEO.

---

## 🟢 PHASE 10 — MEMBERSHIP PLANS + SUBSCRIPTIONS (Full-stack module)
**Week 10 · Mon 21-Sep → Sat 26-Sep-2026** · **Goal:** Plan CRUD (admin) + subscribe + expiry logic.

### [ ] Mon 21-Sep — Admin Plans CRUD (Backend)
- 🎯 **Learn:** Protected admin routes, CRUD controller pattern.
- 🛠️ **Build:** `POST/PUT/DELETE /api/plans` (admin only, validated). Full CRUD tested in Postman.
- 📝 **Homework:** Non-admin se plan create try karke 403 confirm karo.

### [ ] Tue 22-Sep — Admin Plans CRUD (Frontend)
- 🎯 **Learn:** Admin forms, table UI, edit/delete flow, toast notifications.
- 🛠️ **Build:** Admin "Manage Plans" page — table + add/edit modal + delete confirm. `react-hot-toast` for feedback.
- 📝 **Homework:** UI se plan create karke public page pe reflect dekho.

### [ ] Wed 23-Sep — Subscription Model + Subscribe API
- 🎯 **Learn:** Business logic in controller, date calculation (`start`, `end` = start + duration).
- 🛠️ **Build:** `POST /api/subscriptions` — user + plan se subscription create, `startDate`/`endDate` auto-calc, status `active`. (Payment abhi baad mein.)
- 📝 **Homework:** Ek subscription create karke dates verify karo.

### [ ] Thu 24-Sep — Subscribe Flow (Frontend)
- 🎯 **Learn:** Protected action, redirect-after-login, confirmation UI.
- 🛠️ **Build:** Plans page "Subscribe" → login check → confirm → API → success. Dashboard pe active plan dikhe.
- 📝 **Homework:** Customer se subscribe karke test karo.

### [ ] Fri 25-Sep — Expiry + Days-Left + Renew Logic
- 🎯 **Learn:** Date diff, computed status (expired if `endDate < today`), renew.
- 🛠️ **Build:** Days-left calculation (backend virtual/helper). Renew endpoint (extend endDate). Status auto-check on read.
- 📝 **Homework:** Ek subscription ki endDate past mein set karke "expired" dikhna verify karo.

### [ ] Sat 26-Sep — Module Test + Polish
- 🛠️ **Build:** Poora plan→subscribe→status→renew flow end-to-end test. Bug fix. Commit.
- 📝 **Homework:** Edge cases note karo (already subscribed, expired renew).

### [ ] Sun 27-Sep — 🔁 REVISION
> ✅ **MILESTONE 10:** Full plans + subscriptions module — CRUD, subscribe, expiry, renew working.

---

## 🟢 PHASE 11 — CUSTOMER (MEMBER) DASHBOARD
**Week 11 · Mon 28-Sep → Sat 3-Oct-2026** · **Goal:** Member ka poora functional dashboard.

### [ ] Mon 28-Sep — Dashboard Layout + Home
- 🎯 **Learn:** Dashboard layout (sidebar + topbar), protected nested routes.
- 🛠️ **Build:** `DashboardLayout` (sidebar links). Dashboard home — welcome, membership status card, days-left, quick stats (`GET /api/dashboard/me`).
- 📝 **Homework:** Sidebar responsive (mobile collapse) karo.

### [ ] Tue 29-Sep — Profile View + Edit
- 🎯 **Learn:** Prefilled forms, `PUT /api/users/me`.
- 🛠️ **Build:** Profile page — view + edit (name, phone, address). Update API + context sync.
- 📝 **Homework:** Profile update karke refresh pe persist verify karo.

### [ ] Wed 30-Sep — Avatar Photo Upload
- 🎯 **Learn:** Frontend file input + FormData + Cloudinary flow (backend ready hai).
- 🛠️ **Build:** Avatar upload (image preview → upload → Cloudinary URL save → navbar/profile pe dikhe).
- 📝 **Homework:** Naya avatar upload karke sab jagah update dekho.

### [ ] Thu 1-Oct — My Subscription + My Payments
- 🎯 **Learn:** User-specific data (filter by `req.user`), tables.
- 🛠️ **Build:** "My Subscription" (current + history). "My Payments" (history table — demo data abhi).
- 📝 **Homework:** Sirf apna hi data aana chahiye (dusre user ka nahi) — verify.

### [ ] Fri 2-Oct — My Attendance + Notifications + Change Password
- 🎯 **Learn:** List + read APIs, change password flow.
- 🛠️ **Build:** "My Attendance" (check-in history table), "Notifications" list, "Change Password" form (`PUT /api/auth/change-password`).
- 📝 **Homework:** Change password karke naye password se login test karo.

### [ ] Sat 3-Oct — Dashboard Polish + Test
- 🛠️ **Build:** Full customer flow test, responsive dashboard, loading/empty states. Commit.
- 📝 **Homework:** Poore customer journey ka screen recording lo.

### [ ] Sun 4-Oct — 🔁 REVISION + Checkpoint
> ✅ **MILESTONE 11:** Member login karke profile, plan, attendance, notifications sab dekh sake.

---

## 🟢 PHASE 12 — PAYMENTS + INVOICES
**Week 12 · Mon 5-Oct → Sat 10-Oct-2026** · **Goal:** Razorpay online payment + invoice PDF + email.

### [ ] Mon 5-Oct — Razorpay Setup + Order API
- 🎯 **Learn:** Payment gateway flow (order → pay → verify), Razorpay test keys, `razorpay` npm.
- 🛠️ **Build:** Razorpay account + test keys `.env`. `POST /api/payments/order` — amount se Razorpay order create (backend).
- 📝 **Homework:** Order create response Postman mein dekho.

### [ ] Tue 6-Oct — Checkout (Frontend) + Razorpay Popup
- 🎯 **Learn:** Razorpay checkout script, popup, handler.
- 🛠️ **Build:** Plan pe "Pay" → order API → Razorpay popup → test card se pay.
- 📝 **Homework:** Test payment complete karo (Razorpay test mode).

### [ ] Wed 7-Oct — Payment Verify (Security) + Save
- 🎯 **Learn:** **Signature verification** (HMAC) — kyun zaroori (fake payment rokna), `crypto`.
- 🛠️ **Build:** `POST /api/payments/verify` — signature verify → payment save (MongoDB) → subscription activate.
- 📝 **Homework:** Galat signature bhej ke reject hona verify karo.

### [ ] Thu 8-Oct — Manual/Cash Payment (Admin) + Invoice No
- 🎯 **Learn:** Admin-side entry, invoice number generation logic.
- 🛠️ **Build:** Admin "Add Cash Payment". `invoiceNo` auto-generate (e.g. `INV-2026-0001`).
- 📝 **Homework:** Ek cash payment add karke record dekho.

### [ ] Fri 9-Oct — Invoice PDF + Download
- 🎯 **Learn:** PDF generation (`pdfkit` / `puppeteer`), template.
- 🛠️ **Build:** Invoice PDF generate (gym info, member, plan, amount, date). Download button (customer + admin).
- 📝 **Homework:** Invoice PDF download karke check karo.

### [ ] Sat 10-Oct — Invoice Email + Full Payment Test
- 🎯 **Learn:** Attachment email, end-to-end flow.
- 🛠️ **Build:** Payment success pe invoice PDF auto-email. Payment history + invoice list dono dashboards. Full test. Commit.
- 📝 **Homework:** Pay → subscription active → invoice email — poora flow ek baar.

### [ ] Sun 11-Oct — 🔁 REVISION
> ✅ **MILESTONE 12:** Online pay → subscription active → invoice PDF + email. Cash entry + verification working.

---

## 🟢 PHASE 13 — QR CODE CHECK-IN / ATTENDANCE
**Week 13 · Mon 12-Oct → Sat 17-Oct-2026** · **Goal:** QR scan se attendance + membership validity check.

### [ ] Mon 12-Oct — QR Token + Generate
- 🎯 **Learn:** Secure token (id nahi directly — random token), `qrcode` npm.
- 🛠️ **Build:** User pe unique `qrToken` (on register/first-time). `GET /api/members/me/qr` → QR image (dataURL). Customer "My QR" page.
- 📝 **Homework:** Apna QR page pe render karo.

### [ ] Tue 13-Oct — Attendance Model + Check-in API
- 🎯 **Learn:** Check-in logic, duplicate prevention (same day), membership validity check.
- 🛠️ **Build:** `POST /api/attendance/checkin` — qrToken → user find → active membership check → attendance mark ya "expired/invalid" error.
- 📝 **Homework:** Valid + expired dono case Postman se test.

### [ ] Wed 14-Oct — QR Scanner (Frontend)
- 🎯 **Learn:** Camera access, `html5-qrcode` library.
- 🛠️ **Build:** Admin/Reception "Scan" page — camera se QR scan → token → check-in API → result (success/expired) dikhaye.
- 📝 **Homework:** Apne phone/webcam se scan test karo.

### [ ] Thu 15-Oct — Validity Feedback + Check-out (optional)
- 🎯 **Learn:** UX feedback, optional check-out.
- 🛠️ **Build:** Scan result UI (green = valid check-in, red = expired). Check-out endpoint (optional).
- 📝 **Homework:** Expired member scan pe clear "Membership Expired" dikhna verify.

### [ ] Fri 16-Oct — Attendance Reports
- 🎯 **Learn:** Aggregation basics (count by date), per-member report.
- 🛠️ **Build:** Per-member attendance history + admin daily attendance report.
- 📝 **Homework:** Aaj ke check-ins count dashboard pe dikhao.

### [ ] Sat 17-Oct — QR Module Test + Polish
- 🛠️ **Build:** Full QR flow test, commit.
- 📝 **Homework:** Edge cases (invalid token, double check-in) note.

### [ ] Sun 18-Oct — 🔁 REVISION
> ✅ **MILESTONE 13:** QR scan se check-in, invalid/expired membership block, attendance records.

---

## 🟢 PHASE 14 — ADMIN DASHBOARD (Full control panel)
**Week 14 · Mon 19-Oct → Sat 24-Oct-2026** · **Goal:** Admin sab manage kare + reports/charts.

### [ ] Mon 19-Oct — Admin Layout + Stats Overview
- 🎯 **Learn:** Aggregation for stats (`countDocuments`, sum), dashboard cards.
- 🛠️ **Build:** Admin layout. `GET /api/admin/stats` — total members, active subs, monthly revenue, aaj ke check-ins. Stat cards.
- 📝 **Homework:** Stats real DB se aana verify.

### [ ] Tue 20-Oct — Members Management (list + search + filter)
- 🎯 **Learn:** Pagination + search + filter UI (backend Phase 7 se ready).
- 🛠️ **Build:** Members table — search, status filter, pagination, view details.
- 📝 **Homework:** Search + filter + pagination test karo.

### [ ] Wed 21-Oct — Members CRUD + Block/Unblock
- 🛠️ **Build:** Add/edit/delete member, block/unblock (status toggle). Blocked user login na kar sake (backend check).
- 📝 **Homework:** Block karke us user se login try karo (fail hona chahiye).

### [ ] Thu 22-Oct — Trainers + Subscriptions Management
- 🛠️ **Build:** Trainers CRUD. Subscriptions manage (assign/renew/cancel from admin).
- 📝 **Homework:** Admin se ek subscription assign karo.

### [ ] Fri 23-Oct — Payments/Invoices + Contact Inbox + Reports
- 🎯 **Learn:** Charts (`recharts` / `chart.js`), date filter.
- 🛠️ **Build:** Payments list (filter by date, mark refund). Contact messages inbox (mark read, reply email). Reports — monthly revenue + member growth chart.
- 📝 **Homework:** Chart mein demo data plot karo.

### [ ] Sat 24-Oct — Settings + Permission Audit
- 🛠️ **Build:** Settings page (gym name, logo, contact). Har admin route ka RBAC double-check. UI polish. Commit.
- 📝 **Homework:** Customer token se admin API hit karke 403 confirm.

### [ ] Sun 25-Oct — 🔁 REVISION + Checkpoint
> ✅ **MILESTONE 14:** Admin poora control panel — members, trainers, subs, payments, reports, charts, settings.

---

## 🟢 PHASE 15 — NOTIFICATIONS, EMAIL AUTOMATION, CRON JOBS
**Week 15 · Mon 26-Oct → Sat 31-Oct-2026** · **Goal:** Automation — reminders, notifications, scheduled tasks.

### [ ] Mon 26-Oct — In-App Notifications
- 🎯 **Learn:** Notification model, create-on-event pattern.
- 🛠️ **Build:** `Notification` create on: payment success, subscription renewed, welcome. Bell icon + unread count + list + mark-read.
- 📝 **Homework:** Ek event trigger karke notification aana verify.

### [ ] Tue 27-Oct — Transactional Emails (real)
- 🎯 **Learn:** Real SMTP (Gmail App Password / SendGrid), templates.
- 🛠️ **Build:** Emails: welcome, payment success, subscription renewed. HTML templates.
- 📝 **Homework:** Real inbox mein email verify.

### [ ] Wed 28-Oct — Cron: Auto-Expire Subscriptions
- 🎯 **Learn:** `node-cron`, scheduled jobs, daily task.
- 🛠️ **Build:** Daily cron — jinki `endDate` nikal gayi unhe `expired` mark karo.
- 📝 **Homework:** Cron ko chhote interval pe test karke behaviour dekho.

### [ ] Thu 29-Oct — Cron: Expiry Reminder Emails
- 🛠️ **Build:** Daily cron — "Membership expiring in 3 days" reminder email + notification.
- 📝 **Homework:** Ek subscription ki endDate 3 din aage set karke reminder trigger.

### [ ] Fri 30-Oct — Background Jobs Concept (optional queue)
- 🎯 **Learn:** Kyun email background mein (response fast), simple async offload / queue idea.
- 🛠️ **Build:** Email sending ko non-blocking banao (fire-and-forget with error log).
- 📝 **Homework:** Queue vs cron ka difference note karo.

### [ ] Sat 31-Oct — Automation Test + Polish
- 🛠️ **Build:** Saari automation ek baar chala ke verify. Commit.
- 📝 **Homework:** Automation flows document karo.

### [ ] Sun 1-Nov — 🔁 REVISION
> ✅ **MILESTONE 15:** Notifications + auto emails + expiry cron + reminders working.

---

## 🟢 PHASE 16 — TESTING, DEBUGGING, SECURITY
**Week 16 · Mon 2-Nov → Sat 7-Nov-2026** · **Goal:** Bug-free, secure, fast — sellable quality.

### [ ] Mon 2-Nov — Full Manual Testing + Bug List
- 🛠️ **Build:** Har role, har feature manually test. Detailed bug list (Notion/sheet).
- 📝 **Homework:** Bugs ko priority (high/med/low) do.

### [ ] Tue 3-Nov — Debugging Practice + Bug Fix Round 1
- 🎯 **Learn:** Debugging skills — browser DevTools, Network tab, backend logs, `console.log` strategy, common MERN errors (CORS, 401, undefined).
- 🛠️ **Build:** High-priority bugs fix.
- 📝 **Homework:** Har bug ka root cause 1 line mein likho (learning).

### [ ] Wed 4-Nov — Security Hardening (Backend)
- 🎯 **Learn:** `helmet`, rate limiting (`express-rate-limit`), CORS whitelist, NoSQL injection, input sanitization, XSS.
- 🛠️ **Build:** `helmet`, rate-limit on login/API, CORS restrict, `express-mongo-sanitize`. Secrets `.env` only.
- 📝 **Homework:** OWASP top 5 se apne app ka mapping likho.

### [ ] Thu 5-Nov — Auth & Upload Security + Validation Audit
- 🛠️ **Build:** File upload limits (type/size), password strength, token expiry check, har route pe validation confirm. RBAC re-audit.
- 📝 **Homework:** Ek malicious input try karke blocked hona verify.

### [ ] Fri 6-Nov — Performance + N+1 + Build
- 🎯 **Learn:** Mongoose `populate` optimize, indexes, lean queries, React `React.lazy`, image optimize, production build.
- 🛠️ **Build:** DB indexes (email, qrToken). Frontend `npm run build`. Lighthouse pass.
- 📝 **Homework:** Slow endpoint identify + optimize.

### [ ] Sat 7-Nov — Bug Fix Round 2 + Basic Tests
- 🛠️ **Build:** Remaining bugs fix. 2-3 basic API tests (Jest + Supertest, optional). Final commit.
- 📝 **Homework:** Regression test — purane features abhi bhi chal rahe verify.

### [ ] Sun 8-Nov — 🔁 REVISION
> ✅ **MILESTONE 16:** Bug-free, secure, optimized app.

---

## 🟢 PHASE 17 — DEPLOYMENT + DOCS + INTERVIEW PREP
**Week 17 · Mon 9-Nov → Sat 14-Nov-2026** · **Goal:** Live demo + professional docs + interview ready.

### [ ] Mon 9-Nov — Deployment Prep
- 🎯 **Learn:** Env config for production, build process, deployment platforms.
- 🛠️ **Build:** Production `.env` ready. CORS + API URLs environment-based. MongoDB Atlas production cluster + IP whitelist.
- 📝 **Homework:** Deployment plan likho (kya kahan deploy).

### [ ] Tue 10-Nov — Backend Deploy (Render/Railway)
- 🛠️ **Build:** Express API **Render** (ya Railway) pe deploy. Env vars set. Live API URL test (Postman).
- 📝 **Homework:** Live API health check hit karo.

### [ ] Wed 11-Nov — Frontend Deploy (Vercel/Netlify)
- 🛠️ **Build:** React app **Vercel** (ya Netlify) pe deploy. `VITE_API_URL` = live backend. CORS whitelist mein frontend domain add.
- 📝 **Homework:** Live site pe login/register test.

### [ ] Thu 12-Nov — Full Live Test + Demo Seed
- 🛠️ **Build:** Poora app live test (all roles). Demo seed run (demo admin/customer). Demo credentials note.
- 📝 **Homework:** Live bugs fix.

### [ ] Fri 13-Nov — Documentation + README
- 🛠️ **Build:** Professional `README.md` — features, screenshots, tech stack, install steps, live link, demo credentials. `.env.example`. API docs (Postman collection export). Architecture diagram.
- 📝 **Homework:** README kisi dost ko dikha ke feedback lo.

### [ ] Sat 14-Nov — Interview Prep + Portfolio + Demo Video
- 🛠️ **Build:** 2-3 min demo video record. Portfolio/resume mein add. Interview Q&A revise (niche checklist). **PROJECT COMPLETE! 🎉**
- 📝 **Homework:** Poore project ko 5 min mein explain karne ki practice.

> ✅ **FINAL MILESTONE:** Live MERN GymFlex + docs + demo + interview-ready = SELLABLE + PORTFOLIO PRODUCT.

---

# 🏗️ ARCHITECTURE, STRUCTURE & SCHEMA

## A) High-Level Architecture

```
┌─────────────────┐     HTTP/JSON (Axios)      ┌──────────────────┐      Mongoose      ┌──────────────┐
│  React (Vite)   │  ───────────────────────▶  │  Express REST API │  ───────────────▶  │   MongoDB    │
│  Frontend (SPA) │  ◀───────────────────────  │  Node.js Backend  │  ◀───────────────  │   (Atlas)    │
│  Vercel/Netlify │      JWT (access token)     │   Render/Railway  │                    │              │
└─────────────────┘                             └──────────────────┘                    └──────────────┘
        │                                                │
   Context API                                    Cloudinary (images)
   React Router                                   Nodemailer (email)
                                                  Razorpay (payments)
                                                  node-cron (jobs)
```

## B) Folder Structure

```
gymflex/
├── client/                      # React frontend
│   ├── src/
│   │   ├── api/                 # axios instance + interceptors
│   │   ├── assets/              # images, icons
│   │   ├── components/          # reusable UI (Navbar, Card, Button, Loader...)
│   │   ├── context/             # AuthContext, ThemeContext
│   │   ├── hooks/               # useFetch, useAuth
│   │   ├── layouts/             # PublicLayout, DashboardLayout, AdminLayout
│   │   ├── pages/               # Home, Plans, Login, Dashboard, Admin/*
│   │   ├── routes/              # ProtectedRoute, RoleRoute
│   │   ├── services/            # authService, planService, ...
│   │   ├── utils/               # helpers, formatters
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env                     # VITE_API_URL
│   └── package.json
│
├── server/                      # Express backend
│   ├── config/                  # db.js, cloudinary.js
│   ├── controllers/             # auth, user, plan, subscription, payment, ...
│   ├── middleware/              # auth (protect, authorize), upload, error, validate
│   ├── models/                  # User, Plan, Subscription, Payment, Invoice, ...
│   ├── routes/                  # auth.routes, plan.routes, ...
│   ├── utils/                   # sendEmail, generateToken, asyncHandler, cloudinary
│   ├── jobs/                    # cron jobs (expiry, reminders)
│   ├── seed.js                  # demo data seeder
│   ├── .env / .env.example
│   ├── index.js                 # app entry
│   └── package.json
│
├── .gitignore
└── README.md
```

## C) Database Schema (MongoDB Collections)

| Collection | Key Fields | Relationships |
|------------|-----------|---------------|
| **users** | name, email (unique), password (hashed, `select:false`), role (`admin`/`trainer`/`customer`), phone, avatar, qrToken, status (`active`/`blocked`), isVerified | — |
| **membershipplans** | name, price, durationDays, features[], isActive | — |
| **subscriptions** | user (ref User), plan (ref Plan), startDate, endDate, status (`active`/`expired`/`cancelled`) | user, plan |
| **payments** | user (ref), subscription (ref), amount, method (`razorpay`/`cash`), razorpayOrderId, razorpayPaymentId, status, paidAt | user, subscription |
| **invoices** | payment (ref), invoiceNo (unique), total, pdfUrl | payment |
| **attendances** | user (ref), checkInAt, checkOutAt | user |
| **trainers** | user (ref), specialization, experience, bio | user |
| **classes** | trainer (ref), name, schedule, capacity | trainer |
| **contactmessages** | name, email, message, isRead | — |
| **notifications** | user (ref), title, message, type, isRead | user |

**Example Mongoose model (User):**
```js
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, minlength: 6, select: false },
  role:     { type: String, enum: ["admin", "trainer", "customer"], default: "customer" },
  phone:    { type: String },
  avatar:   { type: String, default: "" },
  qrToken:  { type: String, unique: true, sparse: true },
  status:   { type: String, enum: ["active", "blocked"], default: "active" },
  isVerified:{ type: Boolean, default: false },
}, { timestamps: true });

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

export default mongoose.model("User", userSchema);
```

## D) API Development Order (backend build sequence)

1. `auth` → register, login, refresh, logout, me, forgot/reset, change-password
2. `plans` → CRUD (public read, admin write)
3. `subscriptions` → subscribe, my, renew, cancel
4. `users/members` → profile, avatar, admin CRUD, block/unblock (pagination+search)
5. `payments` → order, verify, cash entry, list
6. `invoices` → generate PDF, download, email
7. `attendance` → check-in (QR), history, reports
8. `trainers` / `classes` → CRUD + public list
9. `contact` → submit + admin inbox
10. `notifications` → create, list, mark-read
11. `admin/stats` → dashboard aggregations
12. `jobs` → expiry cron, reminder cron

## E) Frontend Development Order

1. Layout + routing skeleton → 2. Auth (login/register/context) → 3. Public pages (static) → 4. Public pages (dynamic/API) → 5. Customer dashboard → 6. Payments/checkout → 7. QR pages → 8. Admin dashboard → 9. Polish (dark mode, responsive, animations)

## F) Deployment Strategy

| Layer | Platform | Notes |
|-------|----------|-------|
| Database | **MongoDB Atlas** (free M0) | IP whitelist, prod cluster, connection string in env |
| Backend | **Render** / Railway | Env vars, auto-deploy from GitHub, health check |
| Frontend | **Vercel** / Netlify | `VITE_API_URL` → live backend, auto-deploy |
| Images | **Cloudinary** | Free tier, CDN |
| Emails | **Gmail App Password** / SendGrid | Prod SMTP |
| Payments | **Razorpay** | Test mode for demo |

---

# ✅ FINAL CHECKLISTS

## 1) Final Project Checklist

- [ ] Public website — all pages, responsive, dark mode, SEO
- [ ] Auth — register, login, logout, JWT + refresh, forgot/reset, email verify
- [ ] RBAC — admin / trainer / customer with protected routes
- [ ] Customer dashboard — profile, avatar, subscription, attendance, QR, notifications
- [ ] Admin dashboard — members, trainers, plans, subs, payments, reports, charts, settings
- [ ] Plans + subscriptions — CRUD, subscribe, expiry, renew
- [ ] Payments — Razorpay + cash, signature verify, invoices PDF + email
- [ ] QR attendance — generate, scan, validity check
- [ ] File upload + Cloudinary image storage
- [ ] Email integration (welcome, reset, payment, reminders)
- [ ] Pagination + search + filters (admin lists)
- [ ] Validation + centralized error handling everywhere
- [ ] Notifications + cron automation (expiry, reminders)
- [ ] Security — helmet, rate-limit, CORS, sanitization, hashed passwords
- [ ] Seed/demo data + demo credentials
- [ ] Clean code, consistent structure, comments
- [ ] Git history (regular meaningful commits)

## 2) Deployment Checklist

- [ ] MongoDB Atlas prod cluster + IP whitelist + backup
- [ ] Backend deployed (Render/Railway) + all env vars set
- [ ] Frontend deployed (Vercel/Netlify) + `VITE_API_URL` correct
- [ ] CORS whitelist has frontend domain only
- [ ] HTTPS on both frontend + backend
- [ ] `.env` secrets NOT in Git; `.env.example` present
- [ ] Cloudinary + Razorpay + SMTP keys working in prod
- [ ] Cron jobs running on server
- [ ] Demo seed run + demo admin/customer credentials
- [ ] Live app fully tested (all roles) — no console errors
- [ ] README with live link + screenshots + install steps
- [ ] Custom domain (optional) + favicon

## 3) Interview Preparation Checklist

**JavaScript:** `var/let/const`, closures, `this`, hoisting, event loop, Promise vs async/await, `map/filter/reduce`, spread/rest, ES modules.

**React:** Virtual DOM, JSX, props vs state, hooks (`useState/useEffect/useContext/useRef`), custom hooks, Context API vs Redux, React Router, controlled components, lifting state, `key` prop, `useEffect` cleanup, lazy loading.

**Node/Express:** Event loop, middleware, `req/res` cycle, error handling, routing, CORS, REST principles, status codes.

**MongoDB/Mongoose:** SQL vs NoSQL, documents, schema, `ref` + `populate`, indexes, aggregation, when NoSQL good/bad.

**Auth/Security:** JWT structure, access vs refresh token, why httpOnly cookie, bcrypt/salting, RBAC, CORS, helmet, rate limiting, XSS/CSRF/NoSQL injection, OWASP basics.

**Project-specific (ye zaroor prepare karo):**
- [ ] "Walk me through your GymFlex architecture" (2 min)
- [ ] "How does your auth (JWT + refresh) work?" (diagram bana ke)
- [ ] "How did you handle payments securely?" (signature verify)
- [ ] "How does QR check-in validate membership?"
- [ ] "How did you implement RBAC?"
- [ ] "Biggest bug you faced and how you fixed it?"
- [ ] "How would you scale this app?"

**Practice:** Har major feature ko whiteboard/kaagaz pe explain karne ki practice. STAR format mein 2-3 stories.

## 4) Resume Project Points (copy-paste ready)

> **GymFlex — Full-Stack Gym Management System (MERN)** · *Live: [link]* · *GitHub: [link]*
>
> - Built a full-stack gym management platform using **MongoDB, Express.js, React.js, and Node.js** with a decoupled REST API architecture serving a role-based SPA (Admin / Trainer / Customer).
> - Implemented secure authentication with **JWT access + refresh tokens** (httpOnly cookies), **bcrypt** password hashing, and **role-based access control** across all protected routes.
> - Developed **membership & subscription** management with automated expiry/renewal logic and **node-cron** scheduled jobs for reminders and status updates.
> - Integrated **Razorpay** payments with **HMAC signature verification**, auto-generated **PDF invoices**, and transactional emails via **Nodemailer**.
> - Built a **QR-code based attendance** system with real-time camera scanning and live membership-validity checks.
> - Added **Cloudinary** image storage, server-side **pagination/search/filtering**, centralized **validation & error handling**, and security hardening (**helmet, rate-limiting, CORS, input sanitization**).
> - Created an **admin analytics dashboard** with revenue/member-growth **charts** and full CRUD management.
> - Deployed frontend on **Vercel**, backend on **Render**, and database on **MongoDB Atlas** with CI via GitHub.

---

# 📚 LEARNING RESOURCES (free, best — ek hi source follow karo)

- **JavaScript:** [MDN Web Docs](https://developer.mozilla.org) · javascript.info
- **React:** [react.dev](https://react.dev) (official — best) · React Router docs
- **Node/Express:** [expressjs.com](https://expressjs.com) · Node.js docs
- **MongoDB/Mongoose:** [mongoosejs.com](https://mongoosejs.com) · MongoDB University (free)
- **Tailwind:** [tailwindcss.com/docs](https://tailwindcss.com/docs)
- **Auth:** jwt.io · "JWT refresh token" articles
- **YouTube:** Ek hi full MERN playlist choose karo (Traversy Media / Web Dev Simplified / codevolution) — **jump mat karna**.
- **NPM packages:** express, mongoose, jsonwebtoken, bcryptjs, cookie-parser, cors, multer, cloudinary, nodemailer, express-validator, express-rate-limit, helmet, razorpay, qrcode, html5-qrcode, node-cron, pdfkit, react-router-dom, axios, react-hot-toast, recharts.

> **NOTE:** Ek hi playlist/course follow karo. 10 jagah se seekhoge to confuse hoge. Docs padhna aadat banao.

---

# 🔀 GIT & GITHUB WORKFLOW

- Har feature ke liye clear commit: `feat: customer QR code page added`, `fix: refresh token expiry bug`.
- Roz kaam ke end mein commit + push.
- Phase 5 ke baad **branching**: `git checkout -b feature/payments` → kaam → merge to `main` via PR.
- Commit types: `feat`, `fix`, `refactor`, `docs`, `style`, `test`, `chore`.
- `.env` kabhi commit mat karna (`.gitignore` mein). `.env.example` commit karo.

---

# 📈 PROGRESS TRACKER

- [ ] Phase 0 — Setup & Foundation            (18–19 Jul)
- [ ] Phase 1 — JavaScript Revision            (20–25 Jul)
- [ ] Phase 2 — React Core                     (27 Jul–1 Aug)
- [ ] Phase 3 — React Advanced (Router+Context)(3–8 Aug)
- [ ] Phase 4 — Node.js + Express              (10–15 Aug)
- [ ] Phase 5 — MongoDB + Mongoose + Schema    (17–22 Aug)
- [ ] Phase 6 — Auth (JWT+Refresh) + RBAC      (24–29 Aug)
- [ ] Phase 7 — Backend Essentials             (31 Aug–5 Sep)
- [ ] Phase 8 — Public Website Part 1          (7–12 Sep)
- [ ] Phase 9 — Public Website Part 2          (14–19 Sep)
- [ ] Phase 10 — Plans + Subscriptions         (21–26 Sep)
- [ ] Phase 11 — Customer Dashboard            (28 Sep–3 Oct)
- [ ] Phase 12 — Payments + Invoices           (5–10 Oct)
- [ ] Phase 13 — QR Attendance                 (12–17 Oct)
- [ ] Phase 14 — Admin Dashboard               (19–24 Oct)
- [ ] Phase 15 — Notifications + Automation     (26–31 Oct)
- [ ] Phase 16 — Testing + Security            (2–7 Nov)
- [ ] Phase 17 — Deploy + Docs + Interview     (9–14 Nov)

---

# 📓 DAILY LOG (roz 1–2 line — kya seekha, kaha atka)

```
18-Jul-2026 : ____________________________________________________
19-Jul-2026 : ____________________________________________________
20-Jul-2026 : ____________________________________________________
( ...aise hi niche add karte jao... )
```

---

> 💪 **YAAD RAKHO:** Perfect start ka wait mat karo. Aaj Phase 0 se shuru karo. Ek din ka chhota kaam > mahine ka bada plan jo kabhi start na ho. Tum basic React se poore MERN developer ban jaoge — bas roz 3 ghante, 6 din a week. **Consistency is the key. All the best, Aniket! 🚀**
