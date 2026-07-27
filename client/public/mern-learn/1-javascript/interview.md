# 💼 JavaScript — Interview Questions

> ⭐ = bahut common. Pehle khud socho, phir jawab padho.

---

## Basics

**Q. `let`, `const`, `var` mein farak? ⭐**
`var` — function scope, hoisted (undefined), re-declare ho sakta (purana). `let` — block scope, re-assign ho sakta. `const` — block scope, re-assign nahi. Aaj `let`/`const`.

**Q. `==` vs `===`? ⭐**
`==` type convert karke compare (`5=="5"` true). `===` type + value dono (`5==="5"` false). Hamesha `===`.

**Q. `null` vs `undefined`? ⭐**
`undefined` = value assign hi nahi hui. `null` = jaanbujh ke "khali" set kiya.

**Q. Primitive vs reference type?**
Primitive (number, string, boolean...) value copy hoti. Reference (object, array) memory address copy hota — isliye ek badle to dusra bhi.

**Q. `typeof` kya deta hai?**
Type string mein: `"number"`, `"string"`, `"object"` (array/null bhi object dete — quirk).

---

## Functions & Scope

**Q. Arrow vs normal function? ⭐**
Arrow: chhota syntax, apna `this`/`arguments` nahi (parent ka). Normal: apna `this`. React events mein arrow common.

**Q. Closure kya hai? ⭐⭐**
Function jo apne bahar (outer) ke variables yaad rakhe, outer function khatam hone ke baad bhi. Private data + hooks ka base.

**Q. Hoisting? ⭐**
JS declarations ko scope ke top pe le jaata. `var` undefined ke saath, function poori, `let/const` "TDZ" mein (use se pehle error).

**Q. `this` kya hai?**
Jis object ne function call kiya wahi `this`. Arrow function apna `this` nahi banata.

**Q. Callback function?**
Ek function jo dusre function ko argument mein diya jaye, baad mein call ho. `setTimeout`, `map`, event handlers.

**Q. Higher-order function?**
Jo function ko argument le ya function return kare. `map`, `filter`, `reduce` HOF hain.

---

## Arrays & Objects

**Q. `map` vs `forEach`? ⭐**
`map` nayi array return. `forEach` sirf loop, undefined return.

**Q. `map` vs `filter` vs `reduce`? ⭐**
`map` — transform (same length). `filter` — chhaan (kam ho sakti). `reduce` — sab ko ek value.

**Q. `slice` vs `splice`? ⭐**
`slice` — tukda leता, original safe. `splice` — original **badal** deta (add/remove).

**Q. Object copy shallow vs deep?**
`{...obj}` / `Object.assign` — shallow (nested reference share). Deep copy: `structuredClone(obj)` ya `JSON.parse(JSON.stringify(obj))`.

**Q. Destructuring kya?**
Array/object se seedha variables nikalna: `const {name} = user`. React props mein use.

**Q. Spread vs Rest?**
Same `...`. Spread — faila do (`[...a]`). Rest — collect karo (`(...args)`).

---

## Async ⭐⭐

**Q. Synchronous vs Asynchronous?**
Sync — line by line, wait. Async — background mein (timer, fetch), wait nahi.

**Q. Promise kya? States?**
Future value. States: pending → fulfilled (resolve) / rejected (reject). `.then/.catch/.finally`.

**Q. async/await kya? ⭐**
Promise ko clean likhne ka tarika. `await` result aane tak "rukता" (non-blocking). `try/catch` se error.

**Q. Callback hell kya + hal?**
Nested callbacks (pyramid). Hal: Promises → async/await.

**Q. `Promise.all` vs `Promise.race`?**
`all` — sab complete hone pe (koi fail to reject). `race` — jo pehle complete.

**Q. Event loop kya? ⭐**
JS single-threaded. Async tasks (timer, fetch, promise) queue mein. Call stack khali hone pe queue se aate. Microtask (promise) > macrotask (setTimeout).

---

## ES6+

**Q. Template literals?**
Backtick `` ` `` + `${}` — string mein variable/expression.

**Q. Optional chaining `?.`?**
`user?.address?.city` — beech mein undefined ho to crash nahi, undefined deta.

**Q. Nullish coalescing `??`?**
Left `null`/`undefined` ho to right. `0 ?? 5` → 0 (`||` se alag, jo 0 ko bhi false maanta).

**Q. Modules — default vs named export?**
Default — ek per file, koi bhi naam se import. Named — kai, `{ }` mein exact naam se.

---

## Quick fire (ek line)

- **NaN?** "Not a Number". `typeof NaN` = "number" (quirk).
- **`==` false cases:** falsy = `0, "", null, undefined, NaN, false`.
- **Immutability?** data badalne ke bajaye nayi copy banana (React state rule).
- **`JSON.stringify/parse`?** object↔string convert.
- **`setTimeout` 0?** turant nahi — stack khali hone ke baad.
- **Pure function?** same input → same output, koi side effect nahi.

---

## 🎯 Top 8 zaroor yaad

1. `let`/`const`/`var`
2. `==` vs `===`
3. Closure
4. `map`/`filter`/`reduce`
5. Promise + async/await
6. Event loop
7. Spread/rest + destructuring
8. Hoisting

Next → [../2-react/notes.md](../2-react/notes.md)
