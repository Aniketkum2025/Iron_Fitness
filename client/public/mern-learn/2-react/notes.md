# ⚛️ React.js — Complete Notes (Har Topic Detail Mein)

> Har topic aise likha hai: **kya hai → kaam kya → kyun/kab use → example → real-life**.
> Padh ke concept clear ho jaye. Examples Iron Fitness project se (`src/` dekh sakte ho).

---

## 📑 Topics
1. React kya hai + kyun
2. Component
3. JSX
4. Props ⭐
5. State + useState ⭐
6. Events
7. Conditional rendering
8. Lists (map + key) ⭐
9. Forms (controlled input)
10. useEffect ⭐
11. useRef
12. useMemo + useCallback
13. useContext ⭐
14. useReducer
15. Custom hooks
16. React Router ⭐
17. API calls
18. Lifting state / prop drilling
19. Performance
20. Best practices

---

## 1. React kya hai + kyun

**Kya hai:** React ek JavaScript **library** hai website ka UI (jo user dekhta hai) banane ke liye. Facebook ne banayi.

**Problem jo solve karta hai:** Purane tarike (plain JavaScript) mein jab data badalta tha, to hume khud dhundh-dhundh ke HTML update karna padta tha (`document.getElementById...`). Bade app mein ye bahut mushkil ho jaata — kya badla, kaha badla, sab track karna. React ye jhanjhat khatam karta.

**React ka jaadu:** Tum sirf batao "is data pe screen aisi dikhni chahiye". Data badle, React **khud** screen update kar deta. Isko formula mein: **UI = f(state)** — UI, data (state) ka function hai. Data badlo → UI apne aap badal jayegi.

**3 main baatein kyun React:**
- **Components** — UI ko chhote-chhote reusable tukdon mein todो (jaise Lego blocks).
- **Fast** — Virtual DOM se sirf jo badla wahi update hota (poori page nahi).
- **Bada ecosystem** — Router, forms, state — sab ke liye ready tools.

**Real-life:** Socho ek scoreboard. Purane tarike se: score badle to tum khud jaake number mitaake naya likho. React tarike se: tum bas bol do "score yahan dikhao" — score badle, board apne aap update. 🏏

---

## 2. Component

**Kya hai:** Component ek **function** hai jo UI ka ek tukda (JSX) return karta hai. Ye React ki sabse buniyaadi cheez hai — poora React components se bana hota.

**Kaam kya:** UI ko chhote reusable pieces mein todна. Ek `Button` component banao, use 100 jagah use karo. Ek `Navbar` banao, har page pe lagao.

**Kab use:** Jab bhi UI ka koi hissa alag ho ya repeat ho — usko component bana do (button, card, header, ek form).

```jsx
function Navbar() {
  return <nav>Menu</nav>;   // JSX return
}

// Use karo (HTML tag jaisa)
<Navbar />
```

**Zaroori rules:**
- Naam **Capital letter** se (`Navbar`, `Button`) — chhote naam se React normal HTML tag samajhta hai.
- Ek function = ek kaam.
- **Composition** — chhote components ko jodke bade banao. Jaise `Home` page ke andar `Hero`, `Features`, `Footer` — sab alag components.

**Real-life:** Component ek "saancha" (mould) jaisa hai. Ek baar `TrainerCard` ka saancha bana lo, phir usme alag-alag trainers daal ke jitne chahe cards banao. 🧱

**Project mein:** `Navbar`, `Footer`, `Button`, `PlanCard`, `Home` — sab components.

---

## 3. JSX

**Kya hai:** JSX ek special syntax hai jo **HTML aur JavaScript ko mila** deta. React mein hum HTML jaisa code seedha JavaScript ke andar likhte hain.

**Kaam kya:** UI ko padhne-likhne mein aasan banata. Alag HTML file + alag JS file rakhne ke bajaye, dono ek saath.

**Kyun zaroori:** Browser JSX samajhta nahi — ek tool (Babel) ise normal JavaScript mein convert karta hai. Par humein aasani ke liye JSX diya gaya.

```jsx
function Card() {
  const name = "Rohit";
  return (
    <div className="card">
      <h2>{name}</h2>       {/* {} ke andar JavaScript */}
      <p>Trainer</p>
      {5 + 5}               {/* 10 dikhega */}
    </div>
  );
}
```

**Zaroori rules (yaad rakho):**
- `class` ki jagah **`className`** (kyunki `class` JavaScript ka reserved word hai).
- Har tag **band** hona chahiye: `<img />`, `<br />`.
- Ek component **ek hi parent** return karega. 2 cheez ho to `<>...</>` (fragment) mein daalo.
- `{}` ke andar JavaScript **value/expression** aati hai (variable, calculation). Par `if` statement nahi — uske liye ternary (`? :`) use karo.

**Real-life:** JSX ek "bilingual" bhasha jaisa — jaise Hinglish (Hindi + English mila ke). HTML + JavaScript mila ke ek saath. 🗣️

---

## 4. Props ⭐ (BADA TOPIC — dhyan se)

**Kya hai:** Props (properties) = ek component se **doosre component ko data bhejne** ka tarika. Parent component apne child component ko values deta hai.

**Kaam kya:** Ek hi component ko alag-alag data ke saath dikhाna. Jaise ek `TrainerCard` component — usme props se alag trainer ka naam bhejo, to har baar alag card banega.

**Kyun zaroori:** Bina props ke, ek component sirf fixed data hi dikha sakta. Props se **same component reusable** ban jaata — ek banao, alag data ke saath 100 baar use karo.

**Kaise kaam karta (poora samjho):**

```jsx
// STEP 1: Child component jo props leta hai
function TrainerCard({ name, role, rating }) {
  return (
    <div>
      <h3>{name}</h3>       {/* props ki value use */}
      <p>{role} — {rating}⭐</p>
    </div>
  );
}

// STEP 2: Parent jo props bhejta hai
function App() {
  return (
    <>
      <TrainerCard name="Rohit" role="Strength Coach" rating={4.9} />
      <TrainerCard name="Simran" role="Yoga Coach" rating={5.0} />
    </>
  );
}
```

**Yahan kya ho raha (line by line):**
- `App` (parent) ne `TrainerCard` ko `name="Rohit"` diya.
- `TrainerCard` (child) ne `{ name }` se wo value pकड़i.
- Do baar use kiya — dono baar **alag data**, isliye **do alag cards** bane.
- Ye jo `{ name, role, rating }` hai — ye **destructuring** hai (props object se seedha values nikalna).

**3 zaroori baatein:**
1. **Props read-only hain** — child inhe **badal nahi sakta**. Sirf padh ke dikha sakta. (Agar badalna ho to state chahiye — Topic 5.)
2. **String** direct `"..."`, baaki (number, boolean, object, array) **`{}`** mein: `rating={4.9}`.
3. **`children` prop** — tag ke beech ka content:
   ```jsx
   function Box({ children }) {
     return <div className="box">{children}</div>;
   }
   <Box><p>Hello</p></Box>   // "Hello" children mein aayega
   ```

**Real-life (sabse aasan tarika samajhne ka):**
Props ek **"parcel/tiffin"** jaisa hai jo **maa (parent) apne bacche (child) ko deti** hai. 🍱
- Maa tiffin mein khana (data) daalke deti hai.
- Bacha tiffin **khol ke khana khata** (use karta) hai.
- Bacha tiffin ka khana **badal nahi sakta** (read-only) — jo maa ne diya wahi milega.
- Maa har bacche ko **alag tiffin** de sakti (alag data) — isliye har card alag dikhta.

**Ek aur example — function argument jaisa:**
Jaise normal function ko argument dete ho `add(2, 3)`, waise React component ko props dete ho `<TrainerCard name="Rohit" />`. Props bas component ke "arguments" hain. 🎯

**Project mein:** `TrainerCard` (trainer prop), `PlanCard` (plan prop), `Icon` (name prop), `Button` (variant/size props), `StatCard` (icon/value/label props).

---

## 5. State + useState ⭐⭐ (SABSE IMPORTANT)

**Kya hai:** State = component ka **apna data jo badal sakta hai**. `useState` ek "hook" (React ka function) hai jisse hum state banate hain.

**Props se farak (zaroori samjho):**
- **Props** — bahar (parent) se aata, child **badal nahi sakta** (read-only).
- **State** — component ka **apna**, component **khud badal sakta** hai.

**Kaam kya:** Jab screen pe kuch **badalna** hai — user click kare, type kare, toggle kare — tab state chahiye.

**Kyun zaroori (bada point):** Normal variable badalne se React ko **pata nahi chalta**, screen update nahi hoti. State badalne se React ko pata chal jaata → wo **screen dubara draw** karta (isko "re-render" kehte hain).

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);   // 0 = shuruaati value

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

**Line by line samjho:**
- `useState(0)` — ek state banao jiski shuruaat 0 se ho.
- Ye **do cheez** deta hai (array mein): `[count, setCount]`.
  - `count` = **abhi ki value** (padhne ke liye).
  - `setCount` = **badalne wala function**.
- `onClick` pe `setCount(count + 1)` — count 1 badhao.
- `setCount` call hote hi React **screen dubara banata** → naya count dikhta.

**3 GOLDEN RULES:**
1. **Seedha mat badlo.** `count = 5` ❌ galat. `setCount(5)` ✅ sahi. Sirf setter se badalo, warna React ko pata nahi chalega.
2. **Purani value chahiye to functional update:**
   ```jsx
   setCount((prev) => prev + 1);   // prev = purani value
   ```
3. **Object/array state — nayi copy banao (spread se):**
   ```jsx
   setForm((prev) => ({ ...prev, name: "New" }));   // purana copy + name badlo
   setList((prev) => [...prev, newItem]);           // purani list + naya item
   ```
   (Isko "immutable update" kehte — purani cheez badalne ke bajaye nayi banate.)

**Real-life (sabse aasan):**
State ek **whiteboard** jaisa hai jispe number likha hai. 🧮
- `count` = board pe abhi jo likha hai (padh sakte ho).
- `setCount` = board pe naya likhne wala marker.
- Tum board ko **haath se rub** nahi karte (`count = 5` galat) — tum **marker se** naya likhte ho (`setCount(5)`).
- Jaise hi marker se naya likha, **saare log (screen) naya number dekh lete** (re-render).

**Real example — light switch:**
```jsx
const [isOn, setIsOn] = useState(false);   // light band
<button onClick={() => setIsOn(!isOn)}>
  {isOn ? "🔆 ON" : "🌑 OFF"}
</button>
```
Click pe `isOn` ulta ho jaata, screen turant badal jaati. 💡

**Project mein:** Navbar (`isMenuOpen` — menu khula/band), Trainers (`query` — search box), Plans (`cycle` — Monthly/Yearly), Gallery (`lightboxIndex` — kaunsi photo badi).

---

## 6. Events

**Kya hai:** Events = user ki **actions** (click, type, form submit, mouse hover). React inhe handle karne ke liye special attributes deta.

**Kaam kya:** User kuch kare to uske response mein code chalाना (jaise button click pe count badhao).

```jsx
<button onClick={() => alert("Clicked!")}>Click</button>
<input onChange={(e) => setText(e.target.value)} />
<form onSubmit={(e) => { e.preventDefault(); }}>...</form>
```

**Common events:**
- `onClick` — click pe.
- `onChange` — input mein type karne pe.
- `onSubmit` — form submit pe.
- `onMouseEnter` / `onKeyDown` — hover / keyboard.

**Event object `e` (zaroori):**
```jsx
const handleClick = (e) => {
  e.preventDefault();      // default behaviour rok do (form reload rokna)
  e.stopPropagation();     // parent tak event na jaye
  console.log(e.target);   // kis element pe hua
  console.log(e.target.value);  // input ki value
};
```

**`e.preventDefault()` kyun:** Form submit hote hi browser **poora page reload** kar deta (default). React mein hume ye nahi chahiye — isliye `e.preventDefault()` se rokte hain.

**Real-life:** Event ek "doorbell" jaisa hai. Koi bell dabaye (click), to andar kuch hota (function chalta). 🔔

---

## 7. Conditional Rendering

**Kya hai:** Condition ke hisaab se UI dikhाna ya chupाna. "Agar ye sach hai to ye dikhao, warna wo".

**Kaam kya:** Situation ke hisaab se alag UI — login hai to Dashboard, nahi to Login button. Error hai to red message. List khali hai to "kuch nahi mila".

**3 tarike (sab zaroori):**

**(a) `&&` — "sach hai to dikhao":**
```jsx
{error && <p className="text-red-400">{error}</p>}
```
`error` hai (truthy) → `<p>` dikhega. Nahi → kuch nahi. (Ek taraf ki condition.)

**(b) Ternary `? :` — "ya ye ya wo":**
```jsx
{isLoggedIn ? <Dashboard /> : <Login />}
```
`isLoggedIn` true → Dashboard. False → Login. (Dono taraf.)

**(c) className mein condition — style badalna:**
```jsx
<button className={active ? "bg-red-500 text-white" : "bg-gray-500"}>
  Tab
</button>
```
Active tab red, baaki grey. (Filters, tabs mein bahut use.)

**Real-life:** Traffic signal jaisa. 🚦 Red hai to "ruko" dikhao, green hai to "chalo". Condition ke hisaab se alag.

**Project mein:** "No trainers found" empty state, form errors (`errors.name && ...`), active filter chips, plan "Popular" badge.

---

## 8. Lists — map + key ⭐⭐

**Kya hai:** Ek array (list) ko UI cards/rows mein badalna. Iske liye `.map()` use karte.

**Problem jo solve karta:** Socho 50 trainers hain. Kya 50 baar haath se `<TrainerCard>` likhoge? Nahi! `.map()` ek loop chalata — array ke **har item ke liye ek card** bana deta.

**Kaam kya:** Data (array) → UI (cards ki list). Data badle to list apne aap update.

```jsx
function TrainerList({ trainers }) {
  return (
    <div>
      {trainers.map((t) => (
        <TrainerCard key={t.id} trainer={t} />
      ))}
    </div>
  );
}
```

**Line by line:**
- `trainers.map(...)` — array ke **har trainer** pe ek baar chalega.
- Har trainer ke liye ek `<TrainerCard>` banega.
- `key={t.id}` — **har card ko unique pehchान** (zaroori!).

**`key` kya + kyun (interview question):**
- React ko batata hai **kaunsa card kaunsa** hai.
- Jab list badle (add/delete), React `key` se samajhta ki kya badla, sirf wahi update kare.
- **Unique honi chahiye** — isliye `id` use karte (index avoid karo aglist badalti ho).

**Nested map (table/grid banana):**
```jsx
{weeks.map((week) => (
  <div key={week.id}>
    {week.days.map((day) => <span key={day}>{day}</span>)}
  </div>
))}
```
Loop ke andar loop — grid/table banane ka tarika (jaise attendance heatmap).

**Real-life:** `.map()` ek **factory conveyor belt** jaisa hai. Ek taraf se kaccha maal (data array) daalो, machine har item ka ek finished product (card) bana ke dusri taraf nikaal deti. 🏭

**Project mein:** SAB lists — trainers, classes, plans, nav links, table rows, gallery images.

---

## 9. Forms — Controlled Input ⭐

**Kya hai:** Form input (textbox) jiski value **React state control** karti hai. Type karo → state badle → input mein dikhe.

**Kaam kya:** User jo type kare wo React ke paas rahe (state mein), taaki validate kar sako, submit kar sako, ya use kar sako.

**Normal HTML vs React:**
- Normal HTML: input apni value khud rakhta.
- React "controlled": input ki value **state** se aati (`value={}`), aur badalne pe state update (`onChange`).

```jsx
function LoginForm() {
  const [email, setEmail] = useState("");

  return (
    <input
      value={email}                              // state se dikhao
      onChange={(e) => setEmail(e.target.value)} // type pe state badlo
    />
  );
}
```

**Loop (do-tarfa bandhan):** Type karo → `onChange` chale → `setEmail` → state badle → `value` update → input mein dikhe. State aur input hamesha "sync" mein.

**Poora form (ek object mein saare fields):**
```jsx
const [form, setForm] = useState({ name: "", email: "" });

const update = (field) => (e) =>
  setForm((prev) => ({ ...prev, [field]: e.target.value }));

<input value={form.name} onChange={update("name")} />
<input value={form.email} onChange={update("email")} />
```
`update("name")` ek function banata jo sirf `name` field badle. Isse har field ke liye alag handler nahi likhna padta. `[field]` = **dynamic key** (variable ke naam se property).

**Real-life:** Controlled input ek "remote-controlled toy" jaisa. Toy (input) khud nahi chalta — remote (state) usko chalata. Jo remote pe hai wahi toy karta. 🎮

**Project mein:** Login, Register, Contact, ChangePassword forms.

---

## 10. useEffect ⭐⭐ (side effects)

**Kya hai:** `useEffect` ek hook hai jo **koi kaam tab karta jab component load ho ya kuch badle**. Isko "side effect" kehte — matlab UI banane ke alawa koi extra kaam.

**Kaam kya:** Aise kaam jo render ke baad hone chahiye:
- API se data lana (page khulते hi).
- Timer chalाना.
- Event listener lagana (scroll, keyboard).
- `document.title` badalna.

**Kyun zaroori:** Ye kaam seedha component ke andar nahi kar sakte (warna har render pe chalega, ya infinite loop). `useEffect` inhe **control** karta — kab chalega ye batao.

```jsx
useEffect(() => {
  // yahan kaam
  const onScroll = () => setScrolled(window.scrollY > 20);
  window.addEventListener("scroll", onScroll);

  // cleanup — component band ho to listener hatao
  return () => window.removeEventListener("scroll", onScroll);
}, []);   // dependency array
```

**3 hisse:**
1. **Function** — jo kaam karna hai.
2. **Cleanup (`return () => {}`)** — jab component band ho ya effect dubara chale, to purana kaam saaf karo (listener/timer hatao). Bina cleanup ke memory leak.
3. **Dependency array `[]`** — kab chalna hai:
   - `[]` → sirf **ek baar** (jab component pehli baar dikhe — "mount").
   - `[query]` → jab `query` **badle** tab.
   - **kuch nahi** → **har render** (khatarnaak — infinite loop ho sakta, avoid).

**API call ka pattern:**
```jsx
useEffect(() => {
  fetch(url)
    .then((r) => r.json())
    .then((data) => setData(data));
}, []);   // ek baar, page load pe
```

**Real-life:** `useEffect` ek **"jaise hi ghar aao, ye karo" list** jaisa. Jab tum ghar (component) aao, to light on karo (kaam). Jab ghar se niklo (component band), light off karo (cleanup). 🏠

**Project mein:** Navbar (scroll sunna), Gallery (keyboard ←→Esc sunna), About (count-up animation jab scroll ho).

---

## 11. useRef

**Kya hai:** `useRef` ek hook hai jo (a) **DOM element ko pकड़ने** ya (b) **koi value yaad rakhne** ke liye hai — jo badalne pe **re-render na kare**.

**State se farak:** State badle → re-render. Ref badle → **re-render nahi**. Isliye ref un cheezon ke liye jinhe screen pe dikhाना nahi, bas yaad rakhna hai.

**Kaam kya:**
- Input pe auto-focus karna.
- Timer ki id rakhna.
- Previous value yaad rakhna.

```jsx
const inputRef = useRef(null);

useEffect(() => {
  inputRef.current.focus();   // page khulते hi input pe cursor
}, []);

<input ref={inputRef} />
```

`.current` se asli element milta.

**Real-life:** Ref ek **"sticky note"** jaisa jo tum apne liye chipka lete ho — kaam ki cheez yaad rakhne ko, par usse screen pe kuch nahi badalta. 📝

---

## 12. useMemo + useCallback (performance)

**Kya hai:** Ye do hooks **speed badhane** ke liye hain. Ye "cache" karte — matlab result yaad rakh lete, baar-baar dubara calculate nahi karte.

**useMemo — VALUE yaad rakhta:**
```jsx
const filtered = useMemo(
  () => trainers.filter((t) => t.name.includes(query)),
  [query]   // sirf query badle to dubara filter karo
);
```
**Problem jo solve karta:** Har render pe filter dubara chalega (waste). `useMemo` bolta "jab tak `query` na badle, purana result reuse karo". Bade lists mein fast.

**useCallback — FUNCTION yaad rakhta:**
```jsx
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
```
Function ko dubara banne se rokta (jab child component ko function prop dete ho, tab kaam ka).

**Kab use:** Sirf jab zaroorat ho (heavy calculation, bada list). **Har jagah mat lagao** — warna faayde se zyada complexity.

**Real-life:** useMemo ek **"calculator jo answer yaad rakhe"** — same sawaal dubara pucho to turant purana answer de, dubara calculate na kare. 🧮

**Project mein:** har filter/search `useMemo` se.

---

## 13. useContext ⭐ (global data)

**Kya hai:** `useContext` se hum **data ko poore app mein kahin bhi** available kar sakte — bina props bar-bar niche bheje.

**Problem jo solve karta ("prop drilling"):** Socho logged-in user ka data App mein hai, par chahiye ek gehre andar wale component mein. Bina context ke, tumhe wo data **har beech wale component se props mein pass** karna padta (App → Layout → Sidebar → Profile). Ye thakaऊ hai. Isko "prop drilling" kehte.

**Context ka hal:** Data ko ek "global box" mein daalo, kahin se bhi seedha nikaal lo.

```jsx
// 1. Context banao
const AuthContext = createContext();

// 2. Provider se wrap karo (data yahan daalo)
function App() {
  const [user, setUser] = useState(null);
  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <Dashboard />
    </AuthContext.Provider>
  );
}

// 3. Kahin bhi seedha nikaalo
function Profile() {
  const { user } = useContext(AuthContext);   // seedha mil gaya!
  return <p>{user?.name}</p>;
}
```

**Kab use:** Jo data **poore app** ko chahiye — logged-in user, theme (dark/light), language, cart.

**Real-life:** Context ek **ghar ka "wifi"** jaisa. Router (Provider) ek jagah lagao, poore ghar mein kahin se bhi connect kar lo — har kamre mein alag-alag taar (props) nahi le jaana padta. 📶

**Project mein:** `AuthContext`, `ThemeContext`.

---

## 14. useReducer (complex state)

**Kya hai:** `useState` ka bada bhai. Jab state complex ho (kai fields, kai tarah ke updates), to `useReducer` behtar organize karta.

**Kaam kya:** Ek jagah saare "actions" (kya-kya ho sakta) define karo. Phir `dispatch` se action bhejo, state update ho.

```jsx
function reducer(state, action) {
  switch (action.type) {
    case "add":   return { count: state.count + 1 };
    case "reset": return { count: 0 };
    default:      return state;
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
dispatch({ type: "add" });   // action bhejo
```

**Kab use:** State mein kai cheezein saath badalti ho, ya updates complex ho (form with many fields, cart). Redux bhi isi idea pe.

**Real-life:** `useReducer` ek **"vending machine"** jaisa. Tum button dabao (dispatch action), machine andar apne rules (reducer) se decide karke sahi cheez (nayi state) deti. 🥤

---

## 15. Custom Hooks

**Kya hai:** Apna banaya hua hook — jab **ek hi logic kai jagah** use ho, use ek hook mein daal do. Naam `use` se shuru.

**Problem jo solve karta:** Same code (jaise data fetch karna) 5 components mein copy-paste karna bura. Custom hook mein ek baar likho, sab jagah use karo.

```jsx
function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = () => setOn((p) => !p);
  return [on, toggle];
}

// Use — jitni jagah chahe
const [open, toggleOpen] = useToggle();
const [dark, toggleDark] = useToggle();
```

**Kab use:** Repeat hone wala logic (fetch, toggle, form, debounce).

**Real-life:** Custom hook ek **"apna banaya tool"** jaisa. Jaise ek jugaad tool bana lo jo bar-bar kaam aaye — har baar naya banane ke bajaye wahi use karo. 🔧

**Project mein:** `useAuth`, `useFetch`, `useDebounce`, About ka `useCountUp`.

---

## 16. React Router ⭐⭐ (multiple pages)

**Kya hai:** React by default **single page** hai. Router ek library hai jo **kai pages** (URLs) banane deta — bina poora page reload kiye.

**Problem jo solve karta:** `/home`, `/about`, `/contact` — alag pages chahiye. Router URL ke hisaab se sahi component dikhata.

```bash
npm install react-router-dom
```

```jsx
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

<BrowserRouter>
  <nav>
    <Link to="/">Home</Link>       {/* no reload navigation */}
    <Link to="/about">About</Link>
  </nav>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="*" element={<NotFound />} />   {/* 404 */}
  </Routes>
</BrowserRouter>
```

**Zaroori cheezein:**
- **`Link` vs `<a>`:** `<a>` poora page reload karta (slow, state chala jaata). `Link` sirf content badalta (fast). **Hamesha `Link`.**
- **Dynamic URL (`:id`):**
  ```jsx
  <Route path="/trainers/:id" element={<TrainerDetail />} />
  // Andar:
  const { id } = useParams();   // /trainers/5 → id = "5"
  ```
- **Nested layout (`Outlet`):** Navbar/Footer har page pe repeat na ho:
  ```jsx
  function PublicLayout() {
    return <><Navbar /><Outlet /><Footer /></>;  // Outlet = child page yahan
  }
  ```

**Router hooks:**
- `useParams()` — URL ka dynamic part.
- `useNavigate()` — code se page badalna (`navigate("/home")`).
- `useSearchParams()` — `?token=abc` padhना.
- `useLocation()` — abhi ka URL.

**Real-life:** Router ek **TV remote** jaisa. Channel (URL) badlo, screen pe alag show (page) aaye — par TV band-chalu (reload) nahi hoti. 📺

**Project mein:** `AppRoutes.jsx`, `PublicLayout`, `DashboardLayout`, `TrainerDetail`.

---

## 17. API Calls (backend se data)

**Kya hai:** Real app mein data server (backend) se aata. `fetch` ya `axios` se API call karke data late.

**axios (aasan tarika):**
```bash
npm install axios
```
```jsx
import axios from "axios";
const api = axios.create({ baseURL: "http://localhost:5000/api" });

const res = await api.get("/plans");      // data lana
await api.post("/members", { name });     // data bhejna
```

**Full pattern (3 states — PRO tarika):**
```jsx
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
  api.get("/plans")
    .then((res) => setData(res.data))
    .catch((err) => setError(err.message))
    .finally(() => setLoading(false));
}, []);

if (loading) return <Loader />;              // data aa raha
if (error) return <p>Error: {error}</p>;     // kuch galat
if (data.length === 0) return <p>No data</p>;// khali
return <List data={data} />;                 // sab sahi
```

**Kyun 3 states:** User ko hamesha pata rahe kya ho raha — loading spinner, error message, ya "kuch nahi mila". Ye chhoti cheez tumhe **pro** banati.

**Real-life:** API call ek **restaurant order** jaisa. Order do (request), wait karo (loading), khana aaye (data) ya "out of stock" (error). 🍽️

---

## 18. Lifting State + Prop Drilling

**Lifting state up — kya:** Jab **do components** ko ek hi data chahiye, to us state ko unke **common parent** mein rakho, phir dono ko props se do.

```jsx
function Parent() {
  const [query, setQuery] = useState("");   // state parent mein
  return (
    <>
      <SearchBox setQuery={setQuery} />       {/* badalne ka function */}
      <Results query={query} />               {/* value */}
    </>
  );
}
```
Ek component search likhe, dusra results dikhaye — dono same `query` share karte.

**Prop drilling — kya:** Data ko kai levels niche props se bhejना (App → A → B → C). Bura hai (thakaऊ). **Hal: Context API** (Topic 13).

**Real-life:** Lifting state = do bacchon ke beech jhagda ho to common cheez **maa (parent) ke paas** rakho, dono ko baari-baari do. 👨‍👩‍👧‍👦

---

## 19. Performance (fast banana)

- **`key` sahi do** (id, index nahi) — list fast update.
- **`React.memo`** — component ko re-render se bachaye agar props same:
  ```jsx
  const Card = React.memo(function Card({ name }) { ... });
  ```
- **Lazy loading** — bade pages ko zaroorat pe load karo:
  ```jsx
  const Admin = lazy(() => import("./Admin.jsx"));
  <Suspense fallback={<Loader />}><Admin /></Suspense>
  ```
- **`useMemo`/`useCallback`** samajh ke (Topic 12).

**Kyun:** App fast = user khush. Bade apps mein zaroori.

---

## 20. Best Practices (pro habits)

- **Folder structure clean** — components/pages/hooks/data alag (jaise ye project).
- **Ek file = ek kaam.**
- **Data UI se alag** (`data/` folder mein content).
- **Reusable components** — code repeat mat karo.
- **Loading/error/empty states** hamesha.
- **Meaningful naam** — `handleLoginSubmit`, `isMenuOpen`.
- **Console warnings/errors zero** rakho.
- **`.env` mein secrets**, git mein nahi.

---

## ✅ React Checklist

- [ ] Component, JSX
- [ ] **Props** (parent→child, read-only, reusable)
- [ ] **useState** (badalne wala data, immutable update)
- [ ] events, controlled forms
- [ ] **map + key**, conditional
- [ ] **useEffect** (side effects, cleanup, deps)
- [ ] useRef, useMemo, useCallback
- [ ] **useContext** (global, prop drilling)
- [ ] useReducer, custom hooks
- [ ] **React Router** (Link, params, Outlet)
- [ ] API calls (loading/error/empty)
- [ ] lifting state, performance

Interview → [interview.md](interview.md) | Next → [../3-nodejs/notes.md](../3-nodejs/notes.md)
