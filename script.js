/* Convite virtual · Aniversário de 34 anos da SOAMI-CPOR/SP
   Contatos e endereços ficam aqui em cima: para mudar, é só editar. */

const CONVITE = {
  email: "comsoc@cporsp.eb.mil.br",
  emailAssunto: "Confirmação de presença · 34 anos da SOAMI-CPOR/SP",
  emailTexto: "Confirmo minha presença nos eventos de aniversário de 34 anos da SOAMI-CPOR/SP.\n\nNome:\nPosto/graduação (se militar):\nNúmero de acompanhantes:",
  whatsapp: "5511939488270",
  whatsappTexto: "WhatsApp (11) 93948-8270",
  whatsappMensagem: "Olá! Confirmo minha presença nos eventos de aniversário de 34 anos da SOAMI-CPOR/SP. Meu nome é ",
  local1: "Rua Alfredo Pujol, 681 - Santana, São Paulo - SP",
  local2: "Obelisco Mausoléu aos Heróis de 32, Praça Ibrahim Nobre - Ibirapuera, São Paulo - SP"
};

(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const calmo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const raiz = document.documentElement;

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

  /* ---------- Abertura: arrastar gira a medalha; um toque também ---------- */
  const cena = $("#abertura"), moeda = $("#moeda"), conteudo = $("#conteudo");
  document.body.classList.add("fechado");
  conteudo.setAttribute("inert", "");
  let angulo = -26, inicioX = null, base = 0, girou = false, seguiu = false;

  const pintar = () => moeda.style.setProperty("--giro", angulo + "deg");
  function seguir() {
    if (seguiu) return;
    seguiu = true;
    document.body.classList.remove("fechado");
    conteudo.removeAttribute("inert");
    window.scrollTo(0, 0);
    cena.classList.add("saindo");
    setTimeout(() => { cena.hidden = true; }, 700);
  }
  function girar() {
    if (girou) return;
    girou = true;
    cena.classList.add("girando");
    // termina mostrando o verso (o "34"): a próxima meia-volta depois do ponto atual, mais uma volta inteira
    angulo = (Math.floor((angulo - 180) / 360) + 2) * 360 + 180;
    if (calmo) angulo = 180;
    pintar();
    setTimeout(seguir, calmo ? 700 : 2300);
    setTimeout(() => cena.addEventListener("click", seguir), 400);
  }
  moeda.addEventListener("pointerdown", e => {
    if (girou) return;
    inicioX = e.clientX; base = angulo;
    moeda.setPointerCapture(e.pointerId);
    moeda.classList.add("arrastando");
  });
  moeda.addEventListener("pointermove", e => {
    if (inicioX === null || girou) return;
    angulo = base + (e.clientX - inicioX) * 0.9;
    pintar();
  });
  const soltar = () => {
    if (inicioX === null) return;
    inicioX = null;
    moeda.classList.remove("arrastando");
    girar();
  };
  moeda.addEventListener("pointerup", soltar);
  moeda.addEventListener("pointercancel", soltar);
  moeda.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); girar(); } });

  /* ---------- Estrelas do céu da noite ---------- */
  const estrelas = $("#estrelas");
  let semente = 7;
  const aleatorio = () => (semente = (semente * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("i");
    const t = 1 + aleatorio() * 1.6;
    s.style.cssText = `left:${(aleatorio() * 100).toFixed(2)}%;top:${(aleatorio() * 70).toFixed(2)}%;width:${t.toFixed(1)}px;height:${t.toFixed(1)}px;animation-delay:${(aleatorio() * 4).toFixed(2)}s`;
    estrelas.appendChild(s);
  }

  /* ---------- O dia passa com a rolagem ----------
     --dia: 0 na capa (aurora), 1 na Formatura (manhã), 2 na Solenidade (noite) e depois. */
  const marcos = ["capa", "manha", "noite"].map(id => $("#" + id));
  const relogio = $("#relogio"), horas = $$(".hora", relogio);
  function centro(el) { const r = el.getBoundingClientRect(); return r.top + r.height / 2 + window.scrollY; }
  let centros = [];
  const medir = () => { centros = marcos.map(centro); atualizar(); };
  function atualizar() {
    const meio = window.scrollY + window.innerHeight / 2;
    let dia;
    if (meio <= centros[0]) dia = 0;
    else if (meio <= centros[1]) dia = (meio - centros[0]) / (centros[1] - centros[0]);
    else if (meio <= centros[2]) dia = 1 + (meio - centros[1]) / (centros[2] - centros[1]);
    else dia = 2;
    raiz.style.setProperty("--dia", dia.toFixed(3));
    raiz.style.setProperty("--manha", Math.max(0, 1 - Math.abs(dia - 1)).toFixed(3));
    raiz.style.setProperty("--nascer", Math.max(0, 1 - Math.abs(dia - .5) * 2.2).toFixed(3));
    raiz.style.setProperty("--tarde", Math.max(0, 1 - Math.abs(dia - 1.5) * 2.2).toFixed(3));
    raiz.style.setProperty("--noite-t", Math.min(1, Math.max(0, dia - 1)).toFixed(3));
    // o relógio aparece entre a mensagem e a confirmação
    const conf = $("#confirmar").getBoundingClientRect().top;
    const visivel = dia > .55 && conf > window.innerHeight * .55;
    relogio.classList.toggle("visivel", visivel);
    relogio.style.setProperty("--enche", Math.min(1, Math.max(0, dia - 1)).toFixed(3));
    horas[0].classList.toggle("ativa", dia < 1.5);
    horas[1].classList.toggle("ativa", dia >= 1.5);
    document.body.classList.toggle("e-noite", dia >= 1.5);
  }
  window.addEventListener("scroll", atualizar, { passive: true });
  window.addEventListener("resize", medir);
  window.addEventListener("load", medir);
  medir();

  /* ---------- Traje: abre e fecha ---------- */
  $$(".traje-botao").forEach(b => {
    const painel = document.getElementById(b.getAttribute("aria-controls"));
    const abre = $(".abre", b), texto = abre.textContent;
    b.addEventListener("click", () => {
      const aberto = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!aberto));
      painel.hidden = aberto;
      abre.textContent = aberto ? texto : "Fechar";
      medir();
    });
  });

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
