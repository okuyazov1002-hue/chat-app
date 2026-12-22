require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const cm = require('connect-mongo');
const MongoStore = cm.MongoStore || cm.default || cm;

const app = express();
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB OK'))
  .catch(err => console.error('MongoDB:', err.message));

app.set('trust proxy', 1);
app.use(require("express").static(require("path").join(__dirname, "public"))); app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
  cookie: { httpOnly: true, sameSite: 'lax', secure: 'auto', maxAge: 1000 * 60 * 60 * 12 }
}));

const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const page = body => `<!doctype html><meta charset="utf-8"><title>UPMO</title><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:sans-serif}.box{background:#fff;width:280px;padding:32px;border-radius:14px;box-shadow:0 12px 32px rgba(0,0,0,.18);text-align:center}input,button{width:100%;box-sizing:border-box;padding:11px;border-radius:8px;border:1px solid #ccd3dd;font-size:14px}button{background:#1f5fbf;color:#fff;border:0;cursor:pointer}input:focus{outline:none;border-color:#1f5fbf;box-shadow:0 0 0 3px rgba(31,95,191,.2)}</style><div class="box"><h1>UPMO</h1>` + body + `</div><script src="/bg-waves.js" defer></script>`;
const fails = {};

app.get('/login.html', (req, res) => res.send(page(
  (req.query.e ? '<p style="color:red">Неверный логин или пароль</p>' : '') +
  '<form method="post" action="/login"><p><input name="username" placeholder="Логин" required></p><p><input name="password" type="password" placeholder="Пароль" required></p><button>Войти</button></form>'
)));

app.post('/login', async (req, res) => {
  try {
    const f = fails[req.ip] || { n: 0, t: Date.now() };
    if (Date.now() - f.t > 15 * 60 * 1000) { f.n = 0; f.t = Date.now(); }
    if (f.n >= 10) return res.status(429).send(page('<p>Много попыток, подождите 15 минут</p>'));
    const users = mongoose.connection.db.collection('users');
    const user = await users.findOne({ username: String(req.body.username || '').trim() }, { collation: { locale: 'en', strength: 2 } });
    const hash = user && Object.values(user).find(v => typeof v === 'string' && /^\$2[aby]\$/.test(v));
    if (!hash || !(await bcrypt.compare(String(req.body.password || ''), hash))) {
      f.n++; fails[req.ip] = f;
      return res.redirect('/login.html?e=1');
    }
    delete fails[req.ip];
    req.session.regenerate(err => {
      if (err) return res.status(500).send('Ошибка сервера');
      req.session.user = user.username;
      users.updateOne({ _id: user._id }, { $set: { lastLogin: new Date(), lastSeen: new Date() } }).catch(() => {});
      res.redirect('/');
    });
  } catch (e) {
    console.error(e.message);
    res.status(500).send('Ошибка сервера');
  }
});

app.get(["/map.html","/gantt.html","/report.html","/staff.html"], (req, res) => {
  if (!req.session.user) return res.redirect("/login.html");
  res.sendFile(require("path").join(__dirname, "pages", "home.html"));
});
app.get("/view/:n", (req, res) => {
  if (!req.session.user) return res.redirect("/login.html");
  const n = req.params.n;
  if (!/^(home|map|gantt|report|staff)$/.test(n)) return res.status(404).end();
  const p = require("path").join(__dirname, "pages", "views", n + ".html");
  require("fs").existsSync(p) ? res.sendFile(p) : res.send("");
});
app.get("/api/projects", async (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: "unauthorized" });
  try {
    const a = await mongoose.connection.db.collection("tender_reg").find({}, { projection: { _id: 0, id: 1, type: 1, code: 1, name: 1, ord: 1 } }).sort({ ord: 1 }).toArray();
    res.json(a);
  } catch (e) { res.status(500).json({ error: "server" }); }
});
app.get('/logout', (req, res) => req.session.destroy(() => res.redirect('/login.html')));

app.get('/', (req, res) => {
  if (!req.session.user) return res.redirect('/login.html');
  res.sendFile(require("path").join(__dirname,"pages","home.html"));
});

// ---- Диаграмма Ганта: работы и связи (Mongo: gantt_tasks, gantt_links) ----
app.use("/api/gantt", express.json({ limit: "1mb" }));
const ganttAuth = function (req, res, next) { if (!req.session || !req.session.user) return res.status(401).json({ error: "auth" }); next(); };
const gcol = function (n) { return mongoose.connection.db.collection(n); };
const gid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); };
const gstr = function (v, n) { return String(v == null ? "" : v).trim().slice(0, n || 200); };
const gdate = function (v) { return /^\d{4}-\d{2}-\d{2}$/.test(String(v)) ? String(v) : null; };

app.get("/api/gantt/:project", ganttAuth, async function (req, res) {
  try {
    const p = gstr(req.params.project, 40);
    const tasks = await gcol("gantt_tasks").find({ project: p }, { projection: { _id: 0 } }).sort({ stage: 1, start: 1 }).toArray();
    const links = await gcol("gantt_links").find({ project: p }, { projection: { _id: 0 } }).toArray();
    res.json({ tasks: tasks, links: links });
  } catch (e) { res.status(500).json({ error: "db" }); }
});

app.post("/api/gantt/:project/task", ganttAuth, async function (req, res) {
  try {
    const b = req.body || {}, name = gstr(b.name, 200), start = gdate(b.start), end = gdate(b.end), stage = Number(b.stage);
    if (!name || !start || !end || end < start || !Number.isInteger(stage) || stage < 0 || stage > 999) return res.status(400).json({ error: "bad" });
    const doc = { id: gid(), project: gstr(req.params.project, 40), stage: stage, name: name, start: start, end: end };
    await gcol("gantt_tasks").insertOne(Object.assign({}, doc));
    res.json(doc);
  } catch (e) { res.status(500).json({ error: "db" }); }
});

app.put("/api/gantt/task/:id", ganttAuth, async function (req, res) {
  try {
    const b = req.body || {}, set = {};
    if (b.name != null) { const n = gstr(b.name, 200); if (!n) return res.status(400).json({ error: "bad" }); set.name = n; }
    if (b.start != null) { const d = gdate(b.start); if (!d) return res.status(400).json({ error: "bad" }); set.start = d; }
    if (b.end != null) { const d = gdate(b.end); if (!d) return res.status(400).json({ error: "bad" }); set.end = d; }
    if (b.stage != null) { const st = Number(b.stage); if (!Number.isInteger(st) || st < 0 || st > 999) return res.status(400).json({ error: "bad" }); set.stage = st; }
    const cur = await gcol("gantt_tasks").findOne({ id: gstr(req.params.id, 40) }, { projection: { _id: 0 } });
    if (!cur) return res.status(404).json({ error: "none" });
    const nx = Object.assign({}, cur, set);
    if (nx.end < nx.start) return res.status(400).json({ error: "bad" });
    await gcol("gantt_tasks").updateOne({ id: cur.id }, { $set: set });
    res.json(nx);
  } catch (e) { res.status(500).json({ error: "db" }); }
});

app.delete("/api/gantt/task/:id", ganttAuth, async function (req, res) {
  try {
    const id = gstr(req.params.id, 40);
    await gcol("gantt_tasks").deleteOne({ id: id });
    await gcol("gantt_links").deleteMany({ $or: [{ from: id }, { to: id }] });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: "db" }); }
});

app.post("/api/gantt/:project/link", ganttAuth, async function (req, res) {
  try {
    const p = gstr(req.params.project, 40), b = req.body || {};
    const from = gstr(b.from, 40), to = gstr(b.to, 40), type = gstr(b.type, 2), lag = Number(b.lag || 0);
    if (!from || !to || from === to || ["FS", "SS", "FF", "SF"].indexOf(type) < 0 || !Number.isInteger(lag) || lag < -365 || lag > 365) return res.status(400).json({ error: "bad" });
    const n = await gcol("gantt_tasks").countDocuments({ project: p, id: { $in: [from, to] } });
    if (n !== 2) return res.status(400).json({ error: "bad" });
    if (await gcol("gantt_links").findOne({ project: p, from: from, to: to })) return res.status(409).json({ error: "dup" });
    const doc = { id: gid(), project: p, from: from, to: to, type: type, lag: lag };
    await gcol("gantt_links").insertOne(Object.assign({}, doc));
    res.json(doc);
  } catch (e) { res.status(500).json({ error: "db" }); }
});

app.delete("/api/gantt/link/:id", ganttAuth, async function (req, res) {
  try { await gcol("gantt_links").deleteOne({ id: gstr(req.params.id, 40) }); res.json({ ok: true }); }
  catch (e) { res.status(500).json({ error: "db" }); }
});
app.use("/api/gstages", express.json({ limit: "1mb" }));
app.use("/api/projects", express.json({ limit: "1mb" }));
const pq = function (id) { const n = Number(id); return Number.isFinite(n) ? { $or: [{ id: id }, { id: n }] } : { id: id }; };
const ptype = function (v) { return v === "aux" ? "aux" : "main"; };
app.post("/api/projects", ganttAuth, async function (req, res) {
  try {
    const code = gstr(req.body.code, 20).toUpperCase(), name = gstr(req.body.name, 200);
    if (!code || !name) return res.status(400).json({ error: "bad" });
    const col = gcol("tender_reg");
    if (await col.findOne({ code: code })) return res.status(409).json({ error: "dup" });
    const last = await col.find({}, { projection: { ord: 1 } }).sort({ ord: -1 }).limit(1).toArray();
    const doc = { id: gid(), type: ptype(req.body.type), code: code, name: name, ord: ((last[0] && Number(last[0].ord)) || 0) + 1 };
    await col.insertOne(doc);
    res.json({ id: doc.id, type: doc.type, code: doc.code, name: doc.name, ord: doc.ord });
  } catch (e) { res.status(500).json({ error: "server" }); }
});
app.put("/api/projects/:id", ganttAuth, async function (req, res) {
  try {
    const col = gcol("tender_reg"), cur = await col.findOne(pq(req.params.id));
    if (!cur) return res.status(404).json({ error: "none" });
    const set = {};
    if (req.body.name != null) { const n = gstr(req.body.name, 200); if (!n) return res.status(400).json({ error: "bad" }); set.name = n; }
    if (req.body.type != null) set.type = ptype(req.body.type);
    if (req.body.code != null) {
      const c = gstr(req.body.code, 20).toUpperCase();
      if (!c) return res.status(400).json({ error: "bad" });
      if (c !== cur.code) { if (await col.findOne({ code: c })) return res.status(409).json({ error: "dup" }); set.code = c; }
    }
    if (Object.keys(set).length) await col.updateOne({ _id: cur._id }, { $set: set });
    if (set.code) {
      for (const n of ["gantt_tasks", "gantt_links", "gantt_stages"]) await gcol(n).updateMany({ project: cur.code }, { $set: { project: set.code } });
    }
    const o = Object.assign({}, cur, set);
    res.json({ id: o.id, type: o.type, code: o.code, name: o.name, ord: o.ord });
  } catch (e) { res.status(500).json({ error: "server" }); }
});
app.delete("/api/projects/:id", ganttAuth, async function (req, res) {
  try {
    const col = gcol("tender_reg"), cur = await col.findOne(pq(req.params.id));
    if (!cur) return res.status(404).json({ error: "none" });
    await col.deleteOne({ _id: cur._id });
    for (const n of ["gantt_tasks", "gantt_links", "gantt_stages"]) await gcol(n).deleteMany({ project: cur.code });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: "server" }); }
});
app.get("/api/gstages", ganttAuth, async function (req, res) {
  try { res.json(await gcol("gantt_stages").find({}, { projection: { _id: 0 } }).sort({ project: 1, ord: 1 }).toArray()); }
  catch (e) { res.status(500).json({ error: "server" }); }
});
app.put("/api/gstages/:project", ganttAuth, async function (req, res) {
  try {
    const p = gstr(req.params.project, 40), a = Array.isArray(req.body.stages) ? req.body.stages : null;
    if (!p || !a || a.length < 1 || a.length > 20) return res.status(400).json({ error: "bad" });
    const seen = {}, list = [];
    for (let i = 0; i < a.length; i++) {
      const k = Number(a[i] && a[i].key), nm = gstr(a[i] && a[i].name, 60);
      if (!Number.isInteger(k) || k < 0 || k > 999 || seen[k] || !nm) return res.status(400).json({ error: "bad" });
      seen[k] = 1; list.push({ project: p, key: k, name: nm, ord: i });
    }
    const col = gcol("gantt_stages"), prevDocs = await col.find({ project: p }).toArray();
    const prev = prevDocs.length ? prevDocs.map(function (d) { return d.key; }) : [0, 1, 2, 3];
    const gone = prev.filter(function (k) { return !seen[k]; });
    if (gone.length) {
      const dead = await gcol("gantt_tasks").find({ project: p, stage: { $in: gone } }, { projection: { id: 1 } }).toArray();
      const ids = dead.map(function (d) { return d.id; });
      if (ids.length) {
        await gcol("gantt_links").deleteMany({ project: p, $or: [{ from: { $in: ids } }, { to: { $in: ids } }] });
        await gcol("gantt_tasks").deleteMany({ project: p, id: { $in: ids } });
      }
    }
    await col.deleteMany({ project: p });
    await col.insertMany(list);
    res.json(list.map(function (d) { return { project: d.project, key: d.key, name: d.name, ord: d.ord }; }));
  } catch (e) { res.status(500).json({ error: "server" }); }
});
app.listen(process.env.PORT || 3000);









