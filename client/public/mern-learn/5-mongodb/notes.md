# 🍃 MongoDB — Complete Notes (Har Topic Detail Mein)

> Har topic: **kya hai → kaam kya → kyun/kab → example → real-life**.

---

## 📑 Topics
1. Database + MongoDB kya
2. SQL vs NoSQL ⭐
3. Documents & Collections
4. Atlas setup
5. CRUD queries
6. Query operators
7. Mongoose (schema + model) ⭐
8. CRUD with Mongoose ⭐
9. Validation
10. Relationships (ref + populate) ⭐
11. Aggregation
12. Indexes

---

## 1. Database + MongoDB kya

**Database — kya:** Data ko **permanently store** karne ki jagah. Users, orders, plans — sab yahan. App band/restart ho, data safe rehta.

**Kyun zaroori:** Bina database, data sirf memory mein — refresh pe gayab. Database data ko **hamesha ke liye** rakhta.

**MongoDB — kya:** Ek **NoSQL** database. Data ko **documents** (JSON jaise objects) mein store karta — tables/rows nahi.

**Kyun MERN mein:** MongoDB ka data JavaScript objects jaisa (JSON) hai. React/Node bhi JS. Sab ek jaisa — aasan. (MERN ka "M".)

**Real-life:** Database = **almari/godown** jahan saara saman (data) organized rakha. Bina almari, saman idhar-udhar (memory mein) — kho jaata. 🗄️

---

## 2. SQL vs NoSQL ⭐⭐ (SABSE COMMON interview)

**Kya hai:** Do tarah ke database.

| SQL (MySQL) | NoSQL (MongoDB) |
|-------------|-----------------|
| **Tables + rows + columns** | **Collections + documents** |
| Fixed schema (strict structure) | Flexible schema (jaise chahe) |
| Relations (joins) | Embedded ya references |
| SQL query language | JSON-jaise queries |
| Structured data (bank) | Flexible/badalta data (social media) |

**Aasan farak:**
- **SQL** = **Excel sheet** — fixed columns, har row same structure. Strict.
- **NoSQL** = **folder of notes** — har note (document) alag ho sakta. Flexible.

**Kab kya:** SQL — jab data strict + related (banking). NoSQL — jab data flexible + fast scale (MERN apps).

**Real-life:** SQL = **school ka strict form** (har field bharni padegi, fixed). NoSQL = **khaali kagaz** (jo chahe likho, jaise chahe). 📝

---

## 3. Documents & Collections

**Document — kya:** Ek **record** (ek cheez ka poora data) — JSON object jaisa.
```js
{
  _id: ObjectId("..."),       // auto unique id
  name: "Rahul",
  age: 25,
  hobbies: ["gym", "reading"],  // array bhi
  address: { city: "Noida" }    // nested object bhi
}
```

**Collection — kya:** **Documents ka group** (SQL ki table jaisa). Jaise "users" collection mein saare user documents.

**Database — kya:** **Collections ka group**.

**Structure:**
```
Database (ironfitness)
  ├── Collection (users)
  │     ├── Document { name: "Rahul", ... }
  │     └── Document { name: "Simran", ... }
  └── Collection (plans)
```

**`_id`:** Har document ki **auto unique id** (ObjectId). Primary key jaisa — isse document dhundhte.

**Real-life:** Database = **library**. Collection = **ek shelf** (jaise "science books"). Document = **ek kitab** (poori details). `_id` = kitab ka **unique barcode**. 📚

---

## 4. Atlas Setup (cloud database — free)

**Kya hai:** MongoDB Atlas = MongoDB ka **cloud** version. Apne computer pe install nahi karna — internet pe database.

**Steps:**
1. [mongodb.com/atlas](https://www.mongodb.com/atlas) — free account.
2. Free cluster (M0) banao.
3. Database user + password banao.
4. Network access → IP allow (dev: `0.0.0.0/0`).
5. "Connect" → connection string copy:
   ```
   mongodb+srv://user:pass@cluster.mongodb.net/dbname
   ```
6. Ye `.env` mein `MONGO_URI` mein daalo.

**Real-life:** Atlas = **cloud storage (Google Drive)** for database. Apne laptop pe jagah nahi ghere, internet pe safe. ☁️

---

## 5. CRUD Queries (raw MongoDB)

**CRUD = Create, Read, Update, Delete** — data ke 4 basic kaam.

```js
// CREATE (banao)
db.users.insertOne({ name: "Rahul", age: 25 });
db.users.insertMany([{...}, {...}]);

// READ (padho)
db.users.find();                     // saare
db.users.find({ age: 25 });          // condition
db.users.findOne({ name: "Rahul" }); // ek

// UPDATE (badlo)
db.users.updateOne({ name: "Rahul" }, { $set: { age: 26 } });

// DELETE (hatao)
db.users.deleteOne({ name: "Rahul" });
```

**`$set` kyun:** Sirf batayi field badle, baaki safe. Bina `$set` poora document replace ho jaata (khatarnaak).

**Real-life:** CRUD = **notebook ke kaam** — nayi entry likhna (create), padhna (read), overwrite karna (update), mitाना (delete). 📓

---

## 6. Query Operators

**Kya hai:** Special symbols conditions banane ke liye (sirf `=` se aage).

```js
// Comparison
{ age: { $gt: 18 } }        // greater than (>)
{ age: { $gte: 18 } }       // >=
{ age: { $lt: 60 } }        // less than (<)
{ age: { $ne: 25 } }        // not equal
{ plan: { $in: ["Pro", "Elite"] } }   // in ye list

// Logical
{ $or: [{ age: 25 }, { city: "Noida" }] }   // ya ye ya wo
{ $and: [{ active: true }, { age: { $gt: 18 } }] }

// Search
{ name: /rah/i }            // regex (naam mein "rah")
{ email: { $exists: true } }
```

**Kab:** "18 se bade users" (`$gt`), "Pro ya Elite" (`$in`), "search" (regex).

**Real-life:** Operators = **filter options** shopping site pe. "Price 500 se kam" (`$lt`), "Red ya Blue" (`$in`). 🔍

---

## 7. Mongoose — Schema + Model ⭐⭐ (MERN mein YE use hota)

**Kya hai:** Mongoose ek **library** hai jo Node ko MongoDB se aasan tarike se jodti. Raw MongoDB rules-free hai (kuch bhi daal do), Mongoose **structure + validation** deta.

**Problem jo solve karta:** Bina Mongoose, koi bhi galat data daal sakta (age mein "hello"). Mongoose **rules** lagata — sahi data hi jaye.

```bash
npm install mongoose
```

**Connect (config/db.js):**
```js
import mongoose from "mongoose";
export const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
};
```

**Schema + Model (models/User.js):**
```js
import mongoose from "mongoose";

// SCHEMA = document ka structure + rules
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["member", "admin"], default: "member" },
  age: { type: Number, min: 18 },
}, { timestamps: true });   // createdAt + updatedAt auto

// MODEL = schema se bana object jisse queries karte
const User = mongoose.model("User", userSchema);
export default User;
```

**Schema vs Model (interview):**
- **Schema** = **blueprint/naksha** — document kaisa dikhega (fields, types, rules).
- **Model** = schema se bana **actual tool** jisse queries karte (`User.find()`).

**Real-life:** Schema = **form ka template** (kaunse field, kya rules). Model = wo **bhara hua form system** jisse tum entries add/find karte. 📋

---

## 8. CRUD with Mongoose ⭐ (MERN mein YE)

```js
// CREATE
const user = await User.create({ name: "Rahul", email: "r@x.com", password: "..." });

// READ
const all = await User.find();                     // saare
const admins = await User.find({ role: "admin" }); // condition
const one = await User.findById(id);               // id se
const byEmail = await User.findOne({ email: "r@x.com" });

// UPDATE
await User.findByIdAndUpdate(id, { name: "New" }, { new: true });

// DELETE
await User.findByIdAndDelete(id);

// Extra (bahut useful)
await User.countDocuments();                       // ginti
await User.find().sort({ age: -1 }).limit(10).skip(0);  // sort + pagination
await User.find().select("name email");            // sirf ye fields
```

**Kaam kya:** Express controller ke andar ye queries — data database se lena/daalna.

**Real-life:** Ye tumhare **almari se saman nikalne/rakhne ke commands**. `find` = "ye saman dhundho", `create` = "ye rakho", `delete` = "ye hatao". 🗄️

---

## 9. Validation

**Kya hai:** Schema mein **rules** — galat data database mein na jaye.

```js
const planSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Naam zaroori"] },
  price: { type: Number, required: true, min: 0 },   // negative nahi
  email: { type: String, match: /\S+@\S+\.\S+/ },    // email pattern
  durationDays: { type: Number, default: 30 },       // na do to 30
});
```

**Rules:** `required` (zaroori), `unique` (repeat nahi), `min`/`max`, `enum` (fixed options), `match` (pattern), `default`.

**Kyun:** Galat data (khali naam, negative price) database kharab kar deta. Validation rokta.

**Real-life:** Validation = **form ke red asterisk (*)**. "Ye field zaroori", "email sahi format mein". Galat bhara to submit nahi hone deta. ✅

---

## 10. Relationships — ref + populate ⭐⭐

**Kya hai:** Ek document ko doosre se **jodना** (jaise subscription kis user ki hai).

**Problem:** User aur uski subscription — dono alag collections. Kaise jodein? — `ref` se.

```js
// Subscription schema — user ka REFERENCE (id) rakho
const subSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },  // user ki id
  plan: String,
  endDate: Date,
});

// Query — sirf id nahi, POORA user bhi lao (populate)
const subs = await Subscription.find().populate("user");
// ab sub.user = { name, email, ... } (poora object, sirf id nahi)
```

**`ref` vs `populate`:**
- **`ref`** — batata ki ye field kis collection se judा (User).
- **`populate`** — us reference ko **resolve** karke poora data laata (id → poora user).

**Real-life:** `ref` = **address pe likha ghar number**. `populate` = **us ghar jaake asli insaan se milna** (sirf number nahi, poora banda). 🏠

**Project mein:** Subscription → User + Plan, Payment → User + Subscription — sab `ref`.

---

## 11. Aggregation (advanced — reports ke liye)

**Kya hai:** Data ko **process/group** karke summary nikalna (jaise total revenue, member count per plan).

```js
const result = await Payment.aggregate([
  { $match: { status: "Paid" } },                              // filter
  { $group: { _id: "$method", total: { $sum: "$amount" } } },  // group + sum
  { $sort: { total: -1 } },                                    // sort
]);
```

**Stages (pipeline):** Data ek-ek stage se guzarta — `$match` (filter) → `$group` (group + calculate) → `$sort`.

**Kab:** Admin reports — "total revenue", "har plan mein kitne members".

**Real-life:** Aggregation = **factory assembly line**. Kaccha data ek taraf, har station (stage) kuch karta (filter, jodना, sort), doosri taraf **ready report** nikalti. 🏭

---

## 12. Indexes

**Kya hai:** Kisi field pe **index** = us field pe search **bahut fast**.

```js
userSchema.index({ email: 1 });   // email pe fast lookup
// unique: true bhi index banata
```

**Problem jo solve karta:** Bina index, MongoDB **poori collection** scan karta (1 lakh documents = slow). Index se seedha jaake milta (fast).

**Real-life:** Index = **kitab ka index page**. Har page padhने (poora scan) ke bajaye, index se seedha sahi page pe jao. 📖

---

## 🎯 MongoDB ka bada picture (MERN mein)

```
Express controller → Mongoose Model → MongoDB Atlas
   await User.find()  →  query  →  documents wapas
```
Mongoose = **beech ka pul** — structure, validation, easy queries.

---

## ✅ MongoDB Checklist
- [ ] SQL vs NoSQL, document/collection
- [ ] Atlas setup + connection string
- [ ] CRUD (insert/find/update/delete)
- [ ] query operators ($gt, $in, $or)
- [ ] **Mongoose schema vs model**
- [ ] CRUD with Mongoose
- [ ] validation
- [ ] **ref + populate**
- [ ] aggregation, indexes

Interview → [interview.md](interview.md) | Next → [../6-fullstack/notes.md](../6-fullstack/notes.md)
