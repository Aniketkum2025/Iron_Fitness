# 2️⃣ React Concepts — Har Cheez Simple Hinglish Mein

> Ye file **is project (Iron Fitness)** mein concepts kahan use hue — uska quick reference hai.
>
> 📚 **Har concept ki FULL detailed explanation** (kya hai → kaam → kyun → real-life example)
> ab yahan hai: **[../mern-learn/2-react/notes.md](../mern-learn/2-react/notes.md)**
> Pehle wahan se concept samjho (detail mein), phir yahan dekho ki is project mein kahan laga.

---

## 1. JSX — HTML jaisa code JavaScript ke andar

JSX = JavaScript + XML. React mein hum aise likhte hain:

```jsx
const heading = <h1 className="text-white">Iron Fitness</h1>;
```

Rules:
- `class` ki jagah **`className`** likhte hain.
- Har tag band hona chahiye: `<img />`, `<br />`.
- Ek component **ek hi parent** return karega. Agar 2 cheezein return karni hain to `<>...</>` (fragment) mein daalo.

```jsx
return (
  <>
    <Navbar />
    <Home />
  </>
);
```

---

## 2. Props — component ko data dena

Props = ek component se dusre component ko value bhejna (jaise function ko argument).

```jsx
// Bhejne wala:
<TrainerCard trainer={rohit} />

// Lene wala:
function TrainerCard({ trainer }) {
  return <h3>{trainer.name}</h3>;
}
```

- `{ trainer }` = destructuring (object se seedha value nikalna).
- `{trainer.name}` = JSX ke andar JavaScript value dikhane ke liye `{ }` use karte hain.

**Project mein:** `PlanCard`, `TrainerCard`, `StatCard`, `Icon`, `Button` — sab props leti hain.

---

## 3. `useState` — cheez badalne ke liye (MOST IMPORTANT)

Jab screen pe kuch **change** hona hai (click pe, type karne pe), to normal variable kaam nahi karta. `useState` chahiye.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);   // 0 = shuruaati value

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

Samajho:
- `count` = abhi ki value (padhne ke liye).
- `setCount` = value badalne ka function. **Sirf isse badalna hai**, seedha `count = 5` mat karo.
- `setCount` call karte hi React screen dubara draw kar deta hai (re-render).

**Project mein kahan:**
- Navbar → `const [isMenuOpen, setIsMenuOpen] = useState(false)` — mobile menu khula/band.
- Trainers → `const [query, setQuery] = useState('')` — search box ka text.
- Plans → `const [cycle, setCycle] = useState('monthly')` — Monthly/Yearly toggle.
- Gallery → `const [lightboxIndex, setLightboxIndex] = useState(null)` — kaunsi photo badi khuli hai.

---

## 4. Event handling — click, type, submit

```jsx
<button onClick={() => alert('Hi')}>Click</button>

<input onChange={(e) => setQuery(e.target.value)} />

<form onSubmit={handleSubmit}> ... </form>
```

- `onClick`, `onChange`, `onSubmit` = events.
- `e` = event object. `e.target.value` = input mein jo likha hai.
- `e.preventDefault()` = form submit pe page reload rokta hai.

**Project mein:** har form (Login, Register, Contact) mein `onSubmit={handleSubmit}` aur `e.preventDefault()`.

---

## 5. Controlled input — input ko state se jodna

React mein input ki value **state** control karti hai:

```jsx
const [email, setEmail] = useState('');

<input
  value={email}                              // dikhane ke liye
  onChange={(e) => setEmail(e.target.value)} // badalne ke liye
/>
```

Isse jo bhi type karoge wo `email` state mein aata rehta hai. Poora form is tarah banta hai.

**Project mein:** Contact form, Login, Register — sab controlled inputs. `Input.jsx` component isi ko wrap karta hai (label + icon + error ke saath).

---

## 6. `.map()` — list/array ko cards mein badalna (LOOP)

Agar 8 trainers hain aur 8 cards dikhane hain, to hum haath se 8 baar nahi likhte. `.map()` loop chalata hai:

```jsx
{trainers.map((trainer) => (
  <TrainerCard key={trainer.id} trainer={trainer} />
))}
```

Samajho:
- `.map()` array ke **har item** pe ek baar chalta hai.
- Har item ke liye ek card (JSX) return karta hai.
- **`key`** zaroori hai — React ko batata hai kaunsa card kaunsa hai (unique honi chahiye, isliye `id`).

**Project mein har jagah:** trainers list, classes, plans, gallery, nav links, footer links, stats — sab `.map()` se bante hain.

> Ye "loop" ka React tarika hai. Normal `for` loop bhi chal sakta hai lekin JSX ke andar `.map()` sabse aasan hai.

---

## 7. Conditional rendering — condition pe dikhana/chupana

Kabhi kuch tabhi dikhana hai jab koi condition sahi ho.

**(a) `&&` — sahi hua to dikhao:**
```jsx
{error && <p className="text-red-400">{error}</p>}
```
`error` hai to `<p>` dikhega, warna kuch nahi.

**(b) Ternary `? :` — ya ye ya wo:**
```jsx
{isOpen ? <Menu /> : <Button />}
```
`isOpen` true → Menu, false → Button.

**(c) className mein condition:**
```jsx
className={isActive ? 'bg-[#E02D00] text-white' : 'text-slate-400'}
```
Active tab orange, warna grey. (Filters, tabs, NavLink sab aise.)

**Project mein:** Trainers ka "No results" empty state, Plans popular badge, form errors, Gallery lightbox — sab conditional.

---

## 8. `useMemo` — heavy calculation ko yaad rakhna (optimization)

Jab kisi list ko filter/search karna ho, har render pe dubara calculate na ho isliye:

```jsx
const filtered = useMemo(() => {
  return trainers.filter((t) => t.name.includes(query));
}, [query]);   // sirf jab `query` badle tab dubara calculate
```

- `[query]` = **dependency**. Isme jo hai wahi badle to hi calculation dubara hoti hai.
- Warna purana result reuse hota hai (fast).

**Project mein:** Trainers filter, Classes filter, Gallery filter, Members search — sab `useMemo`.

---

## 9. `useEffect` — component load hote hi / kuch badalne pe kaam karna

Jab page khule tab koi side-kaam karna ho (jaise event listener lagana, scroll pe kuch karna):

```jsx
useEffect(() => {
  const onScroll = () => setIsScrolled(window.scrollY > 20);
  window.addEventListener('scroll', onScroll);

  return () => window.removeEventListener('scroll', onScroll); // cleanup
}, []);   // [] = sirf ek baar (page load pe)
```

- Andar wala function = jo karna hai.
- `return () => {...}` = **cleanup** (jab component band ho to listener hata do — warna memory leak).
- `[]` = dependency array. Khali = ek baar. `[query]` = jab query badle.

**Project mein:**
- Navbar → scroll pe compact + mobile menu khule to background scroll lock.
- Gallery/Modal → Esc key + arrow keys sunna, background scroll lock.
- About/StatsCounter → **IntersectionObserver** (niche padho).

---

## 10. IntersectionObserver — scroll karke aane pe animation

About page ke stats (4,500+ members) tab count-up karte hain jab wo screen pe **dikhte** hain. Ye browser ka tool hai:

```jsx
const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) setVisible(true); // ab count-up chalu
});
observer.observe(node);
```

Phir `requestAnimationFrame` se number 0 se target tak badhta hai.

**Project mein:** `StatsCounter.jsx`, About page ke stats.

---

## 11. Router hooks — URL se data lena

```jsx
import { useParams, useSearchParams, useLocation } from 'react-router-dom';

const { id } = useParams();              // /trainers/5 → id = "5"
const [params] = useSearchParams();      // /reset?token=abc → params.get('token')
const { pathname } = useLocation();      // abhi ka URL (title set karne ke liye)
```

**Project mein:**
- TrainerDetail → `useParams()` se `id` lekar sahi trainer dhundta hai.
- ResetPassword → `useSearchParams()` se `?token=` padhta hai.
- Layouts → `useLocation()` se page title set karte hain.

---

## 12. Custom SVG Icon system

Icons ke liye alag library nahi — apna `Icon` component:

```jsx
<Icon name="dumbbell" className="h-5 w-5 text-[#E02D00]" />
```

- Saare icon "raste" (SVG path) `data/icons.js` mein hain.
- `Icon.jsx` naam lekar sahi path dikha deta hai.
- Faayda: sab jagah ek jaise icons, crisp (kabhi blur nahi), color CSS se badalta hai.

---

## 13. Chhoti chhoti aur cheezein

| Cheez | Matlab |
|-------|--------|
| `const` / `let` | Variable banana. `const` = badlega nahi, `let` = badlega. |
| Arrow function `() => {}` | Chhota function likhne ka tarika. |
| Template string `` `₹${price}` `` | String ke andar variable daalna (backtick + `${}`). |
| `.filter()` | Array mein se sirf matching items rakhna. |
| `.reduce()` | Array ko ek value mein badalna (jaise total jodना). |
| `.slice(0, 4)` | Array ke pehle 4 items lena. |
| `.toLocaleString('en-IN')` | Number ko `2,799` format mein dikhana. |
| `?.` (optional chaining) | Agar cheez hai to lo, warna crash mat karo: `user?.name`. |
| `??` (nullish) | Left khali ho to right use karo: `name ?? 'Guest'`. |
| `{...obj}` (spread) | Object copy + kuch badalna: `{...form, email: 'x'}`. |

---

## 🧠 Ek page ka pattern (yaad rakhne layak)

Har interactive page aise banta hai:

```jsx
function Page() {
  // 1. STATE — kya badlega
  const [query, setQuery] = useState('');

  // 2. DERIVED — state se nikla data
  const filtered = useMemo(() => list.filter(...), [query]);

  // 3. HANDLERS — click/submit pe kya
  const handleClick = () => setQuery('');

  // 4. UI — JSX (map + condition ke saath)
  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      {filtered.map((item) => <Card key={item.id} {...item} />)}
      {filtered.length === 0 && <p>Kuch nahi mila</p>}
    </div>
  );
}
```

Ab har page ki detail → [3-pages-notes.md](3-pages-notes.md)
