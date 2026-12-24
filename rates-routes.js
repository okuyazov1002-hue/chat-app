// UPMO: официальный курс ЦБ Узбекистана (сколько сумов стоит 1 EUR и 1 USD). Обновляется раз в час.
const URL_CBU = process.env.CBU_URL || "https://cbu.uz/ru/arkhiv-kursov-valyut/json/";
module.exports = function (app, ganttAuth) {
  let last = null, next = 0, busy = null;
  const day = (s) => String(s).split(".").reverse().join("-");

  async function load() {
    const r = await fetch(URL_CBU, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const list = await r.json(), out = { UZS: 1 };
    for (const c of ["EUR", "USD"]) {
      const x = list.filter((i) => i.Ccy === c).sort((a, b) => (day(a.Date) < day(b.Date) ? 1 : -1))[0];
      const v = x && Number(String(x.Rate).replace(",", ".")) / (Number(x.Nominal) || 1);
      if (!(v > 0)) throw new Error("нет курса " + c);
      out[c] = v; out.date = x.Date;
    }
    return out;
  }

  app.get("/api/rates", (q, s, n) => ganttAuth(q, s, n), async (req, res) => {
    if (Date.now() > next) {
      busy = busy || load().then((x) => { last = x; next = Date.now() + 36e5; })
        .catch((e) => { next = Date.now() + 6e4; console.error("Курс ЦБ:", e.message); })
        .finally(() => { busy = null; });
      await busy;
    }
    last ? res.json(last) : res.status(503).json({ error: "Курс ЦБ недоступен" });
  });
};
