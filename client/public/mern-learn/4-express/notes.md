# 🚂 Express.js — Complete Notes (Har Topic Detail Mein)

> Har topic: **kya hai → kaam kya → kyun/kab → example → real-life**.

---

## 📑 Topics
1. Express kya hai
2. First server
3. Routing ⭐
4. Request (params, query, body) ⭐
5. Response + status codes
6. Middleware ⭐⭐
7. REST API
8. Error handling
9. CORS
10. MVC folder structure

---

## 1. Express kya hai

**Kya hai:** Express ek **framework** hai jo Node ke upar chalta. Ye server aur API banane ka kaam **bahut aasan** kar deta.

**Problem jo solve karta:** Plain Node (`http` module) se server banao to bahut saara code likhna padता — har URL, har method manually. Express ye sab short + clean kar deta.

**Kaam kya:** Routes banana (kaunse URL pe kya ho), requests handle karna, middleware chalाना, response bhejna.

```bash
npm install express
```

**Real-life:** Node = **kacchi zameen + tools** (ghar khud banao, mehnat zyada). Express = **ready flats/blueprint** (bane-banaye dhaanche, bas customize karo). Dono se ghar banta, par Express fast. 🏗️

---

## 2. First Server

**Kya:** Pehla Express server.

```js
import express from "express";
const app = express();

app.use(express.json());   // JSON body samajhne ke liye (zaroori)

app.get("/", (req, res) => {
  res.send("Hello Express");   // response bhejo
});

app.listen(5000, () => console.log("Server on port 5000"));
```

**Line by line:**
- `express()` — app banao.
- `app.use(express.json())` — incoming JSON data samajhne ke liye (POST body).
- `app.get("/", ...)` — jab koi `/` pe aaye, ye chale.
- `app.listen(5000)` — server port 5000 pe chalu, requests sunne laga.

Browser/Postman mein `http://localhost:5000` kholo → "Hello Express".

**Real-life:** Server ek **dukaan** jaisa. `app.listen` = dukaan **khol di**. Ab customers (requests) aa sakte, tum unhe saman (response) doge. 🏪

---

## 3. Routing ⭐ (URL + method → kaam)

**Kya hai:** Routing decide karta hai — **kaunse URL pe, kaunse method se, kya kaam** ho.

**Kaam kya:** Alag URLs ke liye alag response. `/users` pe users do, `/plans` pe plans.

```js
app.get("/users", (req, res) => res.send("saare users"));       // READ
app.post("/users", (req, res) => res.send("naya user banao"));  // CREATE
app.put("/users/:id", (req, res) => res.send("poora update"));  // UPDATE
app.patch("/users/:id", (req, res) => res.send("thoda update"));// PARTIAL
app.delete("/users/:id", (req, res) => res.send("delete"));     // DELETE
```

**HTTP methods (yaad rakho — kaam ke hisaab se):**
| Method | Kaam | Example |
|--------|------|---------|
| **GET** | data **padho** | user ki detail lo |
| **POST** | naya **banao** | naya user signup |
| **PUT** | **poora** update | profile poora badlo |
| **PATCH** | **thoda** update | sirf email badlo |
| **DELETE** | **hatao** | account delete |

**Real-life:** Routing = **dukaan ke alag counters**. "Dawai counter" (`/medicine`), "grocery counter" (`/grocery`). Har counter apna kaam. Method = "lena hai (GET) ya rakhna hai (POST)". 🏬

---

## 4. Request — params, query, body ⭐⭐

**Kya hai:** Client (React) jab request bhejta, to usme **3 tarah se data** aa sakta. Inhe padhना zaroori.

**(a) Route Params — URL ka hissa:**
```js
app.get("/users/:id", (req, res) => {
  res.send(req.params.id);   // /users/5 → "5"
});
```
**Kab:** Specific cheez chahiye (user #5, trainer #3).

**(b) Query Params — URL ke baad `?`:**
```js
app.get("/search", (req, res) => {
  res.send(req.query.name);   // /search?name=rahul&age=25 → "rahul"
});
```
**Kab:** Filter, search, pagination (`?page=2&sort=name`).

**(c) Body — POST/PUT data (chhupa hua):**
```js
app.post("/users", (req, res) => {
  const { name, email } = req.body;   // form ka data
  res.send({ name, email });
});
```
**Kab:** Naya data bhejna (signup form, naya post). `express.json()` zaroori.

**Teeno ka farak (interview):**
- **params** — URL ka fixed hissa (`/users/5`).
- **query** — URL ke `?` ke baad (`?search=x`).
- **body** — request ke andar chhupa data (form).

**Real-life:** Ek **courier** aaya:
- Address pe likha ghar number (params) — kis ghar jaana.
- Address pe extra note "jaldi/normal" (query) — kaise deliver.
- Andar ka parcel (body) — asli saman. 📦

---

## 5. Response + Status Codes

**Response — kya:** Server client ko jo **wapas bhejta**.
```js
res.send("text");                // text
res.json({ name: "Rahul" });     // JSON (API mein YE)
res.status(201).json({ ... });   // status + data
res.status(404).send("Not found");
```

**Status Codes — kya:** Ek number jo batata **request ka kya hua** (success? error? kya error?).

| Code | Matlab | Kab |
|------|--------|-----|
| **200** | OK | sab sahi |
| **201** | Created | naya bana |
| **400** | Bad Request | client ne galat data bheja |
| **401** | Unauthorized | login nahi |
| **403** | Forbidden | permission nahi (jaise member admin cheez chahe) |
| **404** | Not Found | cheez nahi mili |
| **500** | Server Error | server mein galti |

**Kyun:** Frontend status code se samajhta kya karna — 200 pe data dikhao, 401 pe login bhejo, 500 pe "try later".

**Real-life:** Status codes = **traffic signals + reply**. 200 = "green, ho gaya". 404 = "ye pata exist nahi karta". 500 = "hamari galti, sorry". 🚦

---

## 6. Middleware ⭐⭐ (Express ka DIL — interview must)

**Kya hai:** Middleware ek **function jo request aur response ke BEECH** chalta hai. Request aaye → middleware → phir asli route.

**Kaam kya:** Har request pe koi common kaam — check karna (login hai?), log karna, data parse karna.

```js
// Custom middleware
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);   // request log karo
  next();   // ZAROORI — agle pe bhejo
};
app.use(logger);   // sab routes pe lagega
```

**`next()` sabse zaroori:** Middleware kaam karke `next()` bulaata — "mera kaam ho gaya, ab aage bhejo". `next()` na bulaao to **request atak jaati** (hang).

**Types:**
- **Built-in:** `express.json()` (body parse).
- **Third-party:** `cors`, `morgan`.
- **Custom:** khud banaye (auth check, logging).

**Auth middleware (real example):**
```js
const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "Login karo" });
  // token verify → req.user set
  next();   // sab sahi, aage jao
};

// Route pe lagao — pehle check, phir kaam
app.get("/profile", protect, getProfile);
```

**Real-life:** Middleware = **airport security check**. 🛂 Flight (route) tak pahunchne se pehle har passenger (request) security (middleware) se guzarta — ID check (auth), bag scan (validate). Pass ho (`next()`) tabhi aage. Fail ho to rok diya.

**Project mein:** Iron Fitness `.md` ka `auth.middleware.js` (protect + authorize) — yahi.

---

## 7. REST API

**Kya hai:** REST ek **tarika (rules)** hai API banane ka — URLs + methods se data manage. MERN mein standard.

**Kaam kya:** Frontend aur backend ke beech consistent communication.

```
GET    /api/plans        → saare plans
GET    /api/plans/:id    → ek plan
POST   /api/plans        → naya plan
PUT    /api/plans/:id    → update
DELETE /api/plans/:id    → delete
```

**Rules:**
- Plural nouns (`/plans`, `/users`) — verbs nahi (`/getPlans` ❌).
- Method se kaam pata chale (GET=read, POST=create).
- Proper status codes.
- JSON data.

**Real-life:** REST = **restaurant menu ka standard format**. Har restaurant same tarike se — starter, main, dessert. Customer (frontend) ko samajhne mein aasani. 📋

---

## 8. Error Handling

**Kya hai:** Server mein galti aaye to **crash na ho**, aur client ko sahi message mile.

```js
// Async route — try/catch
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Central error middleware (SAB routes ke baad — 4 arguments)
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ msg: err.message });
});

// 404 — koi route match na ho
app.use((req, res) => res.status(404).json({ msg: "Not found" }));
```

**Kyun:** Server 24x7 chalna chahiye. Error handle na karo to ek galti se crash. Client ko bhi pata chale kya galat.

**Real-life:** Error handling = **hospital ka emergency ward**. Kuch galat ho (error) to emergency (catch) sambhal le, patient (server) bacha rahe. 🏥

---

## 9. CORS

**Kya hai:** CORS = Cross-Origin Resource Sharing. Browser ka **security rule** — ek website (React `:5173`) doosre server (API `:5000`) se data nahi le sakti, jab tak server **allow** na kare.

**Problem:** React aur Express alag ports pe chalte. React se API call karo to browser **block** kar deta ("CORS error"). Solve karna zaroori.

```bash
npm install cors
```
```js
import cors from "cors";
app.use(cors());   // sabko allow
app.use(cors({ origin: "http://localhost:5173" }));  // sirf apna frontend
```

**Real-life:** CORS = **society ka guard**. Bahar wale (doosre origin) ko andar (API) aane se rokta, jab tak resident (server) "isse aane do" na bole. 💂

---

## 10. MVC Folder Structure (pro tarika)

**Kya hai:** Sab code ek file mein nahi — **kaam ke hisaab se alag files/folders**.

```
server/
├── index.js            ← app start
├── config/db.js        ← MongoDB connect
├── models/User.js      ← data ka structure (schema)
├── controllers/        ← LOGIC (asli kaam)
│   └── user.controller.js
├── routes/             ← ENDPOINTS (URL define)
│   └── user.routes.js
├── middleware/         ← auth, error
└── .env
```

**Flow (yaad rakho):** `route → middleware → controller → model → database → response`

**Kaise judे hain:**
```js
// controllers/user.controller.js — LOGIC
export const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// routes/user.routes.js — ROUTE
import express from "express";
import { getUsers } from "../controllers/user.controller.js";
const router = express.Router();
router.get("/", getUsers);
export default router;

// index.js — JODO
app.use("/api/users", userRoutes);
```

**Kyun:** Clean, samajhne/badalne mein aasan, team work possible. (Jaise React project mein components/pages/data alag.)

**Real-life:** MVC = **restaurant ke alag section**. Waiter (routes) order leta, chef (controller) khana banata, store room (model/DB) se saman. Har koi apna kaam — sab mila ke khana (response). 🍳

---

## ✅ Express Checklist
- [ ] Express kya, framework over Node
- [ ] server setup, `app.listen`
- [ ] **routing (GET/POST/PUT/DELETE)**
- [ ] **params vs query vs body**
- [ ] response + status codes
- [ ] **middleware + next()**
- [ ] REST API design
- [ ] error handling + 404
- [ ] CORS
- [ ] MVC structure

Interview → [interview.md](interview.md) | Next → [../5-mongodb/notes.md](../5-mongodb/notes.md)
