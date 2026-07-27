# 2️⃣ Admin ke Khaas Concepts

> Admin dashboard "data manage" karna hai — tables, filters, pagination, modal (CRUD), charts.
>
> 📚 **Concepts ki FULL detail (useState, useMemo, map, etc.):**
> **[../mern-learn/2-react/notes.md](../mern-learn/2-react/notes.md)**
> Yahan sirf admin ke data-management patterns ka quick reference hai.

---

## 1. 📋 Table + Search + Filter + Pagination (ek saath)

Members page iska best example hai. 4 cheezein ek saath:

```jsx
const [query, setQuery] = useState('');       // search text
const [status, setStatus] = useState('All');  // filter chip
const [page, setPage] = useState(1);          // kaunsa page

// filter + search dono lagao
const filtered = useMemo(() => {
  return members.filter(m => {
    const matchStatus = status === 'All' || m.status === status;
    const matchQuery  = m.name.toLowerCase().includes(query.toLowerCase());
    return matchStatus && matchQuery;
  });
}, [members, query, status]);

// pagination — sirf 6 per page
const PAGE_SIZE = 6;
const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
```

- `.filter()` → matching rows.
- `.slice(start, end)` → us page ke sirf 6 rows.
- `Math.ceil()` → total pages (upar round).
- `<Pagination page={page} totalPages={totalPages} onChange={setPage} />`

---

## 2. 🗔 Modal — Add/Edit/Confirm popup (CRUD)

CRUD = **C**reate, **R**ead, **U**pdate, **D**elete. Modal add/edit ke liye:

```jsx
const [modalOpen, setModalOpen] = useState(false);
const [editing, setEditing] = useState(null);   // null = add, object = edit
const [form, setForm] = useState(EMPTY);

// ADD
const openAdd = () => { setEditing(null); setForm(EMPTY); setModalOpen(true); };

// EDIT
const openEdit = (m) => { setEditing(m); setForm(m); setModalOpen(true); };

// SAVE — add ya update
const save = () => {
  if (editing) {
    setMembers(cur => cur.map(m => m.id === editing.id ? {...m, ...form} : m)); // UPDATE
  } else {
    setMembers(cur => [{ id: newId, ...form }, ...cur]);                         // CREATE
  }
  setModalOpen(false);
};

// DELETE
const remove = (id) => setMembers(cur => cur.filter(m => m.id !== id));
```

Samajho:
- **Ek hi modal** add aur edit dono ke liye — `editing` null hai to add, warna edit.
- `.map()` → update (matching id badlo).
- `.filter()` → delete (matching id hatao).
- Spread `[...]` / `{...}` → nayi copy (immutable).

> Ye poora data browser ki memory mein hai (`useState`). Refresh pe reset. Real
> app mein API call hoti hai (comment likha hai kahan).

---

## 3. 🔀 Toggle switch (ManagePlans, Settings)

On/Off switch — asli checkbox nahi, styled button:

```jsx
<button onClick={() => toggle(id)} className={enabled ? 'bg-[#E02D00]' : 'bg-white/15'}>
  <span className={enabled ? 'left-[22px]' : 'left-0.5'} />  {/* gol_a knob slide */}
</button>
```

State badalte hi knob left/right slide karta hai (CSS `transition`).

---

## 4. 📊 Charts — bina library, sirf SVG/CSS

### (a) Bar chart (revenue) — CSS height se
```jsx
{revenueByMonth.map(row => (
  <div style={{ height: `${(row.value / max) * 100}%` }} className="bg-[#E02D00]" />
))}
```
Har bar ki height = value ka percentage. Bas!

### (b) Line chart (member growth) — SVG polyline
```jsx
<svg viewBox="0 0 320 140">
  <path d="M0,120 L64,90 L128,100 ..." stroke="#E02D00" fill="none" />
</svg>
```
- Har point ka `x,y` calculate karke ek "path" string banate hain.
- `M` = move (shuru), `L` = line to (agla point).
- Neeche gradient fill + points (circles).

### (c) Distribution bars — percentage width
```jsx
<div style={{ width: `${pct}%`, backgroundColor: color }} />
```

> **Kyun no library?** Halka bundle, poora control, aur seekhne mein aasan.

---

## 5. 📷 Live QR Scanner (ScanPage)

`QrScanner.jsx` — camera-style box with scanning animation.

```jsx
useEffect(() => {
  if (!scanning) return;
  let raf, start;
  const tick = (now) => {
    const pct = ((now - start) / 1800) * 100;   // 1.8 sec mein poora
    setProgress(pct);
    if (pct < 100) raf = requestAnimationFrame(tick);
    else onScan();                                // member "detect" ho gaya
  };
  raf = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(raf);
}, [scanning]);
```

- Scan line upar se niche jaati hai (`requestAnimationFrame` = smooth animation).
- 1.8 sec baad `onScan()` → member check-in ho jaata hai.
- Session log mein add hota hai.

**Sahi behaviour:** Ye **attendance check-in** ka scanner hai (reception pe), login ka nahi.

> Asli app mein `html5-qrcode` library se real camera lagegi. Comment hai.

---

## 6. 📥 Inbox + detail (Messages) — master-detail pattern

Ek taraf list, dusri taraf selected message ki detail:

```jsx
const [activeId, setActiveId] = useState(messages[0].id);
const active = messages.find(m => m.id === activeId);  // selected message
```

- List item click → `setActiveId(id)` + mark read.
- `.find()` → us id ka poora message.
- Reply box + delete.

Ye pattern email apps (Gmail) jaisa hai.

Aage → [3-pages-notes.md](3-pages-notes.md)
