# 1️⃣ Setup, Packages aur Folder Structure

---

## 📦 Kaunse packages use kiye (aur kyun)

`client/package.json` mein ye hmain packages hain:

| Package | Kaam kya hai (Hinglish) |
|---------|--------------------------|
| **react** | UI banane ki library. Screen pe jo dikhta hai wo React banata hai. |
| **react-dom** | React ko browser ke DOM se jodta hai (`createRoot`). |
| **react-router-dom** | Ek page se dusre page pe jaana (routing). URL ke hisaab se page dikhana. |
| **tailwindcss** | CSS likhne ka fast tarika. Class names se style karte hain (jaise `bg-black text-white`). |
| **@tailwindcss/vite** | Tailwind ko Vite ke saath chalane ka plugin. |
| **vite** | Development server + build tool. `npm run dev` isi se chalta hai — bahut fast. |
| **eslint** | Code ki galtiyan pakadta hai (jaise galat hook use, unused variable). |

> **Font Awesome** bhi use hua hai (icons ke liye) — wo `index.html` mein CDN se aata hai. Lekin naye pages **SVG icons** use karte hain (`Icon.jsx`).

---

## ▶️ Project kaise chalayein

Terminal mein `client` folder ke andar:

```bash
npm install      # ek baar — saare packages download karega
npm run dev      # development server chalu (http://localhost:5173)
npm run build    # production build banata hai (dist/ folder)
npm run lint     # code check karta hai
```

---

## 🗂️ Folder structure (client/src)

```
src/
├── api/axios.js            # backend se baat karne ka setup (abhi placeholder)
├── assets/                 # images, svg
├── components/             # chhote-chhote reusable UI parts
│   ├── common/             # Button, Input, Icon, Modal, Loader, ErrorMessage, Pagination
│   ├── layout/             # Navbar, Footer, Sidebar, Topbar
│   ├── home/               # Hero, Features, ProgramsGrid, TrainersPreview, PricingPreview, Testimonials, StatsCounter
│   ├── cards/              # PlanCard, TrainerCard, StatCard, ContactsCard, OurFacilitiesCard
│   └── qr/                 # QrDisplay, QrScanner
├── data/                   # SAARA content data yahan (niche detail)
│   ├── public/             # public website ka data
│   ├── member/             # member dashboard ka data
│   ├── admin/              # admin dashboard ka data
│   ├── icons.js            # saare SVG icon paths
│   └── data.js             # "barrel" — sab ko ek jagah se export karta hai
├── hooks/                  # custom hooks (useAuth, useFetch, useDebounce)
├── layouts/                # PublicLayout, DashboardLayout, AdminLayout
├── pages/                  # asli screens (public/auth/customer/admin/showcase)
├── routes/                 # AppRoutes.jsx (routing), ProtectedRoute, RoleRoute
├── App.jsx                 # root component (router yahan lagta hai)
├── main.jsx                # entry point (React yahan start hota hai)
└── index.css               # Tailwind import
```

---

## 🧩 "Component" matlab kya?

Ek **component** = ek function jo UI ka tukda return karta hai.

```jsx
function Button() {
  return <button>Click me</button>;
}
```

- Naam hamesha **Capital letter** se (`Button`, `Navbar`) — chhote se React samajhta hai wo normal HTML tag hai.
- Ye function **JSX** return karta hai (HTML jaisa jo JavaScript ke andar likhte hain).
- Bade page bhi component hi hain (jaise `Home`, `About`).

---

## 🔀 Routing kaise kaam karta hai (react-router-dom)

**1. App.jsx** mein poore app ko `BrowserRouter` mein wrap karte hain:

```jsx
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes.jsx';

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
```

**2. AppRoutes.jsx** mein har URL ke liye ek `Route`:

```jsx
<Routes>
  <Route path="/" element={<DesignShowcase />} />

  {/* Public pages — Navbar + Footer wale layout ke andar */}
  <Route element={<PublicLayout />}>
    <Route path="/home" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/trainers/:id" element={<TrainerDetail />} />
  </Route>
</Routes>
```

- `path` = URL, `element` = us URL pe kaunsa page dikhega.
- `:id` = **dynamic** part (jaise `/trainers/1`, `/trainers/2`).
- `path="*"` = jo bhi URL match na ho (404 NotFound).

**3. PublicLayout.jsx** — Navbar aur Footer har page pe repeat na karna pade, isliye:

```jsx
function PublicLayout() {
  return (
    <>
      <Navbar />
      <main><Outlet /></main>   {/* <Outlet/> ki jagah asli page aata hai */}
      <Footer />
    </>
  );
}
```

`<Outlet/>` = "yahan child route ka page daal do". Matlab `/home` khulega to Navbar + **Home** + Footer dikhega.

---

## 🔗 Link vs `<a>` tag

Normal website mein `<a href="/about">` poora page reload karta hai. React mein hum `Link` use karte hain — **reload nahi hota**, sirf content badalta hai (fast):

```jsx
import { Link } from 'react-router-dom';

<Link to="/about">About Us</Link>
```

`NavLink` bhi hai — ye extra batata hai ki abhi kaunsa page active hai (Navbar mein current page highlight karne ke liye).

---

## 🎨 Tailwind CSS — class se style

Alag CSS file likhne ke bajaye, className mein hi style:

```jsx
<div className="bg-black text-white p-6 rounded-2xl">
  Hello
</div>
```

- `bg-black` = background black
- `text-white` = text white
- `p-6` = padding
- `rounded-2xl` = corners round
- `hover:bg-red-500` = hover pe red
- `lg:grid-cols-3` = bade screen pe 3 columns (responsive)

**Iron Fitness ka main color:** `#E02D00` (orange-red). Isliye baar-baar `text-[#E02D00]`, `bg-[#E02D00]` dikhega.

Aage padho → [2-react-concepts-hinglish.md](2-react-concepts-hinglish.md)
