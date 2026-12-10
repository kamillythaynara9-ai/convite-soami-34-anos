/* Convite virtual · Aniversário de 34 anos da SOAMI-CPOR/SP
   Contatos, endereços e datas ficam aqui em cima: para mudar, é só editar. */

const CONVITE = {
  email: "comsoc@cporsp.eb.mil.br",
  emailAssunto: "Confirmação de presença · 34 anos da SOAMI-CPOR/SP",
  emailTexto: "Confirmo minha presença nos eventos de aniversário de 34 anos da SOAMI-CPOR/SP.\n\nNome:\nPosto/graduação (se militar):\nNúmero de acompanhantes:",
  whatsapp: "5511939488270",
  whatsappTexto: "(11) 93948-8270",
  whatsappMensagem: "Olá! Confirmo minha presença nos eventos de aniversário de 34 anos da SOAMI-CPOR/SP. Meu nome é ",
  local1: "Rua Alfredo Pujol, 681 - Santana, São Paulo - SP",
  local2: "Obelisco Mausoléu aos Heróis de 32, Praça Ibrahim Nobre - Ibirapuera, São Paulo - SP",
  primeiroEvento: "2026-09-25T10:00:00-03:00",
  prazoConfirmacao: "2026-09-21T23:59:59-03:00"
};

(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Links ---------- */
  const maps = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const waze = q => "https://waze.com/ul?q=" + encodeURIComponent(q) + "&navigate=yes";
  const links = {
    maps1: maps(CONVITE.local1), waze1: waze(CONVITE.local1),
    maps2: maps(CONVITE.local2), waze2: waze(CONVITE.local2),
    whatsapp: "https://wa.me/" + CONVITE.whatsapp + "?text=" + encodeURIComponent(CONVITE.whatsappMensagem),
    email: "mailto:" + CONVITE.email + "?subject=" + encodeURIComponent(CONVITE.emailAssunto) + "&body=" + encodeURIComponent(CONVITE.emailTexto)
  };
  $$("[data-link]").forEach(a => { a.href = links[a.dataset.link]; });
  $("#whatsapp-texto").textContent = CONVITE.whatsappTexto;
  $("#email-texto").textContent = CONVITE.email;

  /* ---------- Abertura: a medalha gira e o convite aparece ---------- */
  const cena = $("#abertura"), conteudo = $("#conteudo");
  let aberto = false, seguiu = false;
  document.body.classList.add("fechado");
  conteudo.setAttribute("inert", "");

  function seguir() {
    if (seguiu) return;
    seguiu = true;
    document.body.classList.remove("fechado");
    conteudo.removeAttribute("inert");
    window.scrollTo(0, 0);
    cena.classList.add("saindo");
    setTimeout(() => { cena.hidden = true; }, 700);
  }
  function abrir() {
    if (aberto) return;
    aberto = true;
    cena.classList.add("abrindo");
    setTimeout(seguir, calmo ? 300 : 1300);
    // depois de começar, um toque em qualquer lugar segue para o convite
    setTimeout(() => cena.addEventListener("click", seguir), 200);
  }
  $("#abrir").addEventListener("click", e => { e.stopPropagation(); abrir(); });

  /* ---------- Capa: quantos dias faltam (some depois do evento) ---------- */
  (function () {
    const alvo = new Date(CONVITE.primeiroEvento), agora = new Date();
    const el = $("#falta");
    if (agora.toDateString() === alvo.toDateString()) { el.textContent = "É hoje"; el.hidden = false; return; }
    const dias = Math.ceil((alvo - agora) / 86400000);
    if (dias > 0) { el.textContent = dias === 1 ? "Falta 1 dia" : "Faltam " + dias + " dias"; el.hidden = false; }
  })();

  /* ---------- Prazo de confirmação ---------- */
  (function () {
    const ms = new Date(CONVITE.prazoConfirmacao) - new Date();
    const dias = Math.ceil(ms / 86400000);
    let t;
    if (ms < 0) t = "O prazo de confirmação terminou. Em caso de dúvida, fale com a Comunicação Social.";
    else if (dias <= 1) t = "Hoje é o último dia para confirmar.";
    else t = "Faltam " + dias + " dias para o prazo.";
    $("#prazo").textContent = t;
  })();

  /* ---------- Setas: cada uma leva à página seguinte ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest(".proxima");
    if (!b) return;
    const alvo = document.getElementById(b.dataset.para);
    if (alvo) alvo.scrollIntoView({ behavior: calmo ? "auto" : "smooth", block: "start" });
  });

  /* ---------- Entrada ao rolar e linha do dia ---------- */
  const alvos = $$(".revelar, .linha-do-dia, .confirmar");
  if ("IntersectionObserver" in window && !calmo) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
    }), { threshold: .2 });
    alvos.forEach(a => io.observe(a));
  } else {
    alvos.forEach(a => a.classList.add("visivel"));
  }
})();
