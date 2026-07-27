# ⚡ JavaScript — Complete Notes (Har Topic Detail Mein)

> Har topic: **kya hai → kaam kya → kyun/kab → example → real-life**.
> Sab code khud chalao (browser Console F12, ya VS Code + `node file.js`).

---

## 📑 Topics
1. JavaScript kya hai
2. Variables (let/const/var)
3. Data types
4. Operators
5. Conditions
6. Loops
7. Functions
8. Array methods (map/filter/reduce) ⭐
9. Objects
10. Strings
11. Destructuring + spread + rest
12. Scope, Hoisting, Closure ⭐
13. `this` + callbacks
14. Promises + async/await ⭐
15. fetch (API)
16. Modules (import/export)
17. Error handling
18. DOM + events

---

## 1. JavaScript kya hai

**Kya hai:** JavaScript ek programming language hai jo website ko **"zinda"** banati — button click, form submit, data update, animation. HTML dhaancha deta, CSS sundar banata, **JS kaam karवाता**.

**Kaam kya:** Website ko interactive banana. Aur MERN mein — server (Node) bhi JS se, database queries bhi JS se. Ek language, poori app.

**Kahan chalti:** Browser mein (frontend) + Node ke through server pe (backend).

**Kaise chalao:**
- Browser: F12 → Console tab → likho `console.log("hi")`.
- File: `app.js` banao → terminal `node app.js`.

**Real-life:** Agar website ek insaan hai — HTML uska **dhaancha (haddiyan)**, CSS uski **shakl/kapde**, JavaScript uski **dimaag + harkatein** (jo sochti aur kaam karti). 🧠

---

## 2. Variables (let / const / var)

**Kya hai:** Variable ek **dabba (box)** hai jisme data rakhte hain, aur naam de dete hain taaki baad mein use kar sakein.

**Kaam kya:** Value ko yaad rakhna aur baar-baar use karna.

```js
let age = 25;          // badal sakta hai
const name = "Rahul";  // fix (kabhi nahi badlega)
var old = 10;          // purana tarika — AB MAT USE KARO
```

**Teeno ka farak (interview):**
- **`const`** — value **fix**. Badalne ki koshish → error. (**Default ye use karo.**)
- **`let`** — value **badal sakti**. (Jab pata ho badlegi, jaise counter.)
- **`var`** — purana, problems deta (hoisting, scope issues). **Avoid.**

**Rule:** Pehle `const` socho. Zaroorat pade tabhi `let`. `var` bilkul nahi.

**Real-life:** Variable ek **naam wala dabba** — `const` sealed dabba (nahi khulega), `let` normal dabba (cheez badal sakte). 📦

---

## 3. Data Types

**Kya hai:** Data ke alag-alag **prakaar** — number, text, true/false, list, object.

```js
let num = 10;              // Number (10, 3.14, -5)
let text = "hello";        // String (text — quotes mein)
let ok = true;             // Boolean (sirf true/false)
let empty = null;          // null — jaanbujh ke khali
let notSet;                // undefined — value di hi nahi
let list = [1, 2, 3];      // Array (list)
let user = { name: "A" };  // Object (key-value)
```

**Do category:**
- **Primitive** (simple): number, string, boolean, null, undefined. Ye value copy hoti.
- **Non-primitive** (complex): object, array, function. Ye reference (address) copy hoti.

**Check:** `typeof x` — type batata (`typeof 5` → `"number"`).

**Real-life:** Alag data types = alag **containers**. Number = calculator, String = notebook, Boolean = switch (on/off), Array = shopping list, Object = ID card (naam, age, sab ek jagah). 🗂️

---

## 4. Operators

**Kya hai:** Symbols jo values pe **kaam** karte — jodना, compare karna, logic.

```js
// Arithmetic (hisaab)
5 + 2;  5 - 2;  5 * 2;  5 / 2;  5 % 2 (remainder=1);  2 ** 3 (power=8)

// Comparison (=== USE KARO)
5 === 5      // true (value + type dono same)
5 === "5"    // false (type alag — number vs string)
5 !== 3      // true
10 > 5;  5 <= 5;

// Logical (AND/OR/NOT)
true && false   // false (dono sach ho to)
true || false   // true (koi ek sach ho to)
!true           // false (ulta)

// Nullish
null ?? "default"   // "default" (sirf null/undefined pe)
```

**`==` vs `===` (bada interview point):** `==` type badal ke compare (`5=="5"` → true, galat). `===` type bhi check (`5==="5"` → false, sahi). **Hamesha `===`.**

**Real-life:** Operators = **gani ke aur logic ke tools**. `+` calculator, `===` "kya ye same hai?", `&&` "kya dono sach?". 🧮

---

## 5. Conditions

**Kya hai:** "Agar aisa hai to ye karo, warna wo" — decisions lena.

```js
// if / else if / else
if (age >= 18) {
  console.log("adult");
} else if (age >= 13) {
  console.log("teen");
} else {
  console.log("child");
}

// Ternary (short if — React mein bahut)
const type = age >= 18 ? "adult" : "minor";

// Switch (kai fixed options)
switch (day) {
  case "Mon": console.log("Monday"); break;
  default: console.log("Other");
}
```

**Kaam kya:** Situation ke hisaab se alag code chalाना.

**Real-life:** Condition = **raste pe chauraha**. Agar signal green (condition) to aage jao, warna ruko. 🚦

---

## 6. Loops

**Kya hai:** Ek kaam **baar-baar** karna (jaise 1 se 100 tak print).

**Kaam kya:** Repeat kaam bina copy-paste ke.

```js
// for — jab kitni baar pata ho
for (let i = 0; i < 5; i++) console.log(i);   // 0,1,2,3,4

// while — jab tak condition sach
let i = 0;
while (i < 5) { console.log(i); i++; }

// for...of — array ke values pe
for (const n of [10, 20, 30]) console.log(n);

// for...in — object ke keys pe
for (const key in { a: 1, b: 2 }) console.log(key);

// break (rok do), continue (ye skip karo)
```

**React note:** UI mein loop ke liye zyादातर `.map()` (agla topic), `for` kam.

**Real-life:** Loop = **"jab tak kaam khatam na ho, karte raho"** — jaise 20 push-ups: ek counter, jab tak 20 na ho, karo. 💪

---

## 7. Functions

**Kya hai:** Ek code ka **tukda jise naam de do**, aur jab chahe **bulao** (call karo). Ek baar likho, kai baar use.

**Kaam kya:** Repeat code ko ek jagah rakhna + organize.

```js
// Normal function
function add(a, b) {
  return a + b;   // return = value wapas do
}
add(2, 3);   // 5

// Arrow function (React mein ye zyada) — YAAD RAKHO
const add = (a, b) => a + b;
const greet = (name) => `Hello ${name}`;
const sayHi = () => console.log("hi");   // bina return

// Default parameter
const power = (n, p = 2) => n ** p;   // p na do to 2

// Rest parameter (kai arguments ek array mein)
const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
sum(1, 2, 3);   // 6
```

**Parameters vs arguments:** `function add(a, b)` — `a, b` = parameters (naam). `add(2, 3)` — `2, 3` = arguments (asli value).

**Arrow function kyun React mein:** Chhota syntax + apna `this` nahi banata (jhanjhat kam). `onClick={() => ...}` har jagah.

**Real-life:** Function ek **machine/recipe** jaisa. Ek baar recipe likho (maggi banana), jab bhookh lage tab bulao. Har baar naye sire se sochna nahi padता. 🍜

---

## 8. Array Methods (map/filter/reduce) ⭐⭐ (React ke liye SABSE ZAROORI)

**Kya hai:** Array (list) pe kaam karne ke ready-made functions. In teen (map/filter/reduce) ko ache se samjho — React mein roz.

```js
const nums = [1, 2, 3, 4, 5];
```

**`.map()` — har item ko BADALKE nayi array:**
```js
nums.map((n) => n * 2);   // [2, 4, 6, 8, 10]
```
- Har item pe ek baar chalta, badalke naya deta.
- **Length same** rehti.
- **React:** data → cards ki list.

**`.filter()` — sirf MATCHING items:**
```js
nums.filter((n) => n > 2);   // [3, 4, 5]
```
- Jo condition sach kare wahi rakhta.
- **Length kam** ho sakti.
- **React:** search/filter results.

**`.reduce()` — sab ko EK VALUE mein:**
```js
nums.reduce((total, n) => total + n, 0);   // 15
```
- Sab items ko jodke/mila ke ek value (total, count).
- `0` = shuruaati value.

**Aur useful:**
```js
nums.find((n) => n === 3);       // 3 (pehla matching)
nums.forEach((n) => console.log(n));  // loop (kuch return nahi)
nums.some((n) => n > 4);         // true (koi ek?)
nums.every((n) => n > 0);        // true (sab?)
nums.slice(1, 3);                // [2, 3] (tukda)
nums.includes(3);                // true
[3,1,2].sort((a,b) => a-b);      // [1,2,3]
```

**Real-life:**
- `.map()` = **conveyor belt** — har item pe stamp laga ke aage bhejo. 🏭
- `.filter()` = **channi (sieve)** — sirf jo chahiye wahi chhaan lo. 🫗
- `.reduce()` = **juicer** — bahut saare fruit (items) daalo, ek glass juice (value) nikale. 🥤

**Project mein:** har list `.map()`, har search/filter `.filter()`, total `.reduce()`.

---

## 9. Objects

**Kya hai:** Ek cheez ki **kai properties ek jagah** — key-value pairs mein. Jaise ek user ka naam, age, city sab ek object mein.

**Kaam kya:** Related data ko group karna (bikhre variables ke bajaye).

```js
const user = {
  name: "Rahul",              // key: value
  age: 25,
  address: { city: "Noida" }, // nested object
  greet() { return "hi"; },   // method (object ke andar function)
};

// Access
user.name;              // "Rahul" (dot)
user["age"];            // 25 (bracket)
user.address.city;      // "Noida" (nested)

// Add / change / delete
user.email = "x@y.com";
delete user.age;

// Useful
Object.keys(user);      // ["name", "address", ...]
Object.values(user);    // ["Rahul", ...]
Object.entries(user);   // [["name","Rahul"], ...]
```

**Real-life:** Object ek **ID card / form** jaisa — ek insaan ki saari details (naam, age, address) ek card pe. 🪪

**MERN note:** Data hamesha objects mein aata-jaata (JSON = objects). API response, database document — sab objects.

---

## 10. Strings

**Kya hai:** Text data (naam, message, email). Quotes mein.

```js
const s = "Iron Fitness";
s.length;              // 12
s.toUpperCase();       // "IRON FITNESS"
s.toLowerCase();
s.includes("Iron");    // true (dhundhna)
s.slice(0, 4);         // "Iron" (tukda)
s.replace("Iron", "Gym");
s.split(" ");          // ["Iron", "Fitness"] (array mein todना)
s.trim();              // extra space hatao
s.charAt(0);           // "I"

// Template literal (backtick) — sabse useful
const name = "Rahul";
`Hello ${name}, age ${25}`;   // "Hello Rahul, age 25"
```

**Template literal kyun:** String ke andar variable daalne ka aasan tarika. `"Hello " + name + "!"` ki jagah `` `Hello ${name}!` ``.

**Real-life:** String methods = **text editor ke tools** — search, replace, cut, uppercase. ✂️

---

## 11. Destructuring + Spread + Rest ⭐

**Destructuring — kya:** Array/object se **seedha variables** nikalna (ek-ek karke access ke bajaye).

```js
// Object destructuring (React props aise aate!)
const user = { name: "Rahul", age: 25 };
const { name, age } = user;        // name="Rahul", age=25
const { name: n } = user;          // rename → n
const { city = "NA" } = user;      // default (na ho to "NA")

// Array destructuring (useState aise deta!)
const [first, second] = [10, 20];  // first=10, second=20
```

**Spread `...` — kya:** Array/object ko **"khol ke faila"** dena (copy/merge).
```js
const arr2 = [...arr, 4];              // purani + 4
const obj2 = { ...obj, key: "val" };   // purani copy + naya/badla
```
**React mein zaroori:** state update — `setForm({...form, name: "New"})`.

**Rest `...` — kya:** Baaki cheezein **ek mein collect** karna.
```js
const [head, ...tail] = [1, 2, 3];   // head=1, tail=[2,3]
const { id, ...rest } = user;        // id alag, baaki rest mein
```

**Spread vs Rest:** Same `...`, kaam ulta. Spread = **faila do**. Rest = **samete lo**.

**Real-life:** Destructuring = **tiffin se seedha roti-sabzi nikalna** (poora tiffin uthane ke bajaye). Spread = **saara saman table pe faila do**. Rest = **bacha saman ek thaili mein bharo**. 🍱

---

## 12. Scope, Hoisting, Closure ⭐ (interview favorite)

**Scope — kya:** Variable **kahan-kahan available** hai.
```js
let global = 1;         // sab jagah use ho sakta
function f() {
  let local = 2;        // sirf f ke andar
}
// yahan local available NAHI
```
- Global scope — sab jagah.
- Function/block scope — sirf apne andar.

**Hoisting — kya:** JavaScript declarations ko chupke se **upar utha** leta.
```js
console.log(x);   // undefined (var upar utha, par value nahi)
var x = 5;
// let/const → error (use se pehle nahi)
```

**Closure — kya (IMPORTANT):** Ek function jo apne **bahar ke variable ko "yaad" rakhe** — bahar wala function khatam hone ke baad bhi.
```js
function counter() {
  let count = 0;
  return () => ++count;   // ye function count ko yaad rakhega
}
const c = counter();
c();   // 1
c();   // 2 (count yaad raha!)
```
**Kyun important:** React ke hooks (`useState`) closure pe hi based hain. Isliye interview mein poochte.

**Real-life:** Closure = ek **backpack** jaisa. Function bahar jaate waqt zaroori cheezein (variables) backpack mein le jaata, kahin bhi use kar leta. 🎒

---

## 13. `this` + Callbacks

**`this` — kya:** `this` batata hai **kis object ne** function ko bulaya.
```js
const obj = {
  name: "A",
  say() { console.log(this.name); },  // this = obj → "A"
};
```
**Arrow function ka apna `this` nahi** — parent ka leta. Isliye React mein arrow useful (jhanjhat kam).

**Callback — kya:** Ek function jo **doosre function ko argument** mein diya jaye, baad mein chale.
```js
setTimeout(() => console.log("2 sec baad"), 2000);
[1,2,3].forEach((n) => console.log(n));   // forEach ko callback diya
button.addEventListener("click", () => alert("hi"));  // click pe callback
```

**Real-life:** Callback = **"kaam ho jaye to mujhe call karna"**. Jaise pizza order — "ban jaye to ghanti bajana" (callback). 🍕

---

## 14. Promises + async/await ⭐⭐ (SABSE ZAROORI async)

**Problem:** Internet se data lana, file padhna — inme **time lagta**. JavaScript wait nahi karta (aage chala jaata). To result kaise handle karein? → Promise + async/await.

**Promise — kya:** Ek **"vaada"** — future mein value milegi. 3 states:
- **pending** — chal raha (wait).
- **fulfilled** — mil gaya (resolve).
- **rejected** — fail hua (reject/error).

```js
const p = new Promise((resolve, reject) => {
  setTimeout(() => resolve("done"), 1000);   // 1 sec baad success
});
p.then((res) => console.log(res))      // success pe
 .catch((err) => console.log(err));    // error pe
```

**async/await — kya (clean tarika):**
```js
async function getData() {
  try {
    const res = await fetch(url);    // ruko jab tak aaye
    const data = await res.json();   // JSON banao
    console.log(data);
  } catch (err) {
    console.log("Error:", err);      // kuch galat
  } finally {
    console.log("hamesha chalega");
  }
}
```
- `await` = **"ruko, result aane do"** (par baaki app freeze nahi hoti).
- `await` sirf `async` function ke andar.
- `try/catch` = error pकड़ne ke liye.

**Real-life:** Promise = **online order tracking**. Order do → "processing" (pending) → "delivered" (fulfilled) ya "cancelled" (rejected). `await` = "package aane tak main baaki kaam karta rahunga, aa jaye to bata dena". 📦

**MERN note:** API calls (React se backend), database queries (Mongoose) — sab async/await se.

---

## 15. fetch (API se data)

**Kya hai:** Browser ka built-in tool jo **server se data mangwाता** hai.

```js
// GET — data lana
const res = await fetch("https://api.example.com/users");
const data = await res.json();   // response ko JSON banao

// POST — data bhejna
await fetch(url, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Rahul" }),   // object → string
});
```

**React mein:** `useEffect` ke andar fetch karke data state mein daalte. (Aksar `axios` use karte — fetch ka easy version.)

**Real-life:** fetch = **waiter ko order dena** — server (kitchen) se khana (data) mangwana. 🍽️

---

## 16. Modules (import / export)

**Kya hai:** Code ko **kai files mein todна** aur ek file se doosri mein use karna.

**Kyun:** Sab ek file mein = messy. Alag files = organized, reusable.

```js
// math.js — export
export const add = (a, b) => a + b;       // named export
export default function main() {}          // default (ek per file)

// app.js — import
import main, { add } from "./math.js";
import * as math from "./math.js";         // sab ek naam se
```

**Named vs Default:**
- **Named** — kai ho sakte, exact naam se `{ }` mein import.
- **Default** — ek per file, koi bhi naam se import.

**Real-life:** Modules = **kitchen ke alag-alag dabbe** — masala alag, chawal alag. Jab chahiye, sahi dabba kholo. 🫙

**Project mein:** har component/data file `export`/`import` se judi.

---

## 17. Error Handling

**Kya hai:** Code mein galti/problem aaye to app **crash na ho** — usse sambhalna.

```js
try {
  riskyCode();   // jo fail ho sakta
} catch (error) {
  console.log("Problem:", error.message);   // fail hua to
} finally {
  console.log("hamesha chalega");   // dono case mein
}

// Apni error banao
throw new Error("Kuch galat hua");
```

**Kyun:** Bina handling, ek chhoti galti poora app tod deti. `try/catch` se app chalti rehti + user ko sahi message.

**Real-life:** try/catch = **safety net** (jaali) circus mein. Artist gire (error) to jaali (catch) sambhal le, chot na lage (crash na ho). 🎪

---

## 18. DOM + Events (React se pehle idea)

**DOM — kya:** Browser HTML ko ek **tree (object)** ki tarah dekhta — JavaScript se usse badal sakte.

```js
// Select
const btn = document.querySelector("#myBtn");

// Change
btn.textContent = "Click me";
btn.style.color = "red";
btn.classList.add("active");

// Event
btn.addEventListener("click", (e) => {
  console.log("clicked", e.target);
});
```

**React note:** React aane ke baad tum DOM **seedha nahi chhuoge** — React khud karta. Par samajhna zaroori (React andar yahi karta hai).

**Real-life:** DOM = website ka **naksha (blueprint)** jise JS badal sakta. 🗺️

---

## ✅ Master Checklist

- [ ] let/const, data types, operators
- [ ] if/else, ternary, loops
- [ ] functions + arrow + rest/default
- [ ] **map, filter, reduce** (+ find, forEach)
- [ ] objects + methods
- [ ] destructuring + spread + rest
- [ ] scope, hoisting, **closure**
- [ ] `this`, callbacks
- [ ] **Promise + async/await + fetch**
- [ ] modules, error handling, DOM

Interview → [interview.md](interview.md) | Next → [../2-react/notes.md](../2-react/notes.md)
