(function () {
  var S = window.VEYA || {};
  var $ = function (id) { return document.getElementById(id); };
  var isPlaceholder = function (v) { return !v || /^PLACEHOLDER/i.test(v); };

  var ICONS = {
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
    facebook: '<path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.4-3.5 3.6V11H8v3.5h2.5V21H14v-6.5h2.4l.6-3.5h-3V9.2c0-.4.3-.7.7-.7z"/>',
    tiktok: '<path d="M13 3h3c.3 2.3 2 4.1 4.5 4.3v3.1c-1.7 0-3.2-.5-4.5-1.4v6.3a5.6 5.6 0 1 1-5.6-5.6c.3 0 .6 0 .9.1v3.2a2.5 2.5 0 1 0 1.7 2.3z"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor"/>',
    pinterest: '<circle cx="12" cy="12" r="9"/><path d="M11 9.5c.5-1.4 3.5-1.6 4 .5.4 1.7-.6 4-2.4 4-1 0-1.6-.8-1.4-1.7M12 11.5 10 20"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10.5V16M8 7.8v.1M11.5 16v-3.2c0-1.4.9-2.3 2-2.3s2 .8 2 2.3V16M11.5 10.5V16"/>',
    email: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>'
  };
  function svg(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  // ---- Profile ----
  if (S.portrait) $("avatar").style.backgroundImage = 'url("' + S.portrait + '")';
  if (S.name) $("name").textContent = S.name;
  $("role").textContent = S.role || "";
  $("intro").textContent = S.intro || "";

  // ---- Email written out; tap to copy (same behaviour as the portfolio) ----
  var COPY = '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="4.5" y="4.5" width="7" height="7" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M9.5 2.5h-5a2 2 0 0 0-2 2v5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
  var TICK = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="m3 7.5 2.6 2.5L11 4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function copyButton(address) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy";
    btn.setAttribute("aria-label", "Copy email address " + address);
    btn.innerHTML = '<span class="copy__text"><span class="copy__addr">' + esc(address) + '</span><span class="copy__done" aria-hidden="true">Copied!</span></span><span class="copy__icon">' + COPY + "</span>";
    var icon = btn.querySelector(".copy__icon"), t;
    var live = document.createElement("span");
    live.className = "sr-only"; live.setAttribute("role", "status");
    btn.appendChild(live);
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = address; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove();
    }
    btn.addEventListener("click", function () {
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(address).catch(fallback);
      else fallback();
      icon.innerHTML = TICK; btn.classList.add("is-copied"); live.textContent = "Email address copied";
      clearTimeout(t);
      t = setTimeout(function () { icon.innerHTML = COPY; btn.classList.remove("is-copied"); live.textContent = ""; }, 1600);
    });
    return btn;
  }

  // ---- Icons ----
  var ul = $("socials");
  (S.socials || []).forEach(function (s) {
    var li = document.createElement("li");
    var el;
    if (s.icon === "email" && !isPlaceholder(s.url)) {
      $("email").appendChild(copyButton(s.url));   // shown on its own line under the icons
      return;
    }
    if (isPlaceholder(s.url)) {
      el = document.createElement("span");
      el.className = "is-placeholder";
      el.title = s.label + " link coming soon (placeholder in config.js)";
    } else {
      el = document.createElement("a");
      var isMail = s.icon === "email";
      el.href = isMail ? "mailto:" + s.url : s.url;
      if (!isMail) { el.target = "_blank"; el.rel = "noopener"; }
    }
    el.setAttribute("aria-label", s.label);
    el.innerHTML = svg(s.icon);
    li.appendChild(el);
    ul.appendChild(li);
  });

  // ---- Link cards ----
  var ARROW = '<svg class="card__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  var PLUS = '<svg class="card__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  function esc(t) { var d = document.createElement("div"); d.textContent = t || ""; return d.innerHTML; }

  // On localhost, swap live addresses for local copies (see localPreview in config.js)
  var isLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  function previewUrl(url) {
    if (!isLocal) return url;
    var map = S.localPreview || {};
    for (var live in map) {
      if (url === live || url.indexOf(live + "/") === 0) return map[live] + url.slice(live.length);
    }
    return url;
  }

  var list = $("links");
  (S.links || []).forEach(function (l, i) {
    var li = document.createElement("li");
    li.className = "reveal";
    var isForm = l.action === "form";
    var soon = !isForm && isPlaceholder(l.url);
    var el;
    if (isForm) {
      el = document.createElement("button");
      el.type = "button";
      el.className = "card card--feature";
      el.setAttribute("aria-expanded", "false");
      el.setAttribute("aria-controls", "enquire");
      el.addEventListener("click", function () {
        var open = el.getAttribute("aria-expanded") !== "true";
        el.setAttribute("aria-expanded", String(open));
        document.dispatchEvent(new CustomEvent("veya:form", { detail: { open: open } }));
      });
    } else if (soon) {
      el = document.createElement("div");
      el.className = "card is-placeholder";
      el.title = "Link coming soon (placeholder in config.js)";
    } else {
      el = document.createElement("a");
      el.className = "card";
      el.href = previewUrl(l.url);
      el.target = "_blank"; el.rel = "noopener";
    }
    var num = String(i + 1).padStart(2, "0");
    el.innerHTML =
      '<span class="card__photo">' + (l.photo ? '<img src="' + esc(l.photo.src) + '" alt="' + esc(l.photo.alt) + '" width="76" height="76" loading="lazy" decoding="async">' : "") + "</span>" +
      '<span class="card__body"><span class="card__num">' + num + (soon ? '<span class="card__soon">Coming soon</span>' : "") + '</span><span class="card__title">' + esc(l.title) + '</span><span class="card__detail">' + esc(l.detail) + "</span></span>" +
      (isForm ? PLUS : ARROW);
    li.appendChild(el);
    list.appendChild(li);
  });

  // ---- Enquiry form: open / close ----
  var F = S.form || {};
  var panel = $("enquire");
  var form = $("form");
  var status = $("status");
  var formCard = document.querySelector(".card--feature");

  function setOpen(open, fromLink) {
    panel.classList.toggle("is-open", open);
    if (open) panel.removeAttribute("inert"); else panel.setAttribute("inert", "");
    if (formCard) formCard.setAttribute("aria-expanded", String(open));
    if (open) {
      setTimeout(function () {
        var r = panel.getBoundingClientRect();
        if (fromLink || r.bottom > window.innerHeight) {
          (fromLink ? formCard : panel).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: fromLink ? "start" : "nearest" });
        }
      }, 120);
    }
  }
  document.addEventListener("veya:form", function (e) { setOpen(e.detail.open); });
  // A link ending in #work-with-me (e.g. from Instagram) opens the form straight away
  if (location.hash === "#work-with-me") setOpen(true, true);

  // Service pills
  var chips = $("chips");
  (F.services || []).forEach(function (s) {
    var label = document.createElement("label");
    label.className = "chip";
    label.innerHTML = '<input type="checkbox" name="services" value="' + esc(s) + '"><span>' + esc(s) + "</span>";
    chips.appendChild(label);
  });

  // ---- Enquiry form: check and send ----
  function say(msg, isError) { status.textContent = msg; status.classList.toggle("is-error", !!isError); }
  form.addEventListener("input", function (e) {
    var f = e.target.closest(".field"); if (f) f.classList.remove("is-invalid");
    if (status.classList.contains("is-error")) say("");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var services = d.getAll("services");
    var name = (d.get("name") || "").trim();
    var email = (d.get("email") || "").trim();
    var bad = [];
    if (!name) bad.push(form.elements.name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) bad.push(form.elements.email);
    bad.forEach(function (el) { el.closest(".field").classList.add("is-invalid"); });
    if (!services.length) return say("Please choose at least one service.", true);
    if (bad.length) { bad[0].focus(); return say(!name ? "Please add your name." : "Please add a valid email address.", true); }

    var data = {
      services: services.join(", "),
      name: name,
      email: email,
      business: (d.get("business") || "").trim(),
      message: (d.get("message") || "").trim()
    };
    var btn = form.querySelector(".form__send");

    if (F.endpoint && !isPlaceholder(F.endpoint)) {
      btn.disabled = true; say("Sending…");
      fetch(F.endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(Object.assign({ _subject: F.emailSubject }, data)) })
        .then(function (r) { if (!r.ok) throw new Error(); form.reset(); say(F.thanks || "Thank you!"); })
        .catch(function () { say("Sorry, that didn't send. Please email " + F.email + " instead.", true); })
        .then(function () { btn.disabled = false; });
      return;
    }

    // No form service set: open the visitor's email app with everything filled in
    var body =
      "Hi Sairah,\n\n" +
      "Services: " + data.services + "\n" +
      "Name: " + data.name + "\n" +
      "Email: " + data.email + "\n" +
      (data.business ? "Business / property: " + data.business + "\n" : "") +
      "\n" + (data.message || "") + "\n";
    window.location.href = "mailto:" + F.email + "?subject=" + encodeURIComponent(F.emailSubject || "Enquiry") + "&body=" + encodeURIComponent(body);
    say("Your email app should open with your message ready to send. If it doesn't, email me at " + F.email + ".");
  });

  $("year").textContent = new Date().getFullYear();

  // ---- Entrance animation: stagger each .reveal ----
  document.querySelectorAll(".reveal").forEach(function (el, i) { el.style.setProperty("--i", i); });
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.add("is-ready"); }); });
})();
