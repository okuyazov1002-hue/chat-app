/* UPMO: выезжающий слева блок "Профиль" */
(function () {
  var css = '#upf{position:fixed;left:100px;top:20px;bottom:20px;width:320px;max-width:calc(100vw - 120px);z-index:200;box-sizing:border-box;padding:22px;overflow:auto;scrollbar-width:none;border-radius:32px;background:#fff;color:#222;font-family:Inter,system-ui,sans-serif;font-size:12px;box-shadow:0 12px 40px rgba(0,0,0,.22);transform:translateX(-24px);opacity:0;visibility:hidden;transition:.25s}'
    + '#upf.on{transform:none;opacity:1;visibility:visible}#upf h3{margin:0 0 14px;font-size:15px}#upf .x{position:absolute;right:16px;top:16px;width:30px;height:30px;padding:0;margin:0;background:#fff;color:#222}'
    + '#upf .ph{width:96px;height:96px;border-radius:50%;margin:0 auto 8px;background:#eee center/cover;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:700;color:#777}'
    + '#upf .nm{text-align:center;font-weight:700;font-size:14px}#upf .ps{text-align:center;color:#666;margin:3px 0 8px}'
    + '#upf label{display:block;margin-top:10px;color:#666}#upf input[type=text],#upf input[type=password]{display:block;width:100%;height:36px;box-sizing:border-box;margin-top:4px;padding:0 14px;border:0;border-radius:18px;background:#fff;color:#222;font:inherit;box-shadow:inset 3px 3px 7px #d6d6d6,inset -3px -3px 7px #fff}'
    + '#upf button{width:100%;height:36px;margin-top:12px;border:0;border-radius:18px;background:#444;color:#fff;font:inherit;font-weight:600;cursor:pointer;box-shadow:3px 3px 9px #ccc}'
    + '#upf .lnk{background:#fff;color:#222;margin-top:4px}#upf hr{border:0;border-top:1px solid #e5e5e5;margin:18px 0 0}#upf .msg{margin-top:8px;text-align:center;min-height:15px}';
  var box, btn, photo = "";

  function el(tag, attrs, parent) {
    var e = document.createElement(tag);
    for (var k in attrs) e[k] = attrs[k];
    if (parent) parent.appendChild(e);
    return e;
  }
  function field(title, type) {
    var l = el("label", { textContent: title }, box);
    return el("input", { type: type || "text" }, l);
  }
  function say(m, text, ok) { m.textContent = text; m.style.color = ok ? "#1f7a3d" : "#b3261e"; }
  function api(url, method, body) {
    return fetch(url, { method: method || "GET", headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || "Ошибка"); return j; }); });
  }

  function build() {
    el("style", { textContent: css }, document.head);
    box = el("div", { id: "upf" }, document.body);
    el("h3", { textContent: "Профиль" }, box);
    el("button", { type: "button", className: "x", textContent: "\u2715", onclick: close }, box);
    var ph = el("div", { className: "ph" }, box);
    var file = el("input", { type: "file", accept: "image/*", hidden: true }, box);
    ph.style.cursor = "context-menu"; ph.title = "Правая кнопка мыши: сменить фото"; ph.oncontextmenu = function (e) { e.preventDefault(); file.click(); };
    var nm = el("div", { className: "nm" }, box), ps = el("div", { className: "ps" }, box), lg = el("div", { className: "ps" }, box);
    var mob = field("Мобильный телефон"), int = field("Внутренний телефон"), mail = field("Email"), bd = field("Дата рождения (дд.мм.гггг)");
    el("hr", {}, box);
    var p0 = field("Старый пароль", "password"), p1 = field("Новый пароль", "password"), p2 = field("Новый пароль ещё раз", "password");
    var sl = el("label", {}, box), cb = el("input", { type: "checkbox" }, sl); sl.appendChild(document.createTextNode(" Показать пароли")); cb.style.cssText = "accent-color:#444;vertical-align:-2px"; cb.onchange = function () { p0.type = p1.type = p2.type = cb.checked ? "text" : "password"; };
    var save = el("button", { type: "button", textContent: "Сохранить" }, box), m1 = el("div", { className: "msg" }, box);
    p0.autocomplete = "current-password"; p1.autocomplete = p2.autocomplete = "new-password";

    function showPhoto(src, name) {
      ph.style.backgroundImage = src ? 'url("' + src + '")' : "none";
      ph.textContent = src ? "" : (name || "?").charAt(0);
    }
    box.load = function () {
      photo = ""; m1.textContent = ""; cb.checked = false; cb.onchange(); p0.value = p1.value = p2.value = "";
      save.disabled = true;
      api("/api/me").then(function (u) {
        nm.textContent = u.name;
        ps.textContent = [u.position, u.department].filter(Boolean).join(", ");
        lg.textContent = "Логин: " + u.username;
        mob.value = u.mobilePhone; int.value = u.internalPhone; mail.value = u.email; bd.value = u.birthday;
        showPhoto(u.avatar, u.name);
        save.disabled = false;
      }).catch(function (e) { say(m1, e.message); });
    };
    file.onchange = function () {
      var f = file.files[0]; if (!f) return;
      var img = new Image(), url = URL.createObjectURL(f);
      img.onload = function () {
        var s = Math.min(img.width, img.height), c = el("canvas", { width: 256, height: 256 });
        var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, 256, 256);
        g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 256, 256);
        photo = c.toDataURL("image/jpeg", 0.85);
        showPhoto(photo); URL.revokeObjectURL(url); file.value = "";
        say(m1, "Нажмите \u00ABСохранить\u00BB", true);
      };
      img.onerror = function () { say(m1, "Фото не открылось"); };
      img.src = url;
    };
    save.onclick = function () {
      var pw = !!(p1.value || p2.value);
      if (pw && !p0.value) return say(m1, "Введите старый пароль");
      if (pw && p1.value !== p2.value) return say(m1, "Новые пароли не совпадают");
      if (pw && p1.value.length < 6) return say(m1, "Пароль: минимум 6 символов");
      var body = { mobilePhone: mob.value, internalPhone: int.value, email: mail.value, birthday: bd.value.trim() };
      if (photo) body.avatar = photo;
      save.disabled = true;
      api("/api/me", "PUT", body).then(function () {
        photo = "";
        if (!pw) return say(m1, "Сохранено", true);
        return api("/api/me/password", "PUT", { oldPassword: p0.value, newPassword: p1.value })
          .then(function () { p0.value = p1.value = p2.value = ""; say(m1, "Сохранено, пароль изменён", true); })
          .catch(function (e) { say(m1, "Данные сохранены, пароль нет: " + e.message); });
      }).catch(function (e) { say(m1, e.message); }).then(function () { save.disabled = false; });
    };
  }
  function close() { if (box) box.classList.remove("on"); }

  document.addEventListener("click", function (e) {
    btn = e.target.closest && e.target.closest("#upmoProfile");
    if (btn) {
      e.preventDefault(); e.stopPropagation();
      if (!box) build();
      if (box.classList.contains("on")) return close();
      box.load(); void box.offsetWidth; box.classList.add("on");
    } else if (box && !box.contains(e.target)) close();
  }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
