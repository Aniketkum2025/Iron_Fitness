# 3️⃣ Page by Page Notes — Public + Auth

> Har page mein: **kya dikhta hai**, **kaunse concept use hue**, **data kahan se aata hai**.

---

## 🔝 Navbar (`components/layout/Navbar.jsx`)

**Kya:** Upar chipka hua menu — logo, 7 links (Home, About, Trainers, Classes, Plans, Gallery, Contact), Login/Join buttons.

**Concepts:**
- `useState` × 2 → `isMenuOpen` (mobile menu), `isScrolled` (scroll pe compact).
- `useEffect` → scroll sunna + mobile menu khule to `document.body` scroll lock.
- `NavLink` → active page orange highlight (underline).
- `.map(navLinks)` → links data se bante hain.
- Responsive: `xl:flex` desktop menu, `xl:hidden` mobile hamburger.

**Data:** `navLinks` (`data/public/navigation.js`).

---

## 🔻 Footer (`components/layout/Footer.jsx`)

**Kya:** 4 columns (brand+socials, Explore, Membership, Get In Touch), "Join Now" banner, bottom bar.

**Concepts:**
- `.map()` × kai baar → link columns, socials, contact details.
- Chhota helper component `LinkColumn` (ek column ka reusable tukda).

**Data:** `footerExplore`, `footerMembership`, `footerAccount`, `socialLinks`, `footerContact` (`data/public/navigation.js`).

---

## 🏠 Home (`pages/public/Home.jsx`)

**Kya:** Landing page. 11 sections order mein:
Hero → Stats → Features → Facilities → Classes → Trainers → Plans → Gallery → Testimonials → About → Contact.

**Kaise bana:** Home khud chhota hai — ye sirf **components ko jodता** hai (composition):
```jsx
<Hero /> <StatsCounter /> <Features /> <ProgramsGrid /> <TrainersPreview /> <PricingPreview /> <Testimonials />
```
Baaki 2-3 sections (Facilities, Gallery, About, Contact) Home ke andar inline hain.

**Concepts:** component composition, `.map()` (facilities, gallery, contact cards), `Link`.

**Data:** `facilities`, `galleryImages`, `Contacts`, `homeAboutHighlights` (`data/public/home.js`).

### Home ke andar ke components:
- **Hero.jsx** — full-screen banner, headline, 2 buttons, quick facts, scroll cue. Data: `heroQuickFacts`.
- **StatsCounter.jsx** — 4 numbers count-up animation. Concepts: `useState` + `useEffect` + `IntersectionObserver` + `requestAnimationFrame`. Data: `homeStats`.
- **Features.jsx** — 6 "why choose us" cards. Data: `features`.
- **ProgramsGrid.jsx** — 4 classes preview. Data: `classes`, `intensityStyles`, `trainers`.
- **TrainersPreview.jsx** — 4 trainers (reuse `TrainerCard`). Data: `trainers`.
- **PricingPreview.jsx** — 3 plans (reuse `PlanCard`). Data: `plans`.
- **Testimonials.jsx** — 3 reviews, star rating (`Array.from({length: rating}).map`). Data: `testimonials`.

---

## ℹ️ About (`pages/public/About.jsx`)

**Kya:** Page hero, Our Story (image collage), Mission/Vision/Values, animated stats, Why Us (6), timeline (2013→2025), team (4), CTA.

**Concepts:**
- **Custom hook** `useCountUp` (khud banaya) — number 0 se target tak.
- `useRef` + `IntersectionObserver` + `useState` → stats scroll pe start.
- `.map()` → pillars, reasons, team, milestones.
- Breadcrumb (`Home › About`).

**Data:** `aboutPillars`, `aboutStats`, `aboutReasons`, `aboutTeam`, `aboutMilestones` (`data/public/about.js`).

---

## 👤 Trainers (`pages/public/Trainers.jsx`)

**Kya:** Hero, highlights strip, **filter chips** (Strength/Cardio/…), **search box**, trainer grid, empty state, CTA.

**Concepts (IMPORTANT — filter + search):**
- `useState` → `activeSpec` (chip) + `query` (search).
- `useMemo` → dono filter combine karke matching trainers.
- `.filter()` → specialization + naam match.
- Conditional → `filtered.length > 0 ? grid : "No trainers found" + Reset button`.
- `aria-pressed` → accessibility.

**Data:** `trainers`, `specializations`, `trainerHighlights`.
**Reuse:** `TrainerCard.jsx`.

---

## 🪪 TrainerDetail (`pages/public/TrainerDetail.jsx`)

**Kya:** Ek trainer ki full profile — portrait, bio, certifications, coaching approach, "other trainers".

**Concepts:**
- `useParams()` → URL se `id` (`/trainers/3`).
- `.find()` → us id ka trainer dhundna.
- Agar na mile → designed "Trainer Not Found" screen (conditional).
- `.filter()` + `.slice(0,4)` → baaki trainers.

**Data:** `trainers`. **Reuse:** `TrainerCard`.

---

## 🏋️ Classes (`pages/public/Classes.jsx`)

**Kya:** Class cards (category filter) + **weekly timetable** (Mon–Sun tabs).

**Concepts:**
- `useState` → `activeCategory` + `activeDay`.
- `useMemo` → category filter + selected day ki classes **time ke hisaab se sort**.
- Chhota parser: `"6:00 AM"` → minutes (taaki sort sahi ho).
- Colour-coded intensity badge (`intensityStyles` map).
- Coach naam `trainerId` se `trainers` mein dhundta hai.

**Data:** `classes`, `classCategories`, `days`, `intensityStyles`, `trainers`.

---

## 💳 Plans (`pages/public/Plans.jsx`)

**Kya:** Billing toggle (Monthly/Quarterly/Yearly), 3 plan cards, **comparison table**, **FAQ accordion**, CTA.

**Concepts:**
- `useState` → `cycle` (billing) + `openFaq` (kaunsa FAQ khula).
- Price live badalta hai cycle ke hisaab se.
- Comparison table → `.map()` rows, cell tick/cross/text (conditional).
- FAQ → accordion (`grid-rows-[1fr]/[0fr]` trick se smooth open/close).
- Table mobile pe side-scroll (`overflow-x-auto`).

**Data:** `plans`, `billingCycles`, `planComparison`, `planFaqs`. **Reuse:** `PlanCard`.

---

## 🖼️ Gallery (`pages/public/Gallery.jsx`)

**Kya:** Category filter + masonry grid + **lightbox** (photo badi karke dekhna).

**Concepts (lightbox = achha example):**
- `useState` → `activeCategory` + `lightboxIndex`.
- `useCallback` → prev/next/close functions.
- `useEffect` → keyboard (←, →, Esc) sunna + background scroll lock.
- Prev/next **wrap around** (`(index + 1) % length`).
- `useMemo` → filtered images.

**Data:** `galleryImages`, `galleryCategories`.

---

## 📞 Contact (`pages/public/Contact.jsx`)

**Kya:** Enquiry form (validation), contact cards, Google map iframe, opening hours.

**Concepts (form validation ka best example):**
- `useState` → `form` (saare fields ek object), `errors`, `status`.
- `validate()` → email regex, phone check, message minimum length.
- `handleSubmit` → `e.preventDefault()`, validate, phir fake submit (`setTimeout`).
- Success message (conditional).
- Reuse `Input`, `Button`, `ErrorMessage`, `ContactsCard`.

**Data:** `Contacts`, `contactSubjects`, `openingHours`.

> **Note:** Form abhi UI-only hai (backend nahi). Comment likha hai kahan API call aayegi.

---

## 🚫 NotFound (`pages/public/NotFound.jsx`)

**Kya:** 404 page — custom "toota barbell" SVG, bada 404, jo URL galat tha wo dikhata hai, quick links.

**Concepts:** `useLocation()` (galat URL dikhane), `.map(notFoundLinks)`.

---

## 🔐 Auth Pages (`pages/auth/`)

Sab ka pattern same: **split screen** (bायीं taraf brand image, dayीं taraf form).

### Login
- `useState` → form (email, password), remember, errors, status.
- Show/hide password (`Input` component ke andar built-in).
- Validation → email regex, password length.
- Data: `loginPerks`.

### Register
- Extra: **plan picker** (chips), **password strength meter** (0–4), confirm-password match, terms checkbox.
- `scorePassword()` → strength calculate.
- `useMemo` → strength value.
- Data: `plans`, `registerPerks`, `passwordStrengthLevels`.

### ForgotPassword
- Email daalo → "Check your inbox" confirmation (conditional 2 states).
- Security: batata nahi ki account hai ya nahi ("If an account exists…").
- Data: `forgotSteps`.

### ResetPassword
- `useSearchParams()` → URL se `?token=`.
- **Live rule checklist** (8 chars, upper+lower, number) — type karte hi tick hota hai.
- Token na ho to submit disabled + warning.
- Data: `passwordRules`, `passwordStrengthLevels`.

---

## 🧱 Reusable components (jo bar-bar use hue)

| Component | Kaam | Props |
|-----------|------|-------|
| **Button** | Har button. Link/`<a>`/button banta hai. | `variant`, `size`, `icon`, `loading`, `to` |
| **Input** | Form field (label+icon+error+password toggle) | `label`, `icon`, `error`, `type`, `textarea` |
| **Icon** | SVG icon | `name`, `className` |
| **ErrorMessage** | Success/error/info/warning box | `tone`, `message` |
| **Loader** | Loading spinner | `size`, `fullScreen` |
| **PlanCard** | Membership plan card | `plan`, `cycle` |
| **TrainerCard** | Trainer card | `trainer` |

---

## ✅ Short summary

- **Data alag, UI alag** → saara content `data/public/` mein, pages sirf dikhate hain.
- **`.map()`** har list ke liye.
- **`useState`** har badalne wali cheez ke liye.
- **`useMemo`** filter/search ke liye.
- **`useEffect`** keyboard/scroll/animation ke liye.
- **Conditional** empty states, errors, toggles ke liye.
- **Reusable components** taaki code repeat na ho.

Poora public website isi 6 cheezon ka combination hai. 🎯
