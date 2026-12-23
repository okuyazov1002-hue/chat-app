// UPMO: данные отчёта по проектам. Каждая загрузка сохраняется отдельной записью, старые не удаляются.
module.exports = function (app, mongoose, express, ganttAuth, canEdit) {
  const auth = (q, s, n) => ganttAuth(q, s, n);
  const col = () => mongoose.connection.db.collection("report_data");
  const str = (v) => String(v == null ? "" : v).trim().slice(0, 250);
  const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
  const date = (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "");
  const fail = (res) => res.status(500).json({ error: "Ошибка сервера" });

  app.use("/api/report", express.json({ limit: "3mb" }));

  app.get("/api/report", auth, async (req, res) => {
    try {
      const all = await col().find({}, { projection: { _id: 0, project: 1, totals: 1 } }).sort({ at: 1 }).toArray();
      const last = {};
      all.forEach((d) => { last[d.project] = d.totals; });
      res.json({ canEdit: await canEdit(req), totals: last });
    } catch (e) { fail(res); }
  });

  app.get("/api/report/:code", auth, async (req, res) => {
    try {
      const d = await col().find({ project: str(req.params.code) }, { projection: { _id: 0 } }).sort({ at: -1 }).limit(1).toArray();
      res.json(d[0] || null);
    } catch (e) { fail(res); }
  });

  app.post("/api/report/:code", auth, async (req, res) => {
    try {
      if (!(await canEdit(req))) return res.status(403).json({ error: "Нет прав" });
      const code = str(req.params.code);
      const src = (req.body || {}).rows;
      if (!/^[A-Za-z0-9_-]{2,20}$/.test(code) || !Array.isArray(src) || !src.length || src.length > 8000) return res.status(400).json({ error: "Нет данных" });
      const rows = src.map((r) => [str(r[0]), str(r[1]), str(r[2]), str(r[3]), str(r[4]), num(r[5]), num(r[6]), num(r[7]), date(r[8]), date(r[9]), date(r[10]), date(r[11]), str(r[12])]);
      const sum = (i) => rows.reduce((a, r) => a + r[i], 0);
      const totals = { total: sum(5), plan: sum(6), fact: sum(7) };
      await col().insertOne({ project: code, at: new Date(), by: str((req.session.user || {}).username), rows: rows, totals: totals });
      res.json({ ok: true, totals: totals });
    } catch (e) { fail(res); }
  });
};
