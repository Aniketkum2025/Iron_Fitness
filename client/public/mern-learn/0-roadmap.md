# 🗺️ MERN Roadmap — Zero se Pro (Full Details)

> Ye tumhara **complete map** hai. Har step ke baad next. Foundation strong rakho.

---

## 🧰 Phase 0 — Tools setup (1 din)

Ye install karo:
- **VS Code** — code editor. Extensions: Prettier, ESLint, ES7 React snippets.
- **Node.js** (LTS) — [nodejs.org](https://nodejs.org). Check: `node -v`, `npm -v`.
- **Git** — [git-scm.com](https://git-scm.com). Check: `git --version`.
- **GitHub** account — code online rakhne ke liye.
- **MongoDB Compass** + **MongoDB Atlas** account (free cloud DB).
- **Postman** ya **Thunder Client** (VS Code extension) — API test karne ke liye.
- Browser: **Chrome** + React Developer Tools extension.

**Terminal basics:** `cd` (folder change), `ls`/`dir` (list), `mkdir` (folder), `npm install`, `clear`.

---

## 🎨 Phase 1 — HTML + CSS (1 hafta)

Frontend ki neev. Bina iske React adhoora.

**HTML (2 din):**
- Structure: `<!DOCTYPE>`, `html`, `head`, `body`.
- Tags: heading, paragraph, `a`, `img`, list, `div`, `span`.
- Forms: `input`, `textarea`, `select`, `button`, `label`.
- Semantic: `header`, `nav`, `main`, `section`, `article`, `footer`.
- Attributes: `id`, `class`, `href`, `src`, `alt`.

**CSS (4 din):**
- Selectors (class, id, element), colors, units (px, rem, %, vh).
- Box model: margin, border, padding, content.
- **Flexbox** (1 din — bahut zaroori): `display:flex`, `justify-content`, `align-items`, `gap`.
- **Grid** (1 din): `display:grid`, `grid-template-columns`.
- Position: relative, absolute, fixed, sticky.
- **Responsive**: `@media` queries (mobile/tablet/desktop).
- Transitions, hover effects.
- **Tailwind CSS** (is project mein — class se style: `bg-black p-4 rounded-lg`).

🎯 **Project:** ek landing page (sirf HTML+CSS) — jaise gym site ka home.

---

## ⚡ Phase 2 — JavaScript (2 hafte) — SABSE ZAROORI

> **Yahan sabse zyada mehnat.** JS strong = React/Node aasan.
> Full notes: [1-javascript/notes.md](1-javascript/notes.md)

**Week 1 — Basics:**
- Variables (`let`/`const`), data types, operators.
- Conditions (`if/else`, `switch`, ternary), loops (`for`, `while`, `for...of`).
- Functions, arrow functions, parameters, return.
- Arrays + methods: `map`, `filter`, `reduce`, `find`, `forEach`, `sort`, `some`, `every`.
- Objects, nested objects, `Object.keys/values/entries`.
- Strings + methods.

**Week 2 — Advanced:**
- Destructuring (array + object), spread/rest `...`.
- Template literals, ternary, short-circuit (`&&`, `||`, `??`).
- Scope, hoisting, **closures**.
- `this` keyword, callbacks.
- **Promises**, **async/await**, `fetch()`.
- ES6 modules (`import`/`export`).
- `try/catch`, error handling.
- DOM basics + events (React ke liye idea).

🎯 **Project:** Todo app, Calculator, Weather app (fetch API) — sirf JS.

---

## ⚛️ Phase 3 — React.js (4-5 hafte) — FRONTEND

> Full notes: [2-react/notes.md](2-react/notes.md)

- JSX, components, props.
- **`useState`**, events, forms (controlled).
- Lists (`.map` + `key`), conditional rendering.
- **`useEffect`** (side effects, API calls, cleanup).
- Hooks: `useRef`, `useMemo`, `useCallback`, `useContext`, `useReducer`.
- **Custom hooks**.
- **React Router** (pages, params, nested, Outlet).
- **Context API** (global state).
- API integration (`fetch`/`axios`) + loading/error/empty states.
- Forms (validation), lifting state up.
- Performance (memo, lazy loading).
- (Optional: Redux Toolkit — bade apps).

🎯 **Project:** ye Iron Fitness site samjho + apna (movie/notes app).

---

## 🟢 Phase 4 — Node.js (2 hafte) — SERVER

> Full notes: [3-nodejs/notes.md](3-nodejs/notes.md)

- Node kya hai, event loop, non-blocking.
- Modules (CommonJS `require` + ES `import`).
- `npm` — packages, `package.json`, scripts.
- Built-in modules: `fs` (files), `path`, `http`, `os`, `events`.
- Environment variables (`.env` + `dotenv`).
- `async`, streams, buffers (basic).
- **npm packages** use karna.

🎯 **Project:** ek CLI tool ya simple HTTP server (bina Express).

---

## 🚂 Phase 5 — Express.js (2 hafte) — BACKEND FRAMEWORK

> Full notes: [4-express/notes.md](4-express/notes.md)

- Express setup, server banana.
- **Routing** (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`).
- Route params, query params, request body.
- **Middleware** (built-in, custom, third-party).
- **REST API** design + status codes.
- Error handling middleware.
- CORS, `express.json()`.
- MVC pattern (controllers, routes, models).

🎯 **Project:** Todo REST API (CRUD) — Postman se test.

---

## 🍃 Phase 6 — MongoDB (2 hafte) — DATABASE

> Full notes: [5-mongodb/notes.md](5-mongodb/notes.md)

- NoSQL vs SQL, documents, collections.
- **MongoDB Atlas** (cloud) setup.
- CRUD queries (`insertOne`, `find`, `updateOne`, `deleteOne`).
- Query operators (`$gt`, `$in`, `$or`, etc.).
- **Mongoose**: schema, model, validation.
- Relationships (`ref`, `populate`).
- Aggregation basics.
- Indexes.

🎯 **Project:** Todo API ko MongoDB se jodo (data ab save/load ho).

---

## 🔗 Phase 7 — MERN Full-Stack + Auth (3 hafte)

> Full notes: [6-fullstack/notes.md](6-fullstack/notes.md)

- Frontend + Backend + DB **connect** karna.
- **Authentication**: signup/login.
- Password hashing (`bcrypt`), **JWT** tokens.
- Protected routes (frontend + backend).
- **Roles** (admin/member) — jaise ye project.
- File upload (`multer` + Cloudinary).
- Payments (Razorpay), Email (Nodemailer).
- **Deployment**: Vercel/Netlify (frontend), Render/Railway (backend), Atlas (DB).

🎯 **Project:** ye Iron Fitness ka **backend** banao (frontend ready hai!).

---

## 🚀 Phase 8 — Pro Skills (ongoing)

- **Git/GitHub** — branches, commits, pull requests, merge.
- **Debugging** — DevTools, Network tab, `console.log`.
- **Clean code** — folder structure, naming, reusable components.
- **Security** — validation, sanitize, env secrets, rate limiting.
- **Testing** basics (Jest, Postman).
- **TypeScript** (baad mein — bade projects).
- **Performance** — caching, pagination, lazy loading.

---

## 📈 Progress tracker (tick karo)

- [ ] Tools setup
- [ ] HTML + CSS + Tailwind
- [ ] JavaScript (basics + advanced)
- [ ] React (hooks + router + context)
- [ ] Node.js
- [ ] Express.js
- [ ] MongoDB + Mongoose
- [ ] Auth (JWT + bcrypt)
- [ ] 1 full MERN project deployed
- [ ] Interview questions revised

**Sab tick = job-ready MERN developer.** 💪

---

## 💡 Sach ki baatein

- **Confusion normal hai** — sab start pe confuse hote hain.
- **Code likhoge tabhi aayega** — video se nahi.
- **Errors sikhate hain** — darр mat, padho aur fix karo.
- **Copy-paste chhodo** — samajh ke likho.
- **1 achha project > 10 tutorials.**
- **4 mahine consistency = career badal sakta hai.**

Chalo JavaScript se → [1-javascript/notes.md](1-javascript/notes.md)
