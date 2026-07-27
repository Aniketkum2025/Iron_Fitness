# 🟢 Node.js — Complete Notes (Har Topic Detail Mein)

> Har topic: **kya hai → kaam kya → kyun/kab → example → real-life**.

---

## 📑 Topics
1. Node.js kya hai
2. First program
3. Modules (require/import)
4. npm + package.json
5. Built-in modules (fs, path, http)
6. Event loop (single-thread magic) ⭐
7. Environment variables (.env)
8. Common npm packages
9. Error handling

---

## 1. Node.js kya hai

**Kya hai:** Normal JavaScript sirf **browser** mein chalti thi. Node.js ek tool hai jo JavaScript ko **browser ke bahar — computer/server pe** chalata hai. (Chrome ke V8 engine pe bana.)

**Problem jo solve karta:** Pehle backend (server) ke liye alag language seekhni padti (PHP, Java). Node ke baad — **JavaScript se hi backend** bhi. Ek language, poori app (MERN ka "N").

**Kaam kya:** Server banana, files padhna, database se baat, API banana — ye sab JavaScript se.

**Node ki khaasiyat:**
- **Non-blocking** — ek kaam pe atakta nahi, ek saath kai kaam sambhalta (fast).
- **npm** — duniya ki sabse badi ready-made code library.
- Real-time apps (chat), APIs ke liye best.

**Check karo:** Terminal mein `node -v` (version dikhe to installed).

**Real-life:** JavaScript ek talented gaayak (singer) tha jo sirf ek stage (browser) pe gaa sakta. Node ne use **doosre stage (server)** pe bhi gaane ka mauka de diya. Ab wahi gaayak har jagah perform karta. 🎤

---

## 2. First Program

**Kya:** Node mein pehla program — samajhne ke liye.

```js
// app.js
console.log("Hello from Node");
const name = "Rahul";
console.log(`Hi ${name}`);
```
Chalao: terminal mein `node app.js`

**Zaroori:** Browser ke `window`, `document`, `alert` yahan **nahi** hote (kyunki browser nahi hai). Node ke apne globals: `global`, `process`, `__dirname` (current folder), `__filename`.

**Real-life:** Jaise game console pe game chalao. `node app.js` = "ye game (file) chalao". 🎮

---

## 3. Modules (require / import)

**Kya hai:** Code ko **alag files** mein todна aur ek file ka code doosri mein use karna.

**Kyun:** Sab ek file mein = messy, unmanageable. Modules se organized + reusable.

**Do tarike:**

**CommonJS (Node ka purana/default):**
```js
// math.js
const add = (a, b) => a + b;
module.exports = { add };   // export

// app.js
const { add } = require("./math.js");   // import
```

**ES Modules (modern — `"type": "module"` package.json mein):**
```js
// math.js
export const add = (a, b) => a + b;
// app.js
import { add } from "./math.js";
```

**3 tarah ke modules:**
- **Built-in** (`fs`, `path`, `http`) — Node ke andar ready.
- **Local** (`./math.js`) — apni files.
- **Third-party** (`express`) — npm se download.

**Real-life:** Modules = **kitchen ke dabbe**. Har cheez apne dabbe mein (masala, chawal). Jab chahiye, sahi dabba kholo. 🫙

---

## 4. npm + package.json ⭐

**npm kya hai:** Node Package Manager — duniya bhar ke **ready-made code packages** install karne ka tool. Kisi ne login system banaya, tum ek command se use apne project mein le aao.

```bash
npm init -y                # package.json banao
npm install express        # package add (production ke liye)
npm install -D nodemon     # dev dependency (sirf development)
npm install                # sab install karo (node_modules banega)
npm uninstall express      # hatao
```

**package.json kya hai:** Project ka **"ID card + inventory list"**. Isme naam, version, dependencies (kaunse packages chahiye), scripts.

```json
{
  "name": "my-app",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": { "express": "^4.18.0" }
}
```
- `scripts` → `npm run dev` se chalao.
- `node_modules/` folder = actual downloaded code. Bahut bada — **git mein NAHI** (`.gitignore`).
- `package-lock.json` = exact versions lock — **git mein HAAN** (taaki sabke paas same versions).
- **`nodemon`** = magic tool — file save karo, server **auto-restart** (baar-baar band-chalu nahi karna).

**Real-life:** npm ek **app store** jaisa. Chahiye koi feature? Store se install karo, banane ki zaroorat nahi. package.json = **"kaunse apps installed hain" ki list**. 📲

---

## 5. Built-in Modules (fs, path, http)

**Kya hai:** Node ke saath **ready-made tools** (install nahi karne — pehle se hain).

**`fs` (File System) — files padhna/likhna:**
```js
import fs from "fs";
fs.writeFileSync("a.txt", "Hello");           // likho
const data = fs.readFileSync("a.txt", "utf-8"); // padho

// Async version (BEHTAR — blocking nahi)
const data = await fs.promises.readFile("a.txt", "utf-8");
```

**`path` — file paths sahi banana:**
```js
import path from "path";
path.join(__dirname, "files", "a.txt");   // sahi path (OS ke hisaab se)
path.extname("photo.png");                // ".png"
```

**`http` — server banana (Express ke bina):**
```js
import http from "http";
const server = http.createServer((req, res) => {
  res.end("Hello Server");
});
server.listen(5000);
```
> Ye samajhne ke liye. Practical mein **Express** use hoga (bahut aasan).

**Real-life:** Built-in modules = **Swiss Army knife** ke tools. Sab pehle se hain — file kaatne (fs), raste (path), server (http). 🔪

---

## 6. Event Loop ⭐⭐ (Node ka magic — interview must)

**Kya hai:** Node **single-threaded** hai (ek hi worker). Phir bhi ek saath kai kaam kaise? — **Event Loop** ki wajah se.

**Kaise kaam karta:** Node kisi slow kaam (file padhna, DB query, API) pe **atakta nahi**. Usse background mein bhej deta, aur aage ka kaam karta rehta. Jab slow kaam pura ho, uska result "queue" mein aata, aur event loop use uthake chalata.

```js
console.log("1");
setTimeout(() => console.log("2"), 0);   // background mein
Promise.resolve().then(() => console.log("3"));
console.log("4");

// Output: 1, 4, 3, 2
```
- Sync code pehle: **1, 4**.
- Promise (microtask) phir: **3**.
- setTimeout (macrotask) last: **2**.

**Kyun important:** Yahi Node ko **fast** banata — ek saath 1000 users handle, kisi pe ruke bina.

**Real-life:** Ek **akela waiter** (single thread) 10 tables sambhal raha. 🍽️ Wo ek table ke khane ka wait nahi karta (kitchen ko de deta, order background mein), baaki tables ke orders leta rehta. Khana ban jaye to serve kar deta. Ek waiter, phir bhi sab busy. **Yahi event loop hai.**

---

## 7. Environment Variables (.env) ⭐

**Kya hai:** Secret cheezein (database password, API keys, JWT secret) code ke bahar ek `.env` file mein rakhna.

**Problem jo solve karta:** Password/secret code mein likhoge to GitHub pe sabko dikhega (hack ho jaoge). `.env` isse alag rakhta.

```bash
npm install dotenv
```
`.env` file:
```
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=mysecretkey
```
`index.js`:
```js
import "dotenv/config";
console.log(process.env.PORT);       // 5000
console.log(process.env.MONGO_URI);
```

**Zaroori rule:** `.env` **git mein NAHI** (`.gitignore` mein daalo). `.env.example` (bina asli secrets, sirf structure) commit karo taaki team ko pata chale kaunse vars chahiye.

**Real-life:** `.env` = **ghar ki tijori (locker)**. Zaroori cheezein (paise, documents) tijori mein, ghar ke bahar board pe nahi likhte. 🔐

---

## 8. Common npm Packages (MERN mein)

**Kya hai:** Wo packages jo har MERN project mein aksar use hote:

| Package | Kaam |
|---------|------|
| **express** | Web framework (server + API) |
| **mongoose** | MongoDB se baat |
| **dotenv** | .env se secrets |
| **bcryptjs** | Password hash (secure) |
| **jsonwebtoken** | JWT (login token) |
| **cors** | Frontend-backend connect allow |
| **nodemon** | Auto-restart (dev) |
| **multer** | File upload (avatar) |
| **nodemailer** | Email bhejna |

**Real-life:** Ye tumhare **project ke building blocks** — har MERN app mein ye 5-6 zaroor. 🧱

---

## 9. Error Handling

**Kya hai:** Server mein galti aaye to **crash na ho** — sambhalna.

```js
async function getData() {
  try {
    const data = await risky();   // fail ho sakta
  } catch (err) {
    console.error("Error:", err.message);   // sambhalo
  }
}

// Last resort (poora app crash na ho)
process.on("uncaughtException", (err) => console.error(err));
```

**Kyun:** Server 24x7 chalna chahiye. Ek galti se poora server band ho jaye = disaster. Error handling se chalta rehta.

**Real-life:** Error handling = **generator/inverter**. Bijli gayi (error) to inverter (catch) sambhal le, ghar andhera na ho (server band na ho). 🔌

---

## 🎯 Node ka bada picture

```
Client (React) → HTTP request → NODE (JS chalata) → response
                                   ↓
                         Express (framework) → MongoDB
```
Node = **engine** jo server pe JS chalata. Express = uspe **framework** (API aasan banata). Aage Express.

---

## ✅ Node Checklist
- [ ] Node kya, browser se bahar JS
- [ ] modules (require/import)
- [ ] **npm, package.json, nodemon**
- [ ] fs, path, http
- [ ] **event loop** (single-thread, fast kaise)
- [ ] **.env + dotenv** (secrets)
- [ ] common packages, error handling

Interview → [interview.md](interview.md) | Next → [../4-express/notes.md](../4-express/notes.md)
