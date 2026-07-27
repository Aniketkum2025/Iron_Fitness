# 🌐 Public Website — Notes (Hinglish)

> Iron Fitness ke **Public Website** ka poora front-end samajhne ke liye notes.
> Yahan har cheez simple Hinglish mein hai — page by page, concept by concept.

---

## 📁 Is folder mein kya-kya hai

| File | Kya milega |
|------|-----------|
| [1-setup-aur-packages.md](1-setup-aur-packages.md) | Project setup, packages (React, Vite, Tailwind, Router), folder structure, `npm` commands |
| [2-react-concepts-hinglish.md](2-react-concepts-hinglish.md) | Saare React concepts — component, props, `useState`, `useEffect`, `useMemo`, `.map()`, loop, condition, event, form — **kaise aur kyun use karte hain** |
| [3-pages-notes.md](3-pages-notes.md) | **Page by page** — Home, About, Trainers, Classes, Plans, Gallery, Contact, Login, Register waghairah, har page mein kya use hua |

---

## 🧭 Public Website mein kaunse pages hain

**Public pages** (`src/pages/public/`):
1. **Home** — landing page (hero + saare sections)
2. **About** — hamari kahani, team, stats
3. **Trainers** — coach listing (filter + search)
4. **TrainerDetail** — ek trainer ki full detail (`/trainers/:id`)
5. **Classes** — classes + weekly timetable
6. **Plans** — membership pricing + comparison table + FAQ
7. **Gallery** — photo gallery + lightbox
8. **Contact** — enquiry form + map
9. **NotFound** — 404 page

**Auth pages** (`src/pages/auth/`):
10. **Login**
11. **Register**
12. **ForgotPassword**
13. **ResetPassword**

**Shared layout** (`src/components/layout/`):
- **Navbar** — upar wala menu (har public page pe)
- **Footer** — niche wala footer

---

## 🎯 Ek line mein: Public Website kaise banta hai

```
main.jsx  →  App.jsx (BrowserRouter)  →  AppRoutes.jsx (saare routes)
   →  PublicLayout (Navbar + <Outlet/> + Footer)
   →  koi bhi page (Home/About/...)  →  data/data.js se data leta hai
```

Ab detail ke liye upar wali files padho. 👆
