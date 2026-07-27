# 💼 MERN Full-Stack — Interview Questions

> Integration, Auth, Deployment. ⭐ = bahut common.

---

## MERN & Architecture

**Q. MERN stack kya hai? ⭐**
MongoDB (DB), Express (backend framework), React (frontend), Node (JS runtime). Ek language (JS) se full-stack app.

**Q. MERN app mein data ka flow? ⭐**
React (axios) → Express route → controller → Mongoose model → MongoDB → JSON wapas → React UI update.

**Q. Frontend aur backend alag kyun (ports)?**
Separation of concerns. React UI (5173), Express API (5000). Alag deploy, scale, maintain. CORS se jodते.

**Q. REST API kya + kyun MERN mein?**
Frontend-backend ke beech standard communication (URLs + methods + JSON). React kahin bhi (web/mobile) same API use kar sakta.

---

## Authentication ⭐⭐

**Q. Authentication vs Authorization? ⭐⭐**
Authentication — **tum kaun ho** (login/identity). Authorization — **tum kya kar sakte ho** (permissions/roles). Pehle authenticate, phir authorize.

**Q. JWT kya + kaise kaam karta? ⭐⭐ (SABSE COMMON)**
JSON Web Token. Login sahi → server signed token deta (`header.payload.signature`). Client localStorage mein rakhta, har request mein `Authorization: Bearer token` bhejta. Server verify karta. **Stateless** — session store nahi.

**Q. JWT ke 3 parts?**
Header (algorithm), Payload (data — id, role), Signature (secret se verify).

**Q. Password kaise store karte? ⭐**
Kabhi plain nahi. **bcrypt** se hash (one-way). Login pe `bcrypt.compare()`. Salt rounds security badhaते.

**Q. Hashing vs Encryption?**
Hashing — one-way (wapas nahi), password ke liye. Encryption — two-way (key se decode), data transfer ke liye.

**Q. Token kahan store karein — localStorage vs cookie?**
localStorage — simple (par XSS risk). httpOnly cookie — zyada safe (JS access nahi). Interview mein trade-off batao.

**Q. Protected route kaise banate (backend)? ⭐**
Middleware jo token verify kare, `req.user` set kare, phir `next()`. Route se pehle lagta: `router.get("/profile", protect, handler)`.

**Q. Protected route frontend mein?**
`ProtectedRoute` component — token check, na ho to `<Navigate to="/login" />`.

**Q. Role-based access kaise? ⭐**
`authorize(...roles)` middleware — `req.user.role` check. Admin routes: `protect, authorize("admin")`.

**Q. Refresh token kya?**
Access token short-lived (15 min). Refresh token long-lived — naya access token banane ke liye. Security + UX balance.

---

## Integration

**Q. CORS error kyun aata + hal? ⭐**
Browser dusre origin (5173→5000) block karta. Hal: backend mein `cors` middleware + frontend origin allow.

**Q. axios interceptor kya?**
Har request/response ke beech code. Use: har request mein token attach, ya 401 pe auto-logout.

**Q. Environment variables kyun (.env)? ⭐**
Secrets (DB URL, JWT secret, API keys) code se bahar. React mein `VITE_` prefix. Git mein `.env` nahi.

**Q. `express.json()` frontend se data ke liye kyun?**
POST/PUT ka JSON body parse karke `req.body` banata. Bina iske undefined.

**Q. Error frontend tak kaise dikhate?**
Backend proper status + message (`res.status(400).json({msg})`). Frontend `catch` mein `err.response.data.msg` dikhaye.

---

## Deployment & Tools

**Q. MERN app kahan deploy? ⭐**
Frontend — Vercel/Netlify. Backend — Render/Railway. DB — MongoDB Atlas.

**Q. Production build kya?**
`npm run build` — optimized/minified files (`dist/`). Chhota, fast. Vercel ye serve karta.

**Q. `.gitignore` mein kya?**
`node_modules/`, `.env`, `dist/`, logs. Secrets aur auto-generated cheezein.

**Q. Git branch kyun?**
Features alag branch mein — main safe. Test hone pe merge. Team work ke liye zaroori.

---

## Practical / Project

**Q. Ek MERN project explain karo. ⭐**
"Gym management app — React frontend (33 pages: public site, member + admin dashboards), Express+Node backend, MongoDB. JWT auth, role-based access (admin/member), Razorpay payments, QR attendance. Frontend mein reusable components + clean data layer."

**Q. Sabse mushkil kya laga / kaise solve?**
Apna real example — jaise "auth flow (JWT + protected routes frontend+backend), pehli baar confuse hua, docs + practice se samajh aaya."

**Q. Scalable app kaise banate?**
Clean folder structure (MVC), reusable code, pagination, indexes, caching, env config, error handling dono taraf.

---

## 🎯 Top 8 (zaroor yaad)

1. MERN data flow
2. Authentication vs Authorization
3. **JWT kaise kaam karta**
4. bcrypt password hashing
5. Protected + role routes
6. CORS + hal
7. axios interceptor + .env
8. Deployment (Vercel + Render + Atlas)

---

## 🏁 Interview final tips

1. **Projects ache se yaad rakho** — 90% sawaal wahi se.
2. Confuse ho to sochke bolo, chup mat raho.
3. "Nahi aata" ke bajaye "abhi seekh raha, par ye samajhta hoon..."
4. **Confidence** — tumne banaya hai, tum jaante ho.
5. Code likhne ko bole to comment karke socho.
6. STAR method (Situation-Task-Action-Result) project batane mein.

**All the best! Tum kar loge. 💪🔥**
