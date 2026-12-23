// UPMO: личный профиль. Каждый меняет только свою запись.
module.exports = function (app, mongoose, bcrypt, express, ganttAuth) {
  const auth = (q, s, n) => ganttAuth(q, s, n);
  const users = () => mongoose.connection.db.collection("users");
  const str = (v, m) => String(v == null ? "" : v).trim().slice(0, m);

  async function me(req) {
    const su = req.session && req.session.user;
    if (!su) return null;
    const un = typeof su === "string" ? su : (su.username || su.name);
    let d = un ? await users().findOne({ username: un }) : null;
    const id = su._id || su.id;
    if (!d && id) d = await users().findOne({ _id: new mongoose.Types.ObjectId(String(id)) });
    return d;
  }
  const view = (d) => ({
    name: d.name || "", username: d.username || "", position: d.position || "", department: d.department || "",
    email: d.email || "", internalPhone: d.internalPhone || "", mobilePhone: d.mobilePhone || "",
    birthday: d.birthday || "", avatar: typeof d.avatar === "string" ? d.avatar : ""
  });
  const fail = (res) => res.status(500).json({ error: "Ошибка сервера" });

  app.use("/api/me", express.json({ limit: "1mb" }));

  app.get("/api/me", auth, async (req, res) => {
    try {
      const d = await me(req);
      if (!d) return res.status(404).json({ error: "Не найден" });
      res.json(view(d));
    } catch (e) { fail(res); }
  });

  app.put("/api/me", auth, async (req, res) => {
    try {
      const d = await me(req);
      if (!d) return res.status(404).json({ error: "Не найден" });
      const b = req.body || {};
      const set = {};
      const limits = { email: 120, internalPhone: 40, mobilePhone: 40, birthday: 10 };
      for (const k in limits) if (b[k] !== undefined) set[k] = str(b[k], limits[k]);
      if (set.birthday && !/^\d{2}\.\d{2}\.\d{4}$/.test(set.birthday)) return res.status(400).json({ error: "Дата рождения: дд.мм.гггг" });
      if (b.avatar) {
        const av = String(b.avatar);
        if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(av) || av.length > 700000) return res.status(400).json({ error: "Фото не подходит" });
        set.avatar = av;
      }
      if (Object.keys(set).length) await users().updateOne({ _id: d._id }, { $set: set });
      res.json(view(Object.assign(d, set)));
    } catch (e) { fail(res); }
  });

  app.put("/api/me/password", auth, async (req, res) => {
    try {
      const d = await me(req);
      if (!d) return res.status(404).json({ error: "Не найден" });
      const oldPw = String((req.body || {}).oldPassword || "");
      const newPw = String((req.body || {}).newPassword || "");
      if (!(await bcrypt.compare(oldPw, String(d.password || "")))) return res.status(400).json({ error: "Старый пароль неверный" });
      if (newPw.length < 6) return res.status(400).json({ error: "Пароль: минимум 6 символов" });
      await users().updateOne({ _id: d._id }, { $set: { password: await bcrypt.hash(newPw, 10) } });
      res.json({ ok: true });
    } catch (e) { fail(res); }
  });
};
