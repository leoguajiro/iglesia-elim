/* Iglesia Elim — comportamiento compartido por index.html y eventos.html.
   Menú, tema, revelar al bajar, próximo servicio, eventos, lightbox,
   versículo del día y donaciones (enlaces de pago de Stripe).
   El idioma lo maneja idioma.js; aquí los textos se escriben en español
   y se vuelven a pintar cuando cambia el idioma (evento iglesia-lang). */
(function () {
  "use strict";
  function $(id) { return document.getElementById(id); }
  function lang() { return window.IglesiaLang ? window.IglesiaLang.get() : "es"; }
  function t(s) { return window.IglesiaLang ? window.IglesiaLang.t(s) : s; }
  function scrollToEl(el, opts) { if (el && el.scrollIntoView) el.scrollIntoView(opts); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* ---------- Menú móvil ---------- */
  var menuBtn = $("menuBtn"), navLinks = $("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Tema claro/oscuro (persistente, día por defecto) ---------- */
  function paintThemeBtn() {
    var b = $("themeBtn");
    if (!b) return;
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    b.querySelector(".theme-ico").textContent = dark ? "☀" : "☾";
    b.setAttribute("aria-pressed", dark ? "true" : "false");
  }
  var themeBtn = $("themeBtn");
  if (themeBtn) {
    paintThemeBtn();
    themeBtn.addEventListener("click", function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      var next = dark ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { window.localStorage.setItem("iglesia-elim-tema", next); } catch (e) {}
      paintThemeBtn();
    });
  }

  /* ---------- Volver arriba ---------- */
  var toTop = $("toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 600);
    }, { passive: true });
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Revelar al bajar (independiente; si falla, todo visible) ---------- */
  window.__revealOk = true;
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Próximo servicio (horarios reales publicados) ----------
     Sábado 5:00–10:00 a. m. · Domingo 9:00 a. m. · Martes 3:00 o 8:00 p. m. */
  var SERVICIOS = [
    { dia: 6, hora: 5, fin: 10, es: "sábado", en: "Saturday", horaEs: "5:00 a. m. – 10:00 a. m.", horaEn: "5:00 a.m. – 10:00 a.m." },
    { dia: 0, hora: 9, fin: 11, es: "domingo", en: "Sunday", horaEs: "9:00 a. m.", horaEn: "9:00 a.m." },
    { dia: 2, hora: 15, fin: 21, es: "martes", en: "Tuesday", horaEs: "3:00 p. m. o 8:00 p. m. (confirma el horario)", horaEn: "3:00 p.m. or 8:00 p.m. (please confirm the time)" }
  ];
  function proximoServicio(now) {
    var best = null;
    for (var add = 0; add < 8; add++) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + add);
      for (var i = 0; i < SERVICIOS.length; i++) {
        var s = SERVICIOS[i];
        if (d.getDay() !== s.dia) continue;
        var fin = new Date(d.getFullYear(), d.getMonth(), d.getDate(), s.fin);
        if (now < fin) { best = { s: s, fecha: d, hoy: add === 0 }; add = 99; break; }
      }
    }
    return best;
  }
  function paintNext() {
    var el = $("nextService");
    if (!el) return;
    var p = proximoServicio(new Date());
    if (!p) return;
    var en = lang() === "en";
    var dia = p.hoy ? (en ? "today, " + p.s.en : "hoy, " + p.s.es) : (en ? p.s.en : p.s.es);
    el.textContent = (en ? "Next service: " : "Próximo servicio: ") + dia + " · " + (en ? p.s.horaEn : p.s.horaEs);
  }
  paintNext();

  /* ---------- Eventos: muestra en la principal ---------- */
  function paintPreview() {
    var box = $("eventosPreview");
    if (!box) return;
    box.innerHTML = "";
    if (typeof EVENTS === "undefined" || !EVENTS.length) {
      box.innerHTML = "<p class='lead'>" + esc(t("Pronto compartiremos fotos de nuestros eventos. Escríbenos por WhatsApp para saber más.")) + "</p>";
      return;
    }
    EVENTS.slice(0, 3).forEach(function (ev) {
      var a = document.createElement("a");
      a.className = "event-card";
      a.href = "eventos.html#" + encodeURIComponent(ev.id);
      var cover = ev.portada
        ? '<img src="' + esc(ev.portada) + '" alt="' + esc(t(ev.titulo) + " — Iglesia Pentecostal Elim") + '" loading="lazy" width="640" height="360">'
        : '<span class="event-cover-ph" aria-hidden="true">☕</span>';
      var n = ev.fotos ? ev.fotos.length : 0;
      var count = n > 0 ? n + " " + t(n === 1 ? "foto" : "fotos") : t("Fotos próximamente");
      var meta = [ev.fecha ? t(ev.fecha) : "", ev.lugar ? t(ev.lugar) : ""].filter(Boolean).join(" · ");
      a.innerHTML = cover +
        '<div class="event-body"><h3>' + esc(t(ev.titulo)) + "</h3>" +
        (meta ? '<p class="event-date">' + esc(meta) + "</p>" : "") +
        "<p>" + esc(t(ev.descripcion)) + "</p>" +
        '<span class="event-count">' + esc(count) + " →</span></div>";
      box.appendChild(a);
    });
  }
  paintPreview();

  /* ---------- Lightbox accesible (por evento, sin cruzar eventos) ---------- */
  var lb = $("lightbox"), lbImg = $("lbImg"), lbCap = $("lbCap"), lbCount = $("lbCount");
  var lbList = [], lbCur = 0, lbReturnFocus = null;
  function showLB() {
    var f = lbList[lbCur];
    if (!f) return;
    lbImg.src = f.src;
    lbImg.alt = f.caption;
    lbCap.textContent = f.caption;
    if (lbCount) lbCount.textContent = (lang() === "en" ? "Photo " : "Foto ") + (lbCur + 1) +
      (lang() === "en" ? " of " : " de ") + lbList.length + (f.evento ? " · " + f.evento : "");
    $("lbPrev").style.display = lbList.length > 1 ? "" : "none";
    $("lbNext").style.display = lbList.length > 1 ? "" : "none";
  }
  function openLB(list, i, opener) {
    lbList = list; lbCur = i; lbReturnFocus = opener || document.activeElement;
    showLB();
    lb.classList.add("open");
    document.body.classList.add("lb-open");
    $("lbClose").focus();
  }
  function closeLB() {
    lb.classList.remove("open");
    document.body.classList.remove("lb-open");
    lbImg.removeAttribute("src");
    if (lbReturnFocus && lbReturnFocus.focus) lbReturnFocus.focus();
  }
  if (lb) {
    $("lbClose").addEventListener("click", closeLB);
    $("lbPrev").addEventListener("click", function () { lbCur = (lbCur - 1 + lbList.length) % lbList.length; showLB(); });
    $("lbNext").addEventListener("click", function () { lbCur = (lbCur + 1) % lbList.length; showLB(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLB(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLB();
      else if (e.key === "ArrowLeft") $("lbPrev").click();
      else if (e.key === "ArrowRight") $("lbNext").click();
      else if (e.key === "Tab") {
        var btns = [$("lbClose"), $("lbPrev"), $("lbNext")].filter(function (b) { return b.style.display !== "none"; });
        var first = btns[0], last = btns[btns.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var touchX = null;
    lb.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) < 45) return;
      if (dx < 0) $("lbNext").click(); else $("lbPrev").click();
    }, { passive: true });
  }

  /* ---------- Página de eventos: índice + lista completa ---------- */
  function paintEventos() {
    var lista = $("eventosLista"), indice = $("eventosIndice");
    if (!lista) return;
    lista.innerHTML = "";
    if (indice) indice.innerHTML = "";
    if (typeof EVENTS === "undefined" || !EVENTS.length) {
      lista.innerHTML = "<p class='evento-vacio'>" + esc(t("Pronto compartiremos fotos de nuestros eventos. Escríbenos por WhatsApp para saber más.")) + "</p>";
      return;
    }
    EVENTS.forEach(function (ev) {
      if (indice) {
        var link = document.createElement("a");
        link.href = "#" + ev.id;
        link.textContent = t(ev.titulo);
        indice.appendChild(link);
      }
      var div = document.createElement("article");
      div.className = "evento-bloque";
      div.id = ev.id;
      var meta = [ev.fecha ? t(ev.fecha) : "", ev.lugar ? t(ev.lugar) : ""].filter(Boolean).join(" · ");
      var h = "<h2>" + esc(t(ev.titulo)) + "</h2>" +
        (meta ? "<p class='event-date'>" + esc(meta) + "</p>" : "") +
        "<p>" + esc(t(ev.descripcion)) + "</p>";
      if (ev.fotos && ev.fotos.length) {
        h += "<div class='evento-fotos'>";
        ev.fotos.forEach(function (f, i) {
          var cap = t(f.caption);
          h += "<figure><button type='button' class='thumb-btn' data-ev='" + esc(ev.id) + "' data-idx='" + i +
            "' aria-label='" + esc(t("Ver foto en grande") + ": " + cap) + "'>" +
            "<img src='" + esc(f.src) + "' alt='" + esc(cap + " — Iglesia Pentecostal Elim") +
            "' loading='lazy' width='640' height='480'></button>" +
            "<figcaption>" + esc(cap) + "</figcaption></figure>";
        });
        h += "</div>";
      } else {
        h += "<p class='evento-vacio'>" + esc(t("Aún no hay fotos publicadas de este evento.")) + "</p>";
      }
      div.innerHTML = h;
      lista.appendChild(div);
    });
  }
  paintEventos();
  var listaEl = $("eventosLista");
  if (listaEl && lb) {
    listaEl.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".thumb-btn") : null;
      if (!btn || typeof EVENTS === "undefined") return;
      var ev = null;
      EVENTS.forEach(function (x) { if (x.id === btn.getAttribute("data-ev")) ev = x; });
      if (!ev) return;
      var list = (ev.fotos || []).map(function (f) {
        return { src: f.src, caption: t(f.caption), evento: t(ev.titulo) };
      });
      openLB(list, Number(btn.getAttribute("data-idx")), btn);
    });
  }
  if (location.hash && listaEl) {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    scrollToEl(target);
  }

  /* ---------- Versículo del día ---------- */
  var VERSES = [
    "«Este es el día que hizo Jehová; nos gozaremos y alegraremos en él». — Salmo 118:24",
    "«Jehová es mi pastor; nada me faltará». — Salmo 23:1",
    "«Todo lo puedo en Cristo que me fortalece». — Filipenses 4:13",
    "«El amor nunca deja de ser». — 1 Corintios 13:8",
    "«Estad quietos, y conoced que yo soy Dios». — Salmo 46:10",
    "«Yo soy el camino, y la verdad, y la vida». — Juan 14:6",
    "«La paz os dejo, mi paz os doy». — Juan 14:27"
  ];
  function paintVerse() {
    var el = $("verseDay");
    if (!el) return;
    var i = Math.floor(Date.now() / 86400000) % VERSES.length;
    el.textContent = t("Versículo del día: " + VERSES[i]);
  }
  paintVerse();

  /* ---------- Donar / Ayudar (pago seguro con Stripe) ---------- */
  /* Enlaces de pago de Stripe. Única: monto libre, mínimo $5.
     Mensual: $10, $25, $50 o $100 al mes, cada monto con su enlace;
     un monto personalizado distinto usa el de $25. */
  var STRIPE_LINK_UNICA = "https://donate.stripe.com/00wcN52xxdYYepdafu7IY00";
  var STRIPE_LINKS_MENSUAL = {
    10: "https://buy.stripe.com/9B6aEX3BBf324OD73i7IY02",
    25: "https://donate.stripe.com/6oU9ATegfcUU4OD87m7IY01",
    50: "https://buy.stripe.com/7sYfZh2xx1cc1Cr73i7IY03",
    100: "https://buy.stripe.com/dRm8wPegf8EEa8X0EU7IY04"
  };
  var donarBtn = $("donarBtn");
  if (donarBtn) {
    var MIN = 5, CONFIRM_OVER = 1000;
    var state = { project: "", amount: 25, freq: "Una sola vez", donor: "", anon: false, bigConfirmed: false };
    var custom = $("donarCustom"), donorName = $("donarName"), donorAnon = $("donarAnon");
    var errBox = $("donarError"), status = $("donarStatus");
    function money(n) { return "$" + n.toFixed(2); }
    function amountError() {
      if (!isFinite(state.amount) || state.amount < MIN) {
        return "Escribe un monto de $5 o más para donar.";
      }
      return "";
    }
    function render(announce) {
      var en = lang() === "en";
      var suffix = state.freq === "Cada mes" ? (en ? " / month" : " / mes") : "";
      $("donarProject").textContent = t(state.project || "Elige un proyecto");
      $("sumProject").textContent = t(state.project || "Elige un proyecto");
      $("sumFreq").textContent = t(state.freq);
      /* #sumDonor NO se traduce por diccionario: el nombre va tal cual. */
      $("sumDonor").textContent = state.anon ? t("Anónimo") : (state.donor.trim() ? state.donor.trim() : t("Sin nombre"));
      $("sumAmount").textContent = isFinite(state.amount) ? money(state.amount) + suffix : "—";
      var err = amountError();
      if (err) { errBox.textContent = t(err); errBox.classList.add("show"); }
      else { errBox.textContent = ""; errBox.classList.remove("show"); }
      donarBtn.setAttribute("aria-disabled", (err || !state.project) ? "true" : "false");
      donarBtn.href = !state.project ? "#donarGrid" : (state.freq === "Cada mes"
        ? (STRIPE_LINKS_MENSUAL[state.amount] || STRIPE_LINKS_MENSUAL[25])
        : STRIPE_LINK_UNICA);
      document.querySelectorAll(".amount-chip").forEach(function (c) {
        var active = Number(c.getAttribute("data-amount")) === state.amount && !custom.value;
        c.classList.toggle("active", active);
        c.setAttribute("aria-pressed", active ? "true" : "false");
      });
      if (announce && status) {
        status.textContent = t(state.project || "Elige un proyecto") + " · " +
          (isFinite(state.amount) ? money(state.amount) : "") + suffix + " · " + t(state.freq);
      }
    }
    document.querySelectorAll("#donarGrid .donar-card").forEach(function (card) {
      card.addEventListener("click", function () {
        document.querySelectorAll("#donarGrid .donar-card").forEach(function (c) {
          c.classList.remove("selected");
          c.setAttribute("aria-pressed", "false");
          c.querySelector(".choose").textContent = t("Seleccionar");
        });
        card.classList.add("selected");
        card.setAttribute("aria-pressed", "true");
        card.querySelector(".choose").textContent = t("Seleccionado ✓");
        state.project = card.getAttribute("data-project");
        state.amount = Number(card.getAttribute("data-amount"));
        state.bigConfirmed = false;
        custom.value = "";
        render(true);
        var panel = $("donarPanel");
        var rect = panel ? panel.getBoundingClientRect() : null;
        var panelVisible = rect && rect.top >= 0 && rect.top < window.innerHeight;
        if (!panelVisible) {
          scrollToEl(panel, { behavior: "smooth", block: "start" });
        }
      });
    });
    document.querySelectorAll(".donar-freq").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".donar-freq").forEach(function (x) {
          x.classList.remove("active"); x.setAttribute("aria-pressed", "false");
        });
        b.classList.add("active"); b.setAttribute("aria-pressed", "true");
        state.freq = b.getAttribute("data-freq");
        render(true);
      });
    });
    document.querySelectorAll(".amount-chip").forEach(function (c) {
      c.addEventListener("click", function () {
        state.amount = Number(c.getAttribute("data-amount"));
        state.bigConfirmed = false;
        custom.value = "";
        render(true);
      });
    });
    custom.addEventListener("input", function () {
      state.amount = custom.value === "" ? NaN : parseFloat(custom.value);
      state.bigConfirmed = false;
      render(false);
    });
    donorName.addEventListener("input", function () {
      state.donor = donorName.value;
      render(false);
    });
    donorAnon.addEventListener("change", function () {
      state.anon = donorAnon.checked;
      if (state.anon) { donorName.value = ""; state.donor = ""; }
      donorName.disabled = state.anon;
      render(true);
    });
    donarBtn.addEventListener("click", function (ev) {
      if (!state.project) {
        ev.preventDefault();
        errBox.textContent = t("Primero elige un proyecto para continuar.");
        errBox.classList.add("show");
        scrollToEl($("donarGrid"), { behavior: "smooth", block: "start" });
        return;
      }
      if (amountError()) { ev.preventDefault(); render(true); custom.focus(); return; }
      if (state.amount > CONFIRM_OVER && !state.bigConfirmed) {
        state.bigConfirmed = true;
        errBox.textContent = t("Ese monto es mayor de $1,000. Revisa que sea correcto y pulsa el botón otra vez para continuar al pago seguro.");
        errBox.classList.add("show");
        ev.preventDefault();
        return;
      }
      /* Mensual: enlace según monto (10/25/50/100); otro monto usa $25. */
      var link = state.freq === "Cada mes"
        ? (STRIPE_LINKS_MENSUAL[state.amount] || STRIPE_LINKS_MENSUAL[25])
        : STRIPE_LINK_UNICA;
      if (!link) {
        errBox.textContent = t("El enlace de pago aún no está conectado. Escríbenos a elimiglesiapentecostal@gmail.com.");
        errBox.classList.add("show");
        return;
      }
      window.location.href = link;
    });
    render(false);
    window.__donarRender = function () { render(false); };
  }

  /* Al cambiar el idioma, repintar lo dinámico ya traducido. */
  document.addEventListener("iglesia-lang", function () {
    paintNext();
    paintPreview();
    paintEventos();
    paintVerse();
    if (window.__donarRender) window.__donarRender();
    document.querySelectorAll("#donarGrid .donar-card .choose").forEach(function (el) {
      var card = el.closest(".donar-card");
      el.textContent = t(card && card.classList.contains("selected") ? "Seleccionado ✓" : "Seleccionar");
    });
    if (lb && lb.classList.contains("open")) showLB();
  });
})();
