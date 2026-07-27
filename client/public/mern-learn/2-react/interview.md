# 💼 React.js — Interview Questions

> ⭐ = bahut common. Zubani bolke practice karo.

---

## Basics

**Q. React kya + kyun? ⭐**
UI library. Component-based, reusable, declarative, Virtual DOM se fast, bada ecosystem.

**Q. Library vs Framework — React kya?**
React **library** hai (sirf UI). Framework (Angular) poora structure deta. React mein routing/state alag se add karte.

**Q. JSX kya? ⭐**
JavaScript + HTML syntax. Browser samajhta nahi — Babel normal JS (`React.createElement`) mein convert karta.

**Q. Virtual DOM kya? Kaise fast? ⭐⭐**
Real DOM ki memory copy. State badle → nayi virtual copy → purani se compare (**diffing/reconciliation**) → sirf **jo badla wahi** real DOM mein. Real DOM update slow, isliye fast.

**Q. Component types?**
Functional (function + hooks — modern) aur Class (`this.state`, lifecycle — purana).

**Q. Props vs State? ⭐⭐ (SABSE COMMON)**
Props — parent se aata, read-only, child badal nahi sakta. State — component ka apna, badal sakta (`useState`), badle to re-render.

**Q. `key` prop kyun? ⭐**
List items ko unique pehchान. React efficiently update karta, warna galat re-render. Index avoid.

**Q. Controlled vs Uncontrolled component? ⭐**
Controlled — value state se (`value`+`onChange`). Uncontrolled — DOM value rakhta, `ref` se padho.

**Q. Fragment (`<>`) kyun?**
Extra `<div>` bina multiple elements return karne ke liye.

**Q. Re-render kab hota? ⭐**
Jab state ya props badle, ya parent re-render ho.

---

## Hooks ⭐⭐

**Q. Hooks kya? Rules? ⭐**
Functional components ko state/features dete. Rules: (1) top-level pe call (loop/if ke andar nahi), (2) sirf React function/custom hook mein.

**Q. useState kaise kaam karta? ⭐**
`[value, setter]`. Setter call → re-render. Seedha mat badlo. Functional update: `setX(prev => prev+1)`.

**Q. useEffect + dependency array? ⭐⭐**
Side effects (API, timer, listener). `[]` = mount pe ek baar. `[x]` = x badle. Nothing = har render. `return () => {}` = cleanup.

**Q. useEffect cleanup kab chalti?**
Component unmount pe, aur agle effect run se pehle. Listener/timer hatane ke liye.

**Q. Infinite loop useEffect mein kyun? ⭐**
Effect mein state set + wahi state (ya missing) dependency mein. Fix: sahi deps.

**Q. useMemo vs useCallback? ⭐**
useMemo — value cache. useCallback — function cache. Dono deps pe depend.

**Q. useRef ka use? ⭐**
DOM pकड़ना (focus), ya value rakhna jo re-render na kare (timer id, prev value).

**Q. useContext kya solve karta? ⭐**
Prop drilling. Global data (user/theme) kahin bhi seedha.

**Q. useReducer kab useState pe?**
Complex state (kai fields/actions), ya next state purani pe depend karta ho.

**Q. Custom hook kya + faayda? ⭐**
Apna reusable hook (`useFetch`). Logic ek jagah, DRY code.

---

## Advanced

**Q. Prop drilling + hal? ⭐**
Data kai levels props se bhejna. Hal: Context API / Redux.

**Q. React.memo kya?**
Component ko re-render se bachata agar props same. Performance.

**Q. Lifting state up? ⭐**
Shared state ko common parent mein rakhna, props se child ko.

**Q. Lazy loading / code splitting? ⭐**
`lazy(() => import(...))` + `Suspense`. Bundle chhote chunks mein, fast load.

**Q. Reconciliation kya?**
Virtual DOM diffing algorithm — kya badla ye decide karke real DOM update.

**Q. Redux kya (short)?**
Global state management library. Store (ek jagah state), actions, reducers. Bade apps. Modern: Redux Toolkit.

**Q. Class lifecycle vs hooks?**
`componentDidMount` = `useEffect(()=>{},[])`. `componentDidUpdate` = `useEffect(()=>{},[dep])`. `componentWillUnmount` = cleanup return.

**Q. Keys ke bina list?**
Warning + galat updates (items mix up).

**Q. Synthetic event kya?**
React ka wrapper over browser events — cross-browser consistent (`onClick` etc.).

---

## Router

**Q. Link vs `<a>`? ⭐**
`Link` — SPA navigation, no reload, state safe. `<a>` — full page reload.

**Q. useParams / useNavigate / Outlet?**
`useParams` — URL dynamic part. `useNavigate` — code se navigate. `Outlet` — nested child render.

**Q. SPA kya?**
Single Page Application — ek HTML, JS se content badalta, no full reloads. React SPA hai.

---

## 🎯 Top 10 zaroor yaad

1. Props vs State
2. Virtual DOM + reconciliation
3. useState + re-render
4. useEffect + deps + cleanup
5. map + key
6. useMemo vs useCallback
7. useContext (prop drilling)
8. Controlled inputs
9. Custom hooks
10. Router (Link, params, Outlet)

Next → [../3-nodejs/notes.md](../3-nodejs/notes.md)
