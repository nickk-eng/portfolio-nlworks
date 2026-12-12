<div align="center">
  <img src="img/logo.svg" alt="Logo NL Works" width="110" />
  <h1>NL Works — Portfólio Institucional</h1>
  <p>
    Site institucional e vitrine de projetos da <strong>NL Works</strong>, estúdio de desenvolvimento de software sob medida formado por <strong>Nicholas Moura</strong> e <strong>Luiz</strong>.
  </p>

  <p>
    <a href="https://nickk-eng.github.io/portfolio-nlworks/" target="_blank">
      <img src="https://img.shields.io/badge/Acessar%20Site%20Online-7C3AED?style=for-the-badge&logo=githubpages&logoColor=white" alt="Acessar Site Online" />
    </a>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111111" alt="JavaScript" />
    <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=111111" alt="GSAP" />
  </p>
</div>

---

## Sobre o Projeto

O **NL Works** foi projetado para apresentar os sistemas desenvolvidos pela dupla e facilitar o contato direto com clientes que precisam tirar ideias do papel ou substituir controles manuais por sistemas web sob medida.

Toda a aplicação foi construída com **HTML, CSS e JavaScript puro (Vanilla ES6+)**, sem necessidade de etapa de build, garantindo carregamento rápido e deploy direto no **GitHub Pages**.

### Páginas

* **Início (`index.html`):** proposta de valor, comparativo interativo entre processos manuais e sistemas sob medida, pilares de entrega (sob medida, segurança/LGPD e agilidade em dupla), projetos em destaque e etapas de desenvolvimento.
<<<<<<< HEAD
* **Projetos (`projetos.html`):** catálogo completo com filtro dinâmico por categoria (*Todos*, *Gestão & ERP*, *Plataformas Web*, *Segurança & Backend*) e modal detalhado de cada case (com suporte a link direto por âncora, ex.: `projetos.html#aurora`).
=======
* **Projetos (`projetos.html`):** catálogo completo com filtro dinâmico por categoria (*Todos*, *Gestão & ERP*, *Plataformas Web*, *Segurança & Backend*) e modal detalhado de cada case (com suporte a link direto por âncora, ex.: `projetos.html#trama`).
>>>>>>> develop
* **A dupla (`sobre.html`):** apresentação técnica de Nicholas Moura e Luiz, comparativo de atendimento direto com os desenvolvedores, linha do tempo dos aprendizados por projeto e stack principal.
* **Contato (`contato.html`):** formulário inteligente de orçamento com prévia da mensagem em tempo real, envio formatado para **WhatsApp** ou **e-mail**, além de cópia rápida do endereço eletrônico com feedback visual.

---

## Sistemas Apresentados no Portfólio

| Projeto | Categoria | Tecnologias |
| :--- | :--- | :--- |
<<<<<<< HEAD
=======
| **E-commerce Streetwear Trama** | Plataformas Web / Gestão | React, Vite, Node.js, Express, PostgreSQL, Mercado Pago |
>>>>>>> develop
| **Suíte de Gestão Operacional — Restaurante Casa de Madeira** | Gestão & ERP | Web Full-Stack, Banco de Dados Relacional |
| **Aurora Celebrações** | Plataformas Web | HTML5, CSS3, Bootstrap, JavaScript, Node.js |
| **ConectaSaúde** | Plataformas Web / Segurança | Node.js, Express, PostgreSQL, RBAC / LGPD |
| **Agenda CamadaZer0** | Gestão & ERP | JavaScript, HTML5, CSS3, LocalStorage/API |
| **Sistema de Gestão de Exames Veterinários (NPT / UMC)** | Gestão & Segurança | Node.js, Express, MySQL, Nodemailer, 2FA |
<<<<<<< HEAD
| **Módulo Corporativo de Autenticação e Controle de Acesso** | Segurança & Backend | Java Spring Boot, Spring Security, Thymeleaf, MongoDB Atlas |
=======
>>>>>>> develop

---

## Prévia das Interfaces

<div align="center">
<<<<<<< HEAD
  <img src="img/projeto-casa-de-madeira.jpg" alt="Sistema Restaurante Casa de Madeira" width="48%" />
  <img src="img/projeto-camadazero.jpg" alt="Sistema Agenda CamadaZer0" width="48%" />
=======
  <img src="img/projeto-trama.jpg" alt="E-commerce Streetwear Trama" width="48%" />
  <img src="img/projeto-casa-de-madeira.jpg" alt="Sistema Restaurante Casa de Madeira" width="48%" />
>>>>>>> develop
</div>

---

## Destaques Técnicos

* **Configuração centralizada (`js/main.js`):** o objeto `CONFIG` concentra marca, telefone de WhatsApp e e-mail, atualizando links e textos automaticamente em todas as páginas via atributos `data-bind` e `data-wa`.
* **Animações fluidas com acessibilidade:** transições de página e revelação de elementos com **GSAP + ScrollTrigger**, respeitando `prefers-reduced-motion` e com fallback automático caso scripts externos falhem.
* **Semântica e SEO:** estrutura HTML5 semântica, navegação por teclado, atributos ARIA e metadados Open Graph.

---

## Estrutura de Pastas

```text
portfolio-nlworks/
├── css/
│   └── style.css          # Tokens visuais, layout responsivo, grid e animações
├── img/
│   ├── favicon.svg        # Ícone da aba do navegador
│   ├── logo.svg           # Monograma oficial NL Works
│   └── projeto-*.jpg      # Capturas de tela reais dos sistemas
├── js/
│   └── main.js            # Configurações, dados dos cases, filtros, modal e formulário
├── index.html             # Página inicial
├── projetos.html          # Catálogo de projetos e modal de detalhes
├── sobre.html             # Apresentação da dupla e linha do tempo
├── contato.html           # Gerador de orçamento e canais de contato
<<<<<<< HEAD
└── .nojekyll              # Desativa processamento Jekyll no GitHub Pages
=======
└── .nojekyll              # Desativa processamento Jekyll no GitHub Pages
>>>>>>> develop
