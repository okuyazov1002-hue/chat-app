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

// 3D-модели отдаём только после входа, поэтому они лежат в pages, а не в public.
app.use('/3d', (req, res, next) => req.session.user ? next() : res.redirect('/login.html'), express.static(require('path').join(__dirname, 'pages', '3d'), { setHeaders: res => res.set('Cache-Control', 'private, no-cache') }));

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
app.use("/api/staff", express.json({ limit: "2mb" }));
async function staffCanEditMx(req) { if (await staffCanEdit(req)) return true; try { const su = req.session && req.session.user; if (!su) return false; const col = mongoose.connection.db.collection("users"); const un = typeof su === "string" ? su : (su.username || su.name); let d = un ? await col.findOne({ username: un }, { projection: { position: 1 } }) : null; const idv = su._id || su.id; if (!d && idv) d = await col.findOne({ _id: new mongoose.Types.ObjectId(String(idv)) }, { projection: { position: 1 } }); return !!d && /^\s*директор\s*$/i.test(d.position || ""); } catch (e) { return false; } }
async function staffCanEdit(req) {
  try {
    const su = req.session && req.session.user;
    if (!su) return false;
    const col = mongoose.connection.db.collection("users");
    const un = typeof su === "string" ? su : (su.username || su.name);
    let d = null;
    if (un) d = await col.findOne({ username: un }, { projection: { role: 1 } });
    const idv = (su && typeof su === "object") ? (su._id || su.id) : null;
    if (!d && idv) { try { d = await col.findOne({ _id: new mongoose.Types.ObjectId(String(idv)) }, { projection: { role: 1 } }); } catch (e) {} }
    return !!d && d.role === "developer";
  } catch (e) { return false; }
}
app.use("/api/org", express.json({ limit: "1mb" }));
app.get("/api/org", (q, s, n) => ganttAuth(q, s, n), async (req, res) => {
  try {
    const d = await mongoose.connection.db.collection("org_chart").findOne({ _id: "main" });
    res.json({ nodes: (d && d.nodes) || [], links: (d && d.links) || [] });
  } catch (e) { res.status(500).json({ error: "org" }); }
});
app.put("/api/org", (q, s, n) => ganttAuth(q, s, n), async (req, res) => {
  try {
    if (!(await staffCanEdit(req))) return res.status(403).json({ error: "Нет прав" });
    const b = req.body || {};
    const nodes = (Array.isArray(b.nodes) ? b.nodes : []).slice(0, 500).map(function (n) {
      return { id: String(n.id || "").slice(0, 40), type: n.type === "person" ? "person" : "dept", label: String(n.label || "").slice(0, 160), userId: String(n.userId || "").slice(0, 40), x: Number(n.x) || 0, y: Number(n.y) || 0 };
    });
    const ids = new Set(nodes.map(function (n) { return n.id; }));
    const links = (Array.isArray(b.links) ? b.links : []).slice(0, 1000).map(function (l) {
      return { id: String(l.id || "").slice(0, 40), from: String(l.from || "").slice(0, 40), to: String(l.to || "").slice(0, 40) };
    }).filter(function (l) { return ids.has(l.from) && ids.has(l.to); });
    await mongoose.connection.db.collection("org_chart").updateOne({ _id: "main" }, { $set: { nodes: nodes, links: links, updatedAt: new Date() } }, { upsert: true });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: "org" }); }
});
app.put("/api/staff/:id", (q, s, n) => ganttAuth(q, s, n), async (req, res) => {
  try {
    if (!(await staffCanEdit(req))) return res.status(403).json({ error: "Нет прав" });
    let oid; try { oid = new mongoose.Types.ObjectId(req.params.id); } catch (e) { return res.status(400).json({ error: "id" }); }
    const col = mongoose.connection.db.collection("users");
    const cur = await col.findOne({ _id: oid }, { projection: { role: 1 } });
    if (!cur) return res.status(404).json({ error: "Не найден" });
    const b = req.body || {};
    const str = (v, m) => String(v == null ? "" : v).trim().slice(0, m);
    const name = str(b.name, 120);
    if (!name) return res.status(400).json({ error: "Укажите ФИО" });
    const birthday = str(b.birthday, 10);
    if (birthday && !/^\d{2}\.\d{2}\.\d{4}$/.test(birthday)) return res.status(400).json({ error: "Дата рождения: дд.мм.гггг" });
    const set = { name: name, birthday: birthday, department: str(b.department, 160), email: str(b.email, 120), internalPhone: str(b.internalPhone, 40), mobilePhone: str(b.mobilePhone, 40), position: str(b.position, 120) };
    if (cur.role !== "developer") set.role = b.role === "admin" ? "admin" : "user";
    const pw = String(b.password || "");
    if (pw) { if (pw.length < 6) return res.status(400).json({ error: "Пароль: минимум 6 символов" }); set.password = await bcrypt.hash(pw, 10); }
    if (b.avatar) {
      const av = String(b.avatar);
      if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(av) || av.length > 700000) return res.status(400).json({ error: "Фото не подходит" });
      set.avatar = av;
    }
    await col.updateOne({ _id: oid }, { $set: set });
    const d = await col.findOne({ _id: oid }, { projection: { password: 0, features: 0 } });
    res.json({ id: String(d._id), name: d.name, username: d.username, role: d.role, position: d.position || "", department: d.department || "", email: d.email || "", internalPhone: d.internalPhone || "", mobilePhone: d.mobilePhone || "", birthday: d.birthday || "", hasAvatar: typeof d.avatar === "string" && d.avatar.length > 20 });
  } catch (e) { res.status(500).json({ error: "Ошибка сервера" }); }
});
app.delete("/api/staff/:id", (q, s, n) => ganttAuth(q, s, n), async (req, res) => {
  try {
    if (!(await staffCanEdit(req))) return res.status(403).json({ error: "Нет прав" });
    let oid; try { oid = new mongoose.Types.ObjectId(req.params.id); } catch (e) { return res.status(400).json({ error: "id" }); }
    const col = mongoose.connection.db.collection("users");
    const cur = await col.findOne({ _id: oid }, { projection: { role: 1 } });
    if (!cur) return res.status(404).json({ error: "Не найден" });
    if (cur.role === "developer") return res.status(400).json({ error: "Разработчика удалить нельзя" });
    await col.deleteOne({ _id: oid });
    const oc = mongoose.connection.db.collection("org_chart");
    const d = await oc.findOne({ _id: "main" });
    if (d) {
      const id = String(oid);
      const nodes = (d.nodes || []).filter(function (n) { return !(n.type === "person" && n.userId === id); });
      const keep = new Set(nodes.map(function (n) { return n.id; }));
      const links = (d.links || []).filter(function (l) { return keep.has(l.from) && keep.has(l.to); });
      await oc.updateOne({ _id: "main" }, { $set: { nodes: nodes, links: links } });
    }
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: "Ошибка сервера" }); }
});
app.use("/api/orgm", express.json({ limit: "1mb" }));
app.get("/api/orgm", (q, s, n) => ganttAuth(q, s, n), async (req, res) => {
  try {
    const d = await mongoose.connection.db.collection("org_chart").findOne({ _id: "matrix" });
    res.json(d ? { saved: true, groups: d.groups || [], depts: d.depts || [], pms: d.pms || {}, cells: d.cells || {} } : { saved: false });
  } catch (e) { res.status(500).json({ error: "orgm" }); }
});
app.put("/api/orgm", (q, s, n) => ganttAuth(q, s, n), async (req, res) => {
  try {
    if (!(await staffCanEditMx(req))) return res.status(403).json({ error: "Нет прав" });
    const b = req.body || {};
    const s = (v, m) => String(v == null ? "" : v).slice(0, m);
    const key = (k) => s(k, 80).replace(/[.$]/g, "_");
    const groups = (Array.isArray(b.groups) ? b.groups : []).slice(0, 50).map(function (g) { return { id: s(g.id, 40), title: s(g.title, 160), deptIds: (Array.isArray(g.deptIds) ? g.deptIds : []).slice(0, 100).map(function (x) { return s(x, 40); }) }; });
    const depts = (Array.isArray(b.depts) ? b.depts : []).slice(0, 300).map(function (d) { return { id: s(d.id, 40), name: s(d.name, 160), ud: s(d.ud, 160), headId: s(d.headId, 40) }; });
    const pms = {}; const pin = (b.pms && typeof b.pms === "object") ? b.pms : {};
    Object.keys(pin).slice(0, 200).forEach(function (k) { pms[key(k)] = s(pin[k], 40); });
    const cells = {}; const cin = (b.cells && typeof b.cells === "object") ? b.cells : {};
    Object.keys(cin).slice(0, 5000).forEach(function (k) { const a = Array.isArray(cin[k]) ? cin[k].slice(0, 60).map(function (x) { return s(x, 40); }) : []; if (a.length) cells[key(k)] = a; });
    await mongoose.connection.db.collection("org_chart").updateOne({ _id: "matrix" }, { $set: { groups: groups, depts: depts, pms: pms, cells: cells, updatedAt: new Date() } }, { upsert: true });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: "orgm" }); }
});
require("./me-routes")(app, mongoose, bcrypt, express, (q, s, n) => ganttAuth(q, s, n));
require("./rates-routes")(app, (q, s, n) => ganttAuth(q, s, n));
require("./report-routes")(app, mongoose, express, (q, s, n) => ganttAuth(q, s, n), staffCanEdit);
app.get("/api/staff/me", (q, s, n) => ganttAuth(q, s, n), async (req, res) => { res.json({ canEdit: await staffCanEdit(req), canMx: await staffCanEditMx(req) }); });
app.post("/api/staff", (q, s, n) => ganttAuth(q, s, n), async (req, res) => {
  try {
    if (!(await staffCanEdit(req))) return res.status(403).json({ error: "Нет прав" });
    const b = req.body || {};
    const str = (v, m) => String(v == null ? "" : v).trim().slice(0, m);
    const name = str(b.name, 120), username = str(b.username, 40).toLowerCase(), password = String(b.password || "");
    if (!name) return res.status(400).json({ error: "Укажите ФИО" });
    if (!/^[a-z0-9._-]{3,40}$/.test(username)) return res.status(400).json({ error: "Логин: латиница, цифры, точка, от 3 символов" });
    if (password.length < 6) return res.status(400).json({ error: "Пароль: минимум 6 символов" });
    const birthday = str(b.birthday, 10);
    if (birthday && !/^\d{2}\.\d{2}\.\d{4}$/.test(birthday)) return res.status(400).json({ error: "Дата рождения: дд.мм.гггг" });
    let avatar = "";
    if (b.avatar) {
      avatar = String(b.avatar);
      if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(avatar) || avatar.length > 700000) return res.status(400).json({ error: "Фото не подходит" });
    }
    const col = mongoose.connection.db.collection("users");
    if (await col.findOne({ username: username }, { projection: { _id: 1 } })) return res.status(400).json({ error: "Такой логин уже есть" });
    const doc = { username: username, name: name, password: await bcrypt.hash(password, 10), role: b.role === "admin" ? "admin" : "user", birthday: birthday, department: str(b.department, 160), email: str(b.email, 120), internalPhone: str(b.internalPhone, 40), mobilePhone: str(b.mobilePhone, 40), position: str(b.position, 120), avatar: avatar, createdAt: new Date() };
    const r = await col.insertOne(doc);
    res.json({ id: String(r.insertedId), name: name, username: username, role: doc.role, position: doc.position, department: doc.department, email: doc.email, internalPhone: doc.internalPhone, mobilePhone: doc.mobilePhone, birthday: birthday, hasAvatar: !!avatar });
  } catch (e) { res.status(500).json({ error: "Ошибка сервера" }); }
});
app.get("/api/staff", (q, s, n) => ganttAuth(q, s, n), async (req, res) => {
  try {
    const a = await mongoose.connection.db.collection("users").aggregate([
      { $project: { name: 1, username: 1, role: 1, position: 1, department: 1, email: 1, internalPhone: 1, mobilePhone: 1, birthday: 1,
        hasAvatar: { $gt: [ { $strLenCP: { $ifNull: [ "$avatar", "" ] } }, 20 ] } } },
      { $sort: { name: 1 } }
    ]).toArray();
    res.json(a.map(d => Object.assign({}, d, { id: String(d._id), _id: undefined })));
  } catch (e) { res.status(500).json({ error: "staff" }); }
});
app.get("/api/staff/:id/avatar", (q, s, n) => ganttAuth(q, s, n), async (req, res) => {
  try {
    const d = await mongoose.connection.db.collection("users").findOne({ _id: new mongoose.Types.ObjectId(req.params.id) }, { projection: { avatar: 1 } });
    const m = d && typeof d.avatar === "string" && d.avatar.match(/^data:([^;]+);base64,([\s\S]*)$/);
    if (!m) return res.status(404).end();
    res.set("Content-Type", m[1]);
    res.set("Cache-Control", "private, max-age=3600");
    res.send(Buffer.from(m[2], "base64"));
  } catch (e) { res.status(404).end(); }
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
// Проекты и список этапов меняют только разработчик, админ и директор.
const projAuth = async function (req, res, next) {
  try {
    const d = await mongoose.connection.db.collection("users").findOne({ username: req.session.user }, { projection: { role: 1, position: 1 } });
    if (d && (d.role === "developer" || d.role === "admin" || /^\s*директор\s*$/i.test(d.position || ""))) return next();
    res.status(403).json({ error: "Нет прав" });
  } catch (e) { res.status(500).json({ error: "server" }); }
};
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
    const n = await gcol("gantt_tasks").countDocuments({ id: { $in: [from, to] } });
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
const ptype = function (v) { return v === "aux" ? "aux" : v === "mile" ? "mile" : "main"; };
app.post("/api/projects", ganttAuth, projAuth, async function (req, res) {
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
app.put("/api/projects/:id", ganttAuth, projAuth, async function (req, res) {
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
app.delete("/api/projects/:id", ganttAuth, projAuth, async function (req, res) {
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
app.put("/api/gstages/:project", ganttAuth, projAuth, async function (req, res) {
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
        await gcol("gantt_links").deleteMany({ $or: [{ from: { $in: ids } }, { to: { $in: ids } }] });
        await gcol("gantt_tasks").deleteMany({ project: p, id: { $in: ids } });
      }
    }
    await col.deleteMany({ project: p });
    await col.insertMany(list);
    res.json(list.map(function (d) { return { project: d.project, key: d.key, name: d.name, ord: d.ord }; }));
  } catch (e) { res.status(500).json({ error: "server" }); }
});
app.put("/api/gantt/link/:id", ganttAuth, async function (req, res) {
  try {
    const b = req.body || {}, set = {};
    if (b.type != null) { if (["FS", "SS", "FF", "SF"].indexOf(b.type) < 0) return res.status(400).json({ error: "bad" }); set.type = b.type; }
    if (b.lag != null) { const lg = Number(b.lag); if (!Number.isInteger(lg) || lg < -365 || lg > 365) return res.status(400).json({ error: "bad" }); set.lag = lg; }
    const col = gcol("gantt_links"), cur = await col.findOne({ id: gstr(req.params.id, 40) });
    if (!cur) return res.status(404).json({ error: "none" });
    if (set.type && set.type !== cur.type && await col.findOne({ project: cur.project, from: cur.from, to: cur.to, type: set.type })) return res.status(409).json({ error: "dup" });
    if (Object.keys(set).length) await col.updateOne({ _id: cur._id }, { $set: set });
    const o = Object.assign({}, cur, set);
    res.json({ id: o.id, project: o.project, from: o.from, to: o.to, type: o.type, lag: o.lag });
  } catch (e) { res.status(500).json({ error: "server" }); }
});
app.listen(process.env.PORT || 3000);









