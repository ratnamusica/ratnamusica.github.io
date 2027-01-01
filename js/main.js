(function () {
  "use strict";

  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  initLightbox();

  function initLightbox() {
    var gallery = document.querySelector("[data-gallery]");
    var dialog = document.querySelector("[data-lightbox]");
    if (!gallery || !dialog || typeof dialog.showModal !== "function") return;

    var triggers = Array.prototype.slice.call(gallery.querySelectorAll(".gallery-open"));
    var bigImg = dialog.querySelector("[data-lightbox-img]");
    var caption = dialog.querySelector("[data-lightbox-caption]");
    var current = 0;
    var lastTrigger = null;

    function show(index) {
      current = (index + triggers.length) % triggers.length;
      var img = triggers[current].querySelector("img");
      var cap = triggers[current].closest("figure").querySelector("figcaption");
      bigImg.src = img.currentSrc || img.src;
      bigImg.alt = img.alt;
      caption.textContent = (cap ? cap.textContent : "") + "  ·  " + (current + 1) + " / " + triggers.length;
    }

    triggers.forEach(function (btn, i) {
      btn.addEventListener("click", function () {
        lastTrigger = btn;
        show(i);
        dialog.showModal();
      });
    });

    dialog.querySelector("[data-lightbox-prev]").addEventListener("click", function () { show(current - 1); });
    dialog.querySelector("[data-lightbox-next]").addEventListener("click", function () { show(current + 1); });
    dialog.querySelector("[data-lightbox-close]").addEventListener("click", function () { dialog.close(); });

    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
    });
    dialog.addEventListener("close", function () {
      if (lastTrigger) lastTrigger.focus();
    });
  }

  var form = document.getElementById("contact-form");
  if (!form) return;

  var isEnglish = document.documentElement.lang === "en";
  var bookingBlocks = form.querySelectorAll(".booking-only");

  function syncRequestType() {
    var checked = form.querySelector('input[name="tipo"]:checked');
    var isBooking = checked && checked.value === "booking";
    bookingBlocks.forEach(function (block) {
      block.hidden = !isBooking;
      block.querySelectorAll("select, input").forEach(function (el) {
        if (el.dataset.requiredWhenBooking === "true") el.required = isBooking;
      });
    });
  }

  form.querySelectorAll('input[name="tipo"]').forEach(function (radio) {
    radio.addEventListener("change", syncRequestType);
  });

  // Prefill from links such as contatti.html?corso=sitar&livello=principiante
  var params = new URLSearchParams(window.location.search);
  var course = params.get("corso");
  var level = params.get("livello");
  if (course || level) {
    var bookingRadio = form.querySelector('input[name="tipo"][value="booking"]');
    if (bookingRadio) bookingRadio.checked = true;
  }
  if (course) {
    var courseSelect = form.querySelector("#corso");
    if (courseSelect && courseSelect.querySelector('option[value="' + CSS.escape(course) + '"]')) {
      courseSelect.value = course;
    }
  }
  if (level) {
    var levelRadio = form.querySelector('input[name="livello"][value="' + CSS.escape(level) + '"]');
    if (levelRadio) levelRadio.checked = true;
  }
  syncRequestType();

  function labelFor(el) {
    if (!el) return "";
    if (el.tagName === "SELECT") return el.options[el.selectedIndex] ? el.options[el.selectedIndex].text : "";
    return el.value;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    var data = new FormData(form);
    var typeEl = form.querySelector('input[name="tipo"]:checked');
    var isBooking = typeEl && typeEl.value === "booking";
    var levelEl = form.querySelector('input[name="livello"]:checked');
    var modeEl = form.querySelector('input[name="modalita"]:checked');

    var L = isEnglish
      ? { subjInfo: "Information request", subjBook: "Booking request", name: "Name", email: "Email", phone: "Phone", course: "Course", level: "Level", pack: "Package", packVal: "5 Theory lessons + 5 Practice lessons", mode: "Mode", avail: "Availability", msg: "Message" }
      : { subjInfo: "Richiesta informazioni", subjBook: "Richiesta di prenotazione", name: "Nome", email: "Email", phone: "Telefono", course: "Percorso", level: "Livello", pack: "Pacchetto", packVal: "5 lezioni di Teoria + 5 lezioni di Pratica", mode: "Modalità", avail: "Disponibilità", msg: "Messaggio" };

    var lines = [
      L.name + ": " + (data.get("nome") || ""),
      L.email + ": " + (data.get("email") || ""),
      L.phone + ": " + (data.get("telefono") || "-"),
      L.course + ": " + labelFor(form.querySelector("#corso"))
    ];
    if (isBooking) {
      lines.push(L.level + ": " + (levelEl ? levelEl.parentElement.textContent.trim() : "-"));
      lines.push(L.pack + ": " + L.packVal);
      lines.push(L.mode + ": " + (modeEl ? modeEl.parentElement.textContent.trim() : "-"));
      lines.push(L.avail + ": " + (data.get("disponibilita") || "-"));
    }
    lines.push("", L.msg + ":", data.get("messaggio") || "");

    var subject = (isBooking ? L.subjBook : L.subjInfo) + " — Suromondal";
    var href = "mailto:" + form.dataset.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));

    var status = document.getElementById("form-status");
    if (status) {
      status.hidden = false;
      status.querySelector("a").setAttribute("href", href);
      status.focus();
    }
    window.location.href = href;
  });
})();
