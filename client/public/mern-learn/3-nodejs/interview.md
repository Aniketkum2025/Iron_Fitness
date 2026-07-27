# 💼 Node.js — Interview Questions

> ⭐ = bahut common.

---

**Q. Node.js kya hai? ⭐**
JavaScript runtime jo browser ke bahar (server pe) JS chalata. Chrome V8 engine pe bana. Non-blocking, event-driven.

**Q. Node single-threaded hai to fast kaise? ⭐⭐**
Ek main thread, par **non-blocking I/O** + **event loop**. Heavy kaam (file/DB/network) background mein, main thread free rehta. Isliye ek saath kai requests.

**Q. Event loop kya? ⭐⭐**
Mechanism jo async callbacks manage karta. Call stack khali hone pe queue se tasks uthata. Microtasks (promise) > macrotasks (setTimeout).

**Q. Blocking vs Non-blocking? ⭐**
Blocking — code ruk jaata (jaise `readFileSync`). Non-blocking — background mein, wait nahi (`readFile` async). Node non-blocking prefer karta.

**Q. `require` vs `import`? ⭐**
`require` — CommonJS (Node default, synchronous). `import` — ES Modules (modern, `"type":"module"` chahiye).

**Q. npm kya hai?**
Node Package Manager. Packages install/manage + `package.json` scripts.

**Q. package.json vs package-lock.json? ⭐**
`package.json` — project info + dependencies (ranges). `package-lock.json` — exact versions lock (reproducible install).

**Q. dependencies vs devDependencies?**
`dependencies` — app chalane ke liye (express). `devDependencies` — sirf development (nodemon, eslint). `npm i -D`.

**Q. `process.env` kya?**
Environment variables access. Secrets (`.env` + dotenv) yahan aate. Git mein `.env` nahi.

**Q. Callback hell kya + hal?**
Nested callbacks (pyramid, unreadable). Hal: Promises → async/await.

**Q. Middleware kya (Node/Express)?**
Request-response ke beech chalne wala function. Auth, logging, parsing.

**Q. `module.exports` vs `exports`?**
`module.exports` = asli export. `exports` uska reference — `exports.x = ...` chalega par `exports = ...` nahi (reference toot jaata).

**Q. `__dirname`, `__filename`?**
Current file ka folder path aur full path (CommonJS mein). ES modules mein `import.meta.url`.

**Q. Streams kya (short)?**
Bade data ko tukdon (chunks) mein padhna/likhna (poora memory mein nahi). Jaise video, bade files.

**Q. Buffer kya?**
Binary data ka temporary storage (streams ke saath).

**Q. Node kis kaam ke liye best / kis ke liye nahi?**
Best: APIs, real-time (chat), I/O-heavy. Nahi: CPU-heavy kaam (image/video processing) — single thread block ho jaata.

**Q. `nodemon` kya?**
Dev tool — file save pe server auto-restart.

**Q. EventEmitter?**
Node ka pattern events emit/listen karne ka (`.on`, `.emit`).

**Q. `fs.readFile` vs `fs.readFileSync`?**
`readFile` async (callback/promise, non-blocking). `readFileSync` blocking (ruk jaata). Server mein async use karo.

---

## 🎯 Top 6

1. Node kya + single-thread + fast kaise
2. Event loop
3. Blocking vs non-blocking
4. require vs import
5. package.json vs lock
6. process.env / .env

Next → [../4-express/notes.md](../4-express/notes.md)
