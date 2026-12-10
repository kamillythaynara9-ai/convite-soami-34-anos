/* Convite virtual · Aniversário de 34 anos da SOAMI-CPOR/SP
   Contatos, endereços e prazo ficam aqui em cima: para mudar, é só editar. */

const CONVITE = {
  email: "comsoc@cporsp.eb.mil.br",
  emailAssunto: "Confirmação de presença · 34 anos da SOAMI-CPOR/SP",
  emailTexto: "Confirmo minha presença nos eventos de aniversário de 34 anos da SOAMI-CPOR/SP.\n\nNome:\nPosto/graduação (se militar):\nNúmero de acompanhantes:",
  whatsapp: "5511939488270",
  whatsappTexto: "WhatsApp (11) 93948-8270",
  whatsappMensagem: "Olá! Confirmo minha presença nos eventos de aniversário de 34 anos da SOAMI-CPOR/SP. Meu nome é ",
  local1: "Rua Alfredo Pujol, 681 - Santana, São Paulo - SP",
  local2: "Obelisco Mausoléu aos Heróis de 32, Praça Ibrahim Nobre - Ibirapuera, São Paulo - SP",
  prazoConfirmacao: "2026-09-21T23:59:59-03:00"
};

(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Links ---------- */
  const maps = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  const links = {
    maps1: maps(CONVITE.local1),
    maps2: maps(CONVITE.local2),
    whatsapp: "https://wa.me/" + CONVITE.whatsapp + "?text=" + encodeURIComponent(CONVITE.whatsappMensagem),
    email: "mailto:" + CONVITE.email + "?subject=" + encodeURIComponent(CONVITE.emailAssunto) + "&body=" + encodeURIComponent(CONVITE.emailTexto)
  };
  $$("[data-link]").forEach(a => { a.href = links[a.dataset.link]; });
  $("#whatsapp-texto").textContent = CONVITE.whatsappTexto;
  $("#email-texto").textContent = CONVITE.email;

  /* ---------- Abertura: o selo se solta, a faixa se desfaz e o convite aparece ---------- */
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
    setTimeout(() => { cena.hidden = true; }, 650);
  }
  function abrir() {
    if (aberto) return;
    aberto = true;
    cena.classList.add("abrindo");
    setTimeout(seguir, calmo ? 300 : 1400);
    setTimeout(() => cena.addEventListener("click", seguir), 250);
  }
  $("#abrir").addEventListener("click", e => { e.stopPropagation(); abrir(); });
  $("#cartao").addEventListener("click", e => { if (!aberto) { e.stopPropagation(); abrir(); } });

  /* ---------- Prazo: só aparece enquanto ainda dá para confirmar ---------- */
  (function () {
    const ms = new Date(CONVITE.prazoConfirmacao) - new Date();
    if (ms < 0) return;
    const dias = Math.ceil(ms / 86400000), el = $("#prazo");
    el.textContent = dias <= 1 ? "Hoje é o último dia para confirmar." : "Faltam " + dias + " dias para o prazo.";
    el.hidden = false;
  })();

  /* ---------- Setas: cada uma leva à página seguinte ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest(".proxima");
    if (!b) return;
    const alvo = document.getElementById(b.dataset.para);
    if (alvo) alvo.scrollIntoView({ behavior: calmo ? "auto" : "smooth", block: "start" });
  });

  /* ---------- Entrada ao rolar ---------- */
  const alvos = $$(".revelar, .confirmar");
  if ("IntersectionObserver" in window && !calmo) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visivel"); io.unobserve(e.target); }
    }), { threshold: .2 });
    alvos.forEach(a => io.observe(a));
  } else {
    alvos.forEach(a => a.classList.add("visivel"));
  }
})();
