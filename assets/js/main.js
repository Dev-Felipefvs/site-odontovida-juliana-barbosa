/* Odontovida — interações */
(function () {
  "use strict";
  var WHATSAPP = "5582996655596", root = document.documentElement;
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add("ready"); }); });

  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(a.getAttribute("data-wa"));
    a.target = "_blank"; a.rel = "noopener";
  });

  var top = document.getElementById("top"), wa = document.querySelector(".wa");
  function onScroll() { var y = window.scrollY; top.classList.toggle("is-solid", y > 30); wa.classList.toggle("is-visible", y > window.innerHeight * 0.7); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // aberto agora? (seg–sex, 8h–17h, horário de Maceió UTC-3)
  var st = document.getElementById("status"), dot = document.querySelector(".hero__tag .dot");
  if (st) {
    var now = new Date(Date.now() - 3 * 3600e3), d = now.getUTCDay(), h = now.getUTCHours() + now.getUTCMinutes() / 60;
    var open = d >= 1 && d <= 5 && h >= 8 && h < 17;
    st.textContent = open ? "Aberto agora · até 17h" : "Fechado agora · seg a sex, 8h–17h";
    if (!open) dot.classList.add("is-off");
  }

  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add("is-in"); }); }

  // avaliações
  var wall = document.getElementById("wall"), more = document.getElementById("more"), STEP = 12, shown = STEP, key = "all";
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function render() {
    var list = (window.REVIEWS || []).filter(function (r) { return key === "all" || r.k === key; });
    wall.innerHTML = list.slice(0, shown).map(function (r, i) {
      return '<li class="card" style="animation-delay:' + ((i % STEP) * 0.04) + 's"><p>' + esc(r.t) + '</p><footer><b>' + esc(r.n) + '</b><span class="stars" aria-label="' + r.s + ' estrelas">' + "★★★★★".slice(0, r.s) + "</span></footer></li>";
    }).join("");
    more.hidden = shown >= list.length;
  }
  document.querySelectorAll(".chip").forEach(function (c) {
    c.addEventListener("click", function () {
      document.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("is-on"); x.setAttribute("aria-pressed", "false"); });
      c.classList.add("is-on"); c.setAttribute("aria-pressed", "true"); key = c.dataset.k; shown = STEP; render();
    });
  });
  more.addEventListener("click", function () { shown += STEP; render(); });
  render();

  // arrastar o rolo de fotos (mouse)
  var reel = document.querySelector(".reel");
  if (reel && window.matchMedia("(pointer: fine)").matches) {
    var down = false, sx = 0, sl = 0, moved = false;
    reel.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = reel.scrollLeft; });
    window.addEventListener("pointermove", function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; reel.classList.add("is-drag"); } reel.scrollLeft = sl - dx; });
    window.addEventListener("pointerup", function () { if (!down) return; down = false; reel.classList.remove("is-drag"); });
  }

  // formulário → WhatsApp
  var form = document.getElementById("form"), status = form.querySelector(".form__status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = form.nome.value.trim(), field = form.nome.closest(".field");
    if (nome.length < 2) { field.classList.add("is-invalid"); status.textContent = "Escreva o seu nome para continuar."; form.nome.focus(); return; }
    field.classList.remove("is-invalid");
    var lines = ["Olá! Vim pelo site da Odontovida.", "", "*Nome:* " + nome, "*Interesse:* " + form.tipo.value];
    if (form.periodo.value) lines.push("*Melhor período:* " + form.periodo.value);
    status.textContent = "Abrindo o WhatsApp com a sua mensagem…";
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });

  var y = document.getElementById("y"); if (y) y.textContent = new Date().getFullYear();
})();
