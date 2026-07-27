# 💼 MongoDB — Interview Questions

> ⭐ = bahut common.

---

**Q. MongoDB kya hai? ⭐**
NoSQL document database. Data JSON jaise **documents** mein (collections ke andar), tables/rows nahi. Flexible schema.

**Q. SQL vs NoSQL / MySQL vs MongoDB? ⭐⭐ (SABSE COMMON)**
SQL — tables/rows/columns, fixed schema, joins, structured. NoSQL — collections/documents, flexible schema, embedded/references, changing data ke liye. MongoDB scale + flexibility mein accha.

**Q. Document aur Collection kya? ⭐**
Document — ek record (JSON jaisa, `_id` ke saath). Collection — documents ka group (SQL table jaisa).

**Q. `_id` kya?**
Har document ki auto-generated unique id (ObjectId). Primary key jaisa.

**Q. Mongoose kya? Kyun? ⭐**
Node + MongoDB ki ODM library. Schema (structure), validation, easy queries, middleware. Raw MongoDB se aasan + safe.

**Q. Schema vs Model? ⭐**
Schema — document ka structure/rules define. Model — schema se bana object jisse actual queries (`User.find()`) karte.

**Q. CRUD Mongoose mein? ⭐**
Create: `.create()`. Read: `.find()`, `.findById()`, `.findOne()`. Update: `.findByIdAndUpdate()`. Delete: `.findByIdAndDelete()`.

**Q. `populate()` kya? ⭐⭐**
Reference (`ref`) se joda document ka poora data laana. `Subscription.find().populate("user")` → user ki id ki jagah poora user object.

**Q. `ref` kya?**
Ek document mein dusre ka reference (id). Relationships banane ke liye. `populate` se resolve.

**Q. Embedded vs Referenced documents?**
Embedded — data andar hi (`address: {}`) — fast read, saath rehta. Referenced — dusri collection ki id (`user: ObjectId`) — normalize, populate se laao.

**Q. Query operators? ⭐**
`$gt/$gte/$lt/$lte` (compare), `$in` (list mein), `$ne` (not equal), `$or/$and` (logical), `$exists`.

**Q. `$set` kya (update mein)?**
Sirf specified field update kare (baaki safe). Bina `$set` poora document replace ho jaata.

**Q. Aggregation pipeline kya? ⭐**
Data process karne ke stages (`$match` filter, `$group` group+calculate, `$sort`, `$project`). Reports/analytics ke liye.

**Q. Index kya? Faayda?**
Field pe data structure jo search fast kare. Bina index — poori collection scan (slow). `unique` bhi index.

**Q. Atlas kya?**
MongoDB ka cloud service (managed database). Free tier. Connection string se connect.

**Q. `timestamps: true` kya?**
Schema option — `createdAt` aur `updatedAt` fields auto add + manage.

**Q. `find()` vs `findOne()`?**
`find()` — array (saare matching). `findOne()` — pehla ek document.

**Q. MongoDB transactions?**
Multiple operations ek saath (sab succeed ya sab fail). Payment jaise critical operations mein.

**Q. Sharding / Replication (short)?**
Replication — data ki copies (backup + availability). Sharding — data ko servers mein baantna (scale).

---

## 🎯 Top 7

1. SQL vs NoSQL
2. Document / Collection / _id
3. Mongoose schema vs model
4. CRUD with Mongoose
5. **populate + ref**
6. Query operators
7. Aggregation basics

Next → [../6-fullstack/notes.md](../6-fullstack/notes.md)
