# 💼 Express.js — Interview Questions

> ⭐ = bahut common.

---

**Q. Express kya hai? ⭐**
Node ke upar minimal web framework. Server, routing, middleware aasan banata. REST API ke liye popular.

**Q. Middleware kya? ⭐⭐ (SABSE COMMON)**
Request aur response ke beech chalne wala function `(req, res, next)`. Auth, logging, body parsing, error handling. `next()` se agle pe.

**Q. `next()` kya karta? ⭐**
Control ko agle middleware/route pe deta. Na call karo to request atak jaati (hang).

**Q. Middleware types?**
Built-in (`express.json`), third-party (`cors`, `morgan`), custom (khud ke — auth), error-handling (4 args).

**Q. `req.params` vs `req.query` vs `req.body`? ⭐⭐**
- `params` — URL ka hissa (`/users/:id` → `req.params.id`).
- `query` — `?key=value` (`/search?name=x` → `req.query.name`).
- `body` — POST/PUT data (`express.json()` chahiye).

**Q. REST API kya? ⭐**
Architecture — resources ko URLs + HTTP methods se manage. Stateless, JSON, proper status codes.

**Q. HTTP methods? ⭐**
GET (read), POST (create), PUT (full update), PATCH (partial), DELETE (remove).

**Q. Status codes? ⭐**
200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 500 Server Error.

**Q. `express.json()` kya karta? ⭐**
Incoming JSON request body ko parse karke `req.body` mein object banata. Bina iske `req.body` undefined.

**Q. CORS kya + hal? ⭐**
Browser security — dusre origin se request block. Hal: `cors` middleware se allow.

**Q. `app.use()` vs `app.get()`?**
`app.use()` — middleware (sab methods/paths). `app.get()` — sirf GET request specific path pe.

**Q. Route handler kya?**
`(req, res) => {}` function jo specific route pe chalta.

**Q. Error handling middleware kaise pehchane?**
4 arguments: `(err, req, res, next)`. Express isse error handler samajhta. Routes ke **baad** rakhо.

**Q. `express.Router()` kya?**
Routes ko alag file mein modular banana. `const router = express.Router()` → `app.use("/api/users", router)`.

**Q. MVC pattern kya? ⭐**
Model (data/schema), View (frontend), Controller (logic). Code organized: routes → controllers → models.

**Q. Authentication middleware kaise?**
Custom middleware jo token verify kare, `req.user` set kare, phir `next()`. Protected routes se pehle lagta.

**Q. `app.listen()` kya?**
Server ko port pe start karta, requests sunne lagta.

**Q. Query string vs route params kab?**
Params — specific resource (`/users/5`). Query — filter/search/pagination (`/users?page=2&sort=name`).

**Q. Static files kaise serve?**
`app.use(express.static("public"))` — images/CSS/HTML directly.

**Q. Express vs plain Node http?**
Express — kam code, routing/middleware built-in, clean. Plain http — sab manually likhna.

---

## 🎯 Top 7

1. Middleware + next()
2. params vs query vs body
3. REST API + HTTP methods
4. Status codes
5. express.json()
6. CORS
7. MVC + Router

Next → [../5-mongodb/notes.md](../5-mongodb/notes.md)
