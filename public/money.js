/* UPMO: валюта контракта, пересчёт по курсу ЦБ и переключатель валюты */
window.upmoCur = function (code) { return /^(CSM01|PSP01)$/.test(code) ? "EUR" : "USD"; };
window.upmoMoney = (function () {
  var SIGN = { EUR: "€", USD: "$", UZS: "сум" }, rates = null, wait = null;
  function num(x) { return x.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function load() {
    wait = wait || fetch("/api/rates", { credentials: "same-origin" }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { rates = j; }).catch(function () { rates = null; }).then(function () { wait = null; });
    return wait;
  }
  function conv(v, from, to) { return from === to ? v : v * rates[from] / rates[to]; }
  // Сумы показываем в миллиардах, евро и доллары в миллионах.
  function parts(v, cur) { return cur === "UZS" ? { sign: "", num: num(v / 1e9), unit: "млрд сум" } : { sign: SIGN[cur], num: num(v / 1e6), unit: "млн" }; }
  function text(v, cur) { var p = parts(v, cur); return p.sign + p.num + " " + p.unit; }
  function note(from, to) {
    var a = from, b = to;
    if (a === "UZS") { a = to; b = from; }
    return from === to ? "" : "1 " + SIGN[a] + " = " + (rates[a] / rates[b]).toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: b === "UZS" ? 2 : 4 }) + " " + SIGN[b] + " · курс ЦБ на " + rates.date;
  }
  // opts: [код, подпись]; free: что доступно без курса.
  function make(opts, cur, free, pick) {
    var box = document.createElement("div"), knob = document.createElement("i");
    box.className = "cur-sw"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Валюта");
    box.style.setProperty("--k", opts.length); box.appendChild(knob);
    var btns = opts.map(function (o, i) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = o[1]; b.dataset.cur = o[0];
      b.onclick = function () { set(i); pick(o[0]); };
      box.appendChild(b);
      return b;
    });
    function set(i) { btns.forEach(function (b, k) { b.setAttribute("aria-pressed", k === i); }); knob.style.transform = "translateX(" + i * 100 + "%)"; }
    function allow(ok) { btns.forEach(function (b) { b.disabled = !ok && b.dataset.cur !== free; b.title = b.disabled ? "Курс ЦБ недоступен" : ""; }); }
    set(opts.findIndex(function (o) { return o[0] === cur; }));
    allow(!!rates);
    load().then(function () { allow(!!rates); });
    return box;
  }
  var st = document.createElement("style");
  st.textContent = ".cur-sw{position:relative;display:grid;grid-template-columns:repeat(var(--k),1fr);box-sizing:border-box;height:32px;padding:4px;border-radius:16px;background:#363636;box-shadow:inset 2px 2px 6px rgba(0,0,0,.45),inset -2px -2px 5px rgba(255,255,255,.06)}"
    + ".cur-sw i{position:absolute;left:4px;top:4px;bottom:4px;width:calc((100% - 8px)/var(--k));border-radius:12px;background:#5c5c5c;box-shadow:0 3px 8px rgba(0,0,0,.4);transition:transform .35s ease}"
    + ".cur-sw button{position:relative;min-width:0;padding:0 12px;border:0;border-radius:12px;background:none;color:#b8b8b8;font:600 11px Inter,system-ui,sans-serif;white-space:nowrap;cursor:pointer}"
    + ".cur-sw button[aria-pressed=true]{color:#fff}.cur-sw button:disabled{opacity:.45;cursor:not-allowed}.cur-sw button:focus-visible{outline:2px solid #e0a91b;outline-offset:-1px}"
    + "@media(prefers-reduced-motion:reduce){.cur-sw i{transition:none}}";
  document.head.appendChild(st);
  return { conv: conv, parts: parts, text: text, note: note, make: make };
})();
