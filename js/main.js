/* ==========================================================================
   NL Works · comportamento global
   Todas as páginas usam este arquivo. Para atualizar contato e dados do
   parceiro, edite somente o bloco CONFIG abaixo.
   ========================================================================== */

const CONFIG = {
  marca: "NL Works",

  // Só números, com 55 + DDD. Exemplo de formato: "55DDNNNNNNNNN"
  whatsapp: "5511957617770",
  email: "nlworksofc@gmail.com",

  parceiro: {
    nome: "",
    formacao: "",
    especialidade: "",
    experiencia: "",
    certificacoes: ""
  }
};

/* Conteúdo dos cases exibidos no modal ------------------------------------ */
const CASES = {
  trama: {
    titulo: "E-commerce Streetwear Trama",
    curto: "E-commerce Streetwear Trama",
    tipo: "Site ou plataforma web",
    desafio: "Uma marca de moda streetwear precisa de uma loja virtual rápida e com identidade própria para destacar lançamentos e promoções, controlar estoque por categoria e tamanho, receber pagamentos online com segurança e atualizar banners e produtos sem depender de alterações no código.",
    solucao: "Desenvolvemos um e-commerce full-stack completo com vitrine organizada por departamentos (Masculino, Feminino, Infantil, Camisetas, Calças, Bermudas, Jaquetas, Calçados, Acessórios e Promoções), carrossel promocional dinâmico, barra de avisos, busca, lista de favoritos, sacola de compras, checkout integrado ao Mercado Pago (Pix, cartão e boleto) e painel administrativo protegido para gestão de catálogo, banners e pedidos.",
    tech: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Mercado Pago"]
  },
  casa: {
    titulo: "Suíte de Gestão Operacional do Restaurante Casa de Madeira",
    curto: "Suíte de Gestão do Restaurante Casa de Madeira",
    tipo: "Sistema de gestão",
    desafio: "Um restaurante em operação precisa acompanhar o saldo de cada ingrediente na cozinha, identificar itens abaixo do estoque mínimo antes de faltar e registrar entradas e saídas diárias sem depender de anotações dispersas.",
    solucao: "Desenvolvemos um sistema web de controle de estoque para o Restaurante Casa de Madeira com indicadores em tempo real (itens cadastrados, estoque em dia, alertas de reposição e movimentações do dia), filtros por categoria e situação, e botões de ajuste rápido diretamente na tabela.",
    tech: ["Web Full-Stack", "Banco de Dados Relacional"]
  },
  aurora: {
    titulo: "Aurora Celebrações",
    curto: "Aurora Celebrações",
    tipo: "Site ou plataforma web",
    desafio: "Uma agência de assessoria, cerimonial e decoração de casamentos precisa apresentar seus serviços com elegância, facilitar o contato rápido com noivos e organizar a busca de fornecedores por categoria e cidade.",
    solucao: "Criamos o site institucional e plataforma web da Aurora Celebrações com vitrine de serviços, portfólio, blog, canais diretos de atendimento via WhatsApp e solicitação de orçamento, além de um buscador interativo que filtra fornecedores por serviço e cidade.",
    tech: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "Node.js"]
  },
  saude: {
    titulo: "ConectaSaúde",
    curto: "ConectaSaúde",
    tipo: "Site ou plataforma web",
    desafio: "Uma plataforma educacional de saúde precisa ser aberta para ensinar e fechada para proteger. Pessoas com funções diferentes usam o mesmo sistema, mas nem todas podem ver os mesmos dados.",
    solucao: "Construímos uma plataforma interativa com painéis administrativos definidos pelo perfil de acesso de cada usuário (RBAC). Dados sensíveis aparecem mascarados, em conformidade com a LGPD.",
    tech: ["Node.js", "Express", "PostgreSQL"]
  },
  camada: {
    titulo: "Agenda CamadaZer0",
    curto: "Agenda CamadaZer0",
    tipo: "Sistema de gestão",
    desafio: "Quem produz sob encomenda na impressão 3D precisa acompanhar cada etapa do pedido e saber quanto cada peça gasta de filamento e gera de lucro real, sem perder o controle de sinais pagos e valores a receber.",
    solucao: "Criamos um sistema web de gestão de vendas e produção em quadro Kanban (Novos pedidos, Acabamento e pintura, Aguardando retirada/entrega e Concluídos) com cálculo automático do custo de filamento por gramatura, lucro líquido por pedido, controle de sinais (50%), saldo a receber, Caixa de Entrada, Planejador e cadastro de filamentos.",
    tech: ["JavaScript", "HTML5", "CSS3", "LocalStorage/API"]
  },
  vet: {
    titulo: "Sistema de Gestão de Exames Veterinários (NPT / UMC)",
    curto: "Sistema de Gestão de Exames Veterinários",
    tipo: "Segurança, back-end ou integração",
    desafio: "Imagens de raio-X e lâminas de microscópio precisam ser guardadas com organização, encontradas com facilidade e vistas apenas por quem tem autorização.",
    solucao: "A aplicação web armazena, organiza e permite consultar as imagens dos exames. O acesso é protegido por autenticação em dois fatores com Google Authenticator, e o sistema envia notificações automáticas por e-mail.",
    tech: ["Node.js", "Express", "MySQL", "Nodemailer"]
  },
  auth: {
    titulo: "Módulo Corporativo de Autenticação e Controle de Acesso",
    curto: "Módulo de Autenticação e Controle de Acesso",
    tipo: "Segurança, back-end ou integração",
    desafio: "Quando uma empresa cresce, dar a mesma senha e o mesmo acesso para todos deixa de ser aceitável. É preciso definir o que cada nível de usuário pode ver e alterar.",
    solucao: "Desenvolvemos uma arquitetura modular de segurança web com permissões granulares por nível de usuário e banco de dados em nuvem. Por ser modular, ela serve de base para outros sistemas.",
    tech: ["Java Spring Boot", "Spring Security", "Thymeleaf", "MongoDB Atlas"]
  }
};

(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canAnimate = Boolean(window.gsap && window.ScrollTrigger) && !reduced;
  const ARRIVE_KEY = "nl-transicao";

  window.NL_READY = true;
  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const store = {
    set(value) { try { sessionStorage.setItem(ARRIVE_KEY, value); } catch (e) { /* armazenamento bloqueado */ } },
    clear() { try { sessionStorage.removeItem(ARRIVE_KEY); } catch (e) { /* armazenamento bloqueado */ } }
  };

  /* Contato e dados do parceiro ------------------------------------------- */
  const phone = CONFIG.whatsapp.replace(/\D/g, "");

  const waLink = (text) =>
    `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

  const formatPhone = (n) => {
    const m = n.match(/^55(\d{2})(\d{4,5})(\d{4})$/);
    return m ? `(${m[1]}) ${m[2]}-${m[3]}` : `+${n}`;
  };

  function bindConfig() {
    const values = {
      whatsapp: phone ? formatPhone(phone) : "",
      email: CONFIG.email,
      "parceiro.nome": CONFIG.parceiro.nome,
      "parceiro.formacao": CONFIG.parceiro.formacao,
      "parceiro.especialidade": CONFIG.parceiro.especialidade,
      "parceiro.experiencia": CONFIG.parceiro.experiencia,
      "parceiro.certificacoes": CONFIG.parceiro.certificacoes
    };
    const missing = new Set();

    $$("[data-bind]").forEach((el) => {
      const value = values[el.dataset.bind];
      if (value) el.textContent = value;
      else { el.classList.add("is-pending"); missing.add(el.dataset.bind); }
    });

    $$("[data-wa]").forEach((a) => {
      if (!phone) return; // sem número, o link continua levando à página de contato
      a.href = waLink(`Olá, ${CONFIG.marca}! Vim pelo site e quero conversar sobre um projeto.`);
      a.target = "_blank";
      a.rel = "noopener";
    });
    $$("[data-mail]").forEach((a) => {
      if (CONFIG.email) a.href = `mailto:${CONFIG.email}`;
    });

    if (missing.size) {
      console.warn(`[${CONFIG.marca}] Preencha em js/main.js (CONFIG): ${[...missing].join(", ")}`);
    }
  }

  /* Menu móvel ------------------------------------------------------------ */
  function initMenu() {
    const burger = $(".burger");
    const drawer = $(".drawer");
    if (!burger || !drawer) return;

    const toggle = (open) => {
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      drawer.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      ["main", ".footer", ".wa-float"].forEach((s) => { const el = $(s); if (el) el.inert = open; });
      if (open && canAnimate) {
        gsap.fromTo($$("li, .btn", drawer), { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, delay: 0.12, ease: "power3.out", clearProps: "all" });
      }
    };

    burger.addEventListener("click", () => toggle(burger.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) { toggle(false); burger.focus(); }
    });
    window.matchMedia("(min-width: 900px)").addEventListener("change", (e) => { if (e.matches) toggle(false); });
  }

  /* Barra de progresso de leitura ----------------------------------------- */
  function initProgress() {
    const bar = $(".progress");
    let ticking = false;
    const update = () => {
      const max = root.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
      ticking = false;
    };
    const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    update();
  }

  /* Brilho que acompanha o cursor nos cards -------------------------------- */
  function initSpotlight() {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest?.(".card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
    }, { passive: true });
  }

  /* Transição entre páginas ----------------------------------------------- */
  const curtain = $(".curtain");
  const layers = curtain ? [$(".curtain__a", curtain), $(".curtain__b", curtain)] : [];
  const curtainLabel = curtain ? $(".curtain__label", curtain) : null;
  const curtainName = curtain ? $(".curtain__name", curtain) : null;
  const pageNames = { "index.html": "Início", "projetos.html": "Projetos", "sobre.html": "A dupla", "contato.html": "Contato" };
  const fileOf = (url) => {
    const last = url.pathname.split("/").pop() || "index.html";
    return last.includes(".") ? last : `${last}.html`;
  };
  let leaving = false;

  function resetCurtain() {
    leaving = false;
    root.classList.remove("is-arriving");
    store.clear();
    if (!curtain) return;
    if (window.gsap) gsap.killTweensOf([...layers, curtainLabel]);
    layers.forEach((l) => { l.style.transform = ""; });
    curtain.style.visibility = "";
  }

  function leaveTo(url) {
    if (leaving) return;
    leaving = true;
    curtainName.textContent = pageNames[fileOf(url)] || CONFIG.marca;
    store.set("1");
    gsap.set(curtain, { visibility: "visible" });
    gsap.timeline({ onComplete: () => { window.location.href = url.href; } })
      .fromTo(layers, { y: 0, yPercent: 100 }, { yPercent: 0, duration: 0.65, stagger: 0.09, ease: "power4.inOut" })
      .fromTo(curtainLabel, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" }, "-=0.28");
  }

  function initTransitions() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      const sameSite = url.protocol === window.location.protocol && url.host === window.location.host;
      if (!sameSite || !(fileOf(url) in pageNames)) return;

      if (fileOf(url) === fileOf(window.location) && url.search === window.location.search) {
        if (url.hash) return;
        e.preventDefault();
        const burger = $(".burger");
        if (burger?.getAttribute("aria-expanded") === "true") burger.click();
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        return;
      }
      if (!canAnimate || !curtain) return; // navegação normal

      e.preventDefault();
      const dialog = $("dialog[open]");
      if (dialog) dialog.close();
      leaveTo(url);
    });

    // Voltar/avançar do navegador pode restaurar a página com a cortina fechada
    window.addEventListener("pageshow", (e) => { if (e.persisted) resetCurtain(); });
  }

  /* Entrada: recolhe a cortina e devolve o atraso para as animações */
  function arrive() {
    const arriving = root.classList.contains("is-arriving");
    store.clear();
    if (!arriving) return 0.1;
    if (!canAnimate || !curtain) { resetCurtain(); return 0; }

    curtainName.textContent = pageNames[fileOf(window.location)] || CONFIG.marca;
    gsap.set(curtain, { visibility: "visible" });
    gsap.set(layers, { y: 0, yPercent: 0 });
    root.classList.remove("is-arriving");
    gsap.timeline({ delay: 0.15, onComplete: resetCurtain })
      .to(curtainLabel, { y: -40, opacity: 0, duration: 0.3, ease: "power2.in" })
      .to([layers[1], layers[0]], { yPercent: -100, duration: 0.75, stagger: 0.09, ease: "power4.inOut" }, "-=0.1");
    return 0.75;
  }

  /* Animações de entrada e de rolagem -------------------------------------- */
  const CLEAR = "opacity,transform,translate,rotate,scale";

  function initReveals(delay) {
    const items = $$("[data-reveal]");
    if (!canAnimate) { items.forEach((el) => el.classList.add("is-in")); return; }

    const show = (els, wait = 0) => {
      const fresh = els.filter((el) => !el.classList.contains("is-in"));
      if (!fresh.length) return;
      gsap.set(fresh, { opacity: 0, y: 30 });
      fresh.forEach((el) => el.classList.add("is-in"));
      gsap.to(fresh, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, delay: wait, ease: "power3.out", clearProps: CLEAR });
    };

    show(items.filter((el) => el.closest("[data-intro]")), delay);

    ScrollTrigger.batch(items.filter((el) => !el.closest("[data-intro]")), {
      start: "top 90%",
      once: true,
      onEnter: (batch) => show(batch, window.scrollY < 10 ? delay : 0)
    });

    // Elementos que recebem foco pelo teclado nunca ficam invisíveis
    document.addEventListener("focusin", (e) => {
      const el = e.target.closest?.("[data-reveal]:not(.is-in)");
      if (el) show([el]);
    });

    // Linhas do processo e da linha do tempo se desenham com a rolagem
    const line = $(".steps__line i");
    if (line) {
      const mm = gsap.matchMedia();
      const draw = (axis) => () => {
        gsap.fromTo(line, { [axis]: 0 }, {
          [axis]: 1, ease: "none",
          scrollTrigger: { trigger: ".steps", start: "top 80%", end: axis === "scaleX" ? "top 30%" : "bottom 60%", scrub: 0.6 }
        });
      };
      mm.add("(min-width: 980px)", draw("scaleX"));
      mm.add("(max-width: 979px)", draw("scaleY"));
    }
    if ($(".timeline__line i")) {
      gsap.fromTo(".timeline__line i", { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 65%", scrub: 0.6 }
      });
    }

    $$(".merge path[data-draw]").forEach((path) => {
      const len = path.getTotalLength();
      gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, {
        strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut",
        scrollTrigger: { trigger: path.closest(".merge"), start: "top 85%", once: true }
      });
    });

    window.addEventListener("load", () => ScrollTrigger.refresh());
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }

  /* Hero: comparador caderno x sistema ------------------------------------- */
  function initCompare(delay) {
    const box = $(".compare");
    if (!box) return;
    const range = $("input", box);
    const REST = 39; // aqui se leem os nomes no caderno e a situação no sistema
    const state = { pos: REST };
    let intro = null;
    let dragging = false;

    const set = (value) => {
      state.pos = Math.max(0, Math.min(100, value));
      box.style.setProperty("--pos", `${state.pos}%`);
      range.value = String(Math.round(state.pos));
      range.setAttribute("aria-valuetext", `${Math.round(state.pos)}% caderno, ${100 - Math.round(state.pos)}% sistema`);
    };
    const stopIntro = () => { if (intro) { intro.kill(); intro = null; } };
    const fromPointer = (e) => {
      const r = box.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
    };

    box.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      stopIntro();
      dragging = true;
      box.setPointerCapture(e.pointerId);
      fromPointer(e);
    });
    box.addEventListener("pointermove", (e) => { if (dragging) fromPointer(e); });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach((t) => box.addEventListener(t, () => { dragging = false; }));
    range.addEventListener("input", () => { stopIntro(); set(Number(range.value)); });

    if (!canAnimate) { set(REST); return; }
    set(100);
    intro = gsap.timeline({ delay: delay + 0.9 })
      .to(state, { pos: 8, duration: 1.7, ease: "power3.inOut", onUpdate: () => set(state.pos) })
      .to(state, { pos: REST, duration: 1.2, ease: "power3.inOut", onUpdate: () => set(state.pos) }, "+=0.35");
  }

  /* Filtros do portfólio --------------------------------------------------- */
  function initFilters() {
    const bar = $(".filters");
    const grid = $("[data-filter-grid]");
    if (!bar || !grid) return;
    const cards = $$(".project", grid);
    const buttons = $$("button", bar);
    const status = $("#filter-status");

    // Alterna larguras 7/5 e 5/7; sobrando um card, ele ocupa a linha inteira
    const layout = (visible) => {
      const pattern = [7, 5, 5, 7];
      visible.forEach((card, i) => {
        const lonely = visible.length % 2 === 1 && i === visible.length - 1;
        card.dataset.span = lonely ? 12 : pattern[i % 4];
      });
    };
    const matches = (card, cat) => cat === "todos" || card.dataset.cat.split(" ").includes(cat);

    const apply = (cat) => {
      const visible = cards.filter((c) => matches(c, cat));
      cards.forEach((c) => { c.hidden = !visible.includes(c); c.classList.add("is-in"); });
      layout(visible);
      status.textContent = `${visible.length} projetos exibidos`;
      if (canAnimate) {
        gsap.killTweensOf(cards);
        gsap.fromTo(visible, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, ease: "power3.out", clearProps: CLEAR });
        ScrollTrigger.refresh();
      }
    };

    buttons.forEach((btn) => {
      const cat = btn.dataset.filter;
      $("small", btn).textContent = cards.filter((c) => matches(c, cat)).length;
      btn.addEventListener("click", () => {
        if (btn.getAttribute("aria-pressed") === "true") return;
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        if (!canAnimate) { apply(cat); return; }
        gsap.killTweensOf(cards);
        gsap.to(cards.filter((c) => !c.hidden), { opacity: 0, y: -14, duration: 0.22, ease: "power2.in", onComplete: () => apply(cat) });
      });
    });
    layout(cards);
  }

  /* Modal de detalhes do case ---------------------------------------------- */
  function initModal() {
    const openers = $$("[data-case]");
    if (!openers.length) return;

    const modal = document.createElement("dialog");
    modal.className = "modal";
    modal.setAttribute("aria-labelledby", "case-title");
    modal.innerHTML = `
      <div class="modal__panel">
      <button class="modal__close" type="button" aria-label="Fechar detalhes">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"/></svg>
      </button>
      <div class="modal__visual"></div>
      <div class="modal__body">
        <h2 id="case-title"></h2>
        <div class="modal__cols">
          <section><h3>Desafio do cliente</h3><p data-slot="desafio"></p></section>
          <section><h3>Solução desenvolvida</h3><p data-slot="solucao"></p></section>
        </div>
        <section class="modal__tech"><h3>Tecnologias aplicadas</h3><ul class="tags"></ul></section>
        <div class="modal__foot">
          <a class="btn btn--main" data-slot="cta" href="contato.html">Quero um sistema parecido</a>
          <button class="btn btn--ghost" type="button" data-close>Voltar aos projetos</button>
        </div>
      </div>
      </div>`;
    document.body.append(modal);
    // A animação fica no painel interno: o GSAP pode reposicionar no DOM um <dialog> animado e tirá-lo do modo modal
    const panel = $(".modal__panel", modal);
    let closing = false;

    const open = (id, source) => {
      const data = CASES[id];
      if (!data || modal.open) return;
      $("#case-title", modal).textContent = data.titulo;
      $("[data-slot=desafio]", modal).textContent = data.desafio;
      $("[data-slot=solucao]", modal).textContent = data.solucao;
      $("[data-slot=cta]", modal).href = `contato.html?projeto=${id}`;
      $(".tags", modal).replaceChildren(...data.tech.map((t) => {
        const li = document.createElement("li");
        li.textContent = t;
        return li;
      }));
      $(".modal__visual", modal).replaceChildren($(".mock", source.closest(".project")).cloneNode(true));

      modal.showModal();
      panel.scrollTop = 0;
      document.body.style.overflow = "hidden";
      if (canAnimate) {
        gsap.fromTo(panel, { opacity: 0, y: 60, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: "power4.out", clearProps: CLEAR });
        gsap.fromTo($$(".modal__body > *", modal), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.07, delay: 0.14, ease: "power3.out", clearProps: CLEAR });
      }
    };

    const close = () => {
      if (closing || !modal.open) return;
      if (!canAnimate) { modal.close(); return; }
      closing = true;
      gsap.to(panel, { opacity: 0, y: 40, duration: 0.25, ease: "power2.in", onComplete: () => modal.close() });
    };

    openers.forEach((btn) => btn.addEventListener("click", () => open(btn.dataset.case, btn)));
    modal.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest(".modal__close, [data-close]")) close();
    });
    modal.addEventListener("close", () => {
      closing = false;
      document.body.style.overflow = "";
      if (window.gsap) gsap.set(panel, { clearProps: CLEAR });
    });

    // projetos.html#aurora abre o case direto, útil para mandar a um cliente
    const direct = openers.find((b) => b.dataset.case === window.location.hash.slice(1));
    if (direct) open(direct.dataset.case, direct);
  }

  /* Formulário de orçamento ------------------------------------------------ */
  function initForm() {
    const form = $("#orcamento");
    if (!form) return;
    const preview = $("#previa");
    const status = $(".form__status", form);
    const get = (name) => (new FormData(form).get(name) || "").toString().trim();

    const rules = {
      nome: (v) => (v.length >= 2 ? "" : "Escreva seu nome para sabermos com quem falar."),
      tipo: (v) => (v ? "" : "Escolha um tipo de projeto. Se tiver dúvida, marque “Ainda não sei”."),
      ideia: (v) => (v.length >= 15 ? "" : "Conte um pouco mais sobre a ideia, com pelo menos 15 caracteres.")
    };

    const check = (name) => {
      const message = rules[name](get(name));
      $(`#erro-${name}`).textContent = message;
      $$(`[name="${name}"]`, form).forEach((el) => el.setAttribute("aria-invalid", String(Boolean(message))));
      return !message;
    };

    const message = (bold, blank = "") => {
      const b = (t) => (bold ? `*${t}*` : t);
      const company = get("empresa");
      return [
        `Olá, ${CONFIG.marca}! Quero pedir um orçamento.`,
        "",
        `${b("Nome:")} ${get("nome") || blank}`,
        ...(company ? [`${b("Empresa:")} ${company}`] : []),
        `${b("Tipo de projeto:")} ${get("tipo") || blank}`,
        "",
        b("Minha ideia:"),
        get("ideia") || blank
      ].join("\n");
    };
    const refresh = () => { preview.textContent = message(false, "…"); };

    const ref = CASES[new URLSearchParams(window.location.search).get("projeto")];
    if (ref) {
      const radio = $$('[name="tipo"]', form).find((r) => r.value === ref.tipo);
      if (radio) radio.checked = true;
      form.elements.ideia.value = `Quero um sistema parecido com este projeto: ${ref.curto}. `;
    }

    form.addEventListener("input", (e) => {
      refresh();
      status.textContent = "";
      const name = e.target.name;
      if (rules[name] && $(`#erro-${name}`).textContent) check(name);
    });
    form.addEventListener("focusout", (e) => {
      if (e.target.type !== "radio" && rules[e.target.name] && e.target.value) check(e.target.name);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const invalid = Object.keys(rules).filter((name) => !check(name));
      if (invalid.length) {
        status.textContent = "";
        $(`[name="${invalid[0]}"]`, form).focus();
        return;
      }
      if (e.submitter?.value === "email") {
        const subject = encodeURIComponent(`Orçamento: ${get("tipo")}`);
        window.location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${encodeURIComponent(message(false).replace(/\n/g, "\r\n"))}`;
        status.textContent = "Mensagem pronta no seu aplicativo de e-mail. Confira e envie por lá.";
      } else {
        window.open(waLink(message(true)), "_blank", "noopener");
        status.textContent = "Mensagem pronta no WhatsApp. Confira e toque em enviar por lá.";
      }
    });

    refresh();
  }

  /* Copiar e-mail ao clicar ------------------------------------------------ */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function fallbackCopy(text) {
    return new Promise((resolve) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      ta.remove();
      resolve();
    });
  }

  function initCopyEmail() {
    $$("[data-copy-email]").forEach((btn) => {
      let timer = null;
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const email = CONFIG.email || btn.dataset.copyEmail || "nlworksofc@gmail.com";
        copyText(email).then(() => {
          btn.classList.remove("is-copied");
          void btn.offsetWidth;
          btn.classList.add("is-copied");
          clearTimeout(timer);
          timer = setTimeout(() => {
            btn.classList.remove("is-copied");
          }, 2200);
        });
      });
    });
  }

  /* Início ------------------------------------------------------------------ */
  bindConfig();
  initCopyEmail();
  initMenu();
  initProgress();
  initSpotlight();
  initTransitions();
  initFilters();
  const delay = arrive();
  initReveals(delay);
  initCompare(delay);
  initModal();
  initForm();
})();