# 2️⃣ Member Dashboard ke Khaas Concepts

> Ye member area ke khaas patterns ka quick reference hai.
>
> 📚 **Basic concepts (useState, useEffect, map, forms) ki FULL detail:**
> **[../mern-learn/2-react/notes.md](../mern-learn/2-react/notes.md)** — pehle wahan se samjho.
> Yahan sirf member dashboard ke interesting patterns (ring, heatmap, QR) hain.

---

## 1. 🔵 Days-left Progress Ring (SVG circle)

DashboardHome pe jo gol_ai ring "6 days left" dikhati hai — wo **SVG circle** hai, image nahi.

```jsx
<svg viewBox="0 0 36 36" className="-rotate-90">
  <circle r="15.9" stroke="rgba(255,255,255,0.1)" ... />          {/* grey background */}
  <circle r="15.9" stroke="#E02D00" strokeDasharray={`${progress}, 100`} /> {/* orange fill */}
</svg>
```

- `strokeDasharray="80, 100"` = circle ka 80% orange bhar do.
- `-rotate-90` = start upar se ho (warna dayीं se hota).
- `progress` = `(usedDays / totalDays) * 100`.

**Faayda:** koi chart library nahi, halka aur crisp.

---

## 2. 🔢 Count-up numbers (StatsCounter jaisa)

Stats jaise "18 check-ins" ek dum se nahi aate — 0 se badhte hain. (Detail public notes mein — `useEffect` + `requestAnimationFrame` + IntersectionObserver.)

---

## 3. 📊 Attendance Heatmap (grid of squares)

MyAttendance pe 5-hafte ka heatmap — har din ek chhota square (trained = orange, rest = grey).

```jsx
{attendanceHeatmap.map((week, weekIndex) => (
  <div key={weekIndex}>
    {week.map((trained, dayIndex) => (
      <span className={trained ? 'bg-[#E02D00]' : 'bg-white/10'} />
    ))}
  </div>
))}
```

- **Nested `.map()`** — pehle hafte, phir har hafte ke din.
- Data: `attendanceHeatmap` = arrays ke andar arrays (`[[true,false,...], ...]`).

> Nested map = "loop ke andar loop". Table/grid banane ka common tarika.

---

## 4. 📝 Bade form ka state (Profile, ChangePassword)

Ek object mein saare fields:

```jsx
const [form, setForm] = useState({ name: '', email: '', phone: '' });

const updateField = (field) => (event) =>
  setForm((current) => ({ ...current, [field]: event.target.value }));

<Input value={form.name} onChange={updateField('name')} />
<Input value={form.email} onChange={updateField('email')} />
```

Samajho:
- `updateField('name')` ek function **return** karta hai (function jo function deta hai).
- `{...current, [field]: value}` = purana object copy karo, sirf ek field badlo.
- `[field]` = **dynamic key** — variable ke naam se object ki property badalna.

Isse har field ke liye alag handler nahi likhna padta. 👍

---

## 5. 🔑 Password strength meter (ChangePassword)

```jsx
function scorePassword(pw) {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/\d/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  return score;   // 0 se 4
}
```

- `useMemo` → jab password badle tabhi score nikale.
- Score → `passwordStrengthLevels[score]` se label + color (Weak/Fair/Strong).
- Live checklist → `passwordRules.map(rule => rule.test(pw))` — har rule pe tick/cross.

`/[A-Z]/` etc. = **regex** (pattern match). `.test()` true/false deta hai.

---

## 6. 🔲 QR Code (QrDisplay.jsx)

MyQrCode pe jo QR dikhta hai — wo **inline SVG** hai (real encoder nahi, design ke liye).

- Member ID se ek "seeded random" pattern banta hai (har member ka alag, par fixed).
- 3 corner "eyes" + beech ke chhote squares.
- Faayda: koi library nahi, crisp, unique per member.

> Asli app mein `qrcode` library laga ke scannable QR banega. Comment likha hai.

---

## 7. 🔔 Notifications — list ko badalna (add/remove/mark)

```jsx
const [items, setItems] = useState(memberNotifications);

// sab read kar do
const markAllRead = () =>
  setItems(current => current.map(n => ({ ...n, read: true })));

// ek delete
const remove = (id) =>
  setItems(current => current.filter(n => n.id !== id));

// filter (All / Unread)
const visible = filter === 'Unread' ? items.filter(n => !n.read) : items;
```

- `.map()` → sabko badalna (mark read).
- `.filter()` → ek hataana ya filter dikhana.
- **Immutable update** — purani array badalte nahi, nayi banate hain (React ka rule).

---

## 8. Reusable StatCard

Dashboard ke chhote number boxes ek hi component se:

```jsx
<StatCard icon="calendarCheck" value="6" label="Days Left" tone="warning" />
```

`tone` (primary/success/warning/info) icon ka color decide karta hai.

Aage → [3-pages-notes.md](3-pages-notes.md)
