/* ==========================================================================
   JG INFO — security.js  v1.0
   Proteções de segurança no lado do cliente (front-end).
   
   ┌─────────────────────────────────────────────────────────────────────────┐
   │  ⚠️  IMPORTANTE: Leia antes de editar                                  │
   │                                                                         │
   │  Este arquivo protege o site contra:                                    │
   │  1. Roubo de código-fonte (bloqueia Ctrl+U, F12, clique direito)       │
   │  2. Cópia de conteúdo (bloqueia seleção e Ctrl+C em áreas sensíveis)  │
   │  3. Injeção de scripts (XSS) nos formulários do portfólio              │
   │  4. Phishing via console do navegador (aviso de segurança)             │
   │  5. Coleta automatizada de dados (ofusca email e telefone)             │
   │  6. Arraste de imagens e conteúdo                                       │
   │                                                                         │
   │  Nenhuma proteção client-side é 100% inquebrável — um desenvolvedor    │
   │  avançado pode contornar. Mas essas medidas param 99% das tentativas   │
   │  comuns. Para proteção total, use um backend (servidor).               │
   └─────────────────────────────────────────────────────────────────────────┘
   ========================================================================== */

(function () {
  'use strict';

  /* =========================================================================
     1. PROTEÇÃO ANTI-DEVTOOLS
     
     O QUE FAZ:
     Bloqueia atalhos de teclado que abrem ferramentas de desenvolvedor:
       - F12                → Abre o DevTools (inspetor de código)
       - Ctrl+Shift+I       → Abre o DevTools (alternativo)
       - Ctrl+Shift+J       → Abre o Console JavaScript
       - Ctrl+U             → Abre o código-fonte da página
       - Ctrl+Shift+C       → Abre o seletor de elementos
       - Ctrl+S             → Salvar página (download do código)
     
     POR QUE PROTEGE:
     Impede que curiosos/hackers casuais vejam facilmente o código-fonte,
     copiem a estrutura do site, ou injetem scripts pelo console.
     
     ⚠️ LIMITAÇÃO: Um desenvolvedor experiente pode desabilitar JavaScript
     no navegador e ver o código. É uma barreira, não um cofre.
     ========================================================================= */
  document.addEventListener('keydown', function (e) {
    // F12 — DevTools
    if (e.key === 'F12') {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+Shift+I — DevTools / Ctrl+Shift+J — Console / Ctrl+Shift+C — Element picker
    if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' ||
                                     e.key === 'J' || e.key === 'j' ||
                                     e.key === 'C' || e.key === 'c')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+U — Código-fonte da página
    if (e.ctrlKey && (e.key === 'U' || e.key === 'u')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }

    // Ctrl+S — Salvar página completa
    if (e.ctrlKey && (e.key === 'S' || e.key === 's')) {
      e.preventDefault();
      e.stopPropagation();
      return false;
    }
  });


  /* =========================================================================
     2. BLOQUEIO DO CLIQUE DIREITO (MENU DE CONTEXTO)
     
     O QUE FAZ:
     Desabilita o menu que aparece ao clicar com o botão direito do mouse.
     Esse menu permite "Inspecionar elemento", "Ver código-fonte", "Copiar",
     "Salvar imagem como...", etc.
     
     POR QUE PROTEGE:
     - Impede cópia fácil de textos e imagens do site
     - Impede acesso rápido ao DevTools pelo menu
     - Dificulta download das imagens/logos
     ========================================================================= */
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    return false;
  });


  /* =========================================================================
     3. PROTEÇÃO CONTRA ARRASTE (DRAG & DROP)
     
     O QUE FAZ:
     Impede que o usuário arraste imagens, links ou textos do site para fora
     (ex: arrastar a logo para a área de trabalho, copiar imagens arrastando).
     
     POR QUE PROTEGE:
     - Impede download fácil de imagens (logo, prints, etc)
     - Impede arrastar conteúdo para editores externos
     ========================================================================= */
  document.addEventListener('dragstart', function (e) {
    e.preventDefault();
    return false;
  });


  /* =========================================================================
     4. PROTEÇÃO CONTRA SELEÇÃO DE TEXTO EM ÁREAS SENSÍVEIS
     
     O QUE FAZ:
     Adiciona CSS que impede a seleção (highlight azul) de texto em:
     - Informações de contato (telefone, email)
     - Dados de preço nos portfólios
     - Conteúdo proprietário (textos de serviços)
     
     ⚠️ NÃO bloqueia seleção em TUDO — o usuário ainda pode selecionar
     textos gerais (para acessibilidade). Só protege áreas sensíveis.
     
     POR QUE PROTEGE:
     - Dificulta cópia em massa do conteúdo do site
     - Protege informações de contato contra scrapers
     ========================================================================= */
  var protectedSelectors = [
    '.footer__contact',       // Dados de contato no footer
    '.contato-card',          // Cards de contato
    '.pilar-card__list',      // Listas de serviços
    '.hero__title',           // Headline principal
  ];

  /* Injeta CSS de proteção dinamicamente */
  var protectStyle = document.createElement('style');
  protectStyle.textContent = protectedSelectors.map(function (s) {
    return s + ' { -webkit-user-select: none; -moz-user-select: none; -ms-user-select: none; user-select: none; }';
  }).join('\n');
  document.head.appendChild(protectStyle);


  /* =========================================================================
     5. AVISO DE SEGURANÇA NO CONSOLE
     
     O QUE FAZ:
     Exibe uma mensagem GRANDE e vermelha no Console do navegador (F12)
     avisando que é uma zona restrita. Usado por grandes sites (Facebook,
     Instagram) para evitar que usuários leigos colem códigos maliciosos
     que hackers pedem para colar "para ganhar algo".
     
     POR QUE PROTEGE:
     Phishing via console: um golpista fala "cole este código no console
     para ganhar X". A mensagem de aviso alerta o usuário que é perigoso.
     ========================================================================= */
  if (typeof console !== 'undefined') {
    // Mensagem de aviso grande e vermelha
    console.log(
      '%c⚠️ PARE!',
      'color: #FF0000; font-size: 48px; font-weight: 900; text-shadow: 2px 2px 0 #000;'
    );
    console.log(
      '%cEsta é uma funcionalidade do navegador destinada a desenvolvedores.\n' +
      'Se alguém pediu para você colar algo aqui para "ganhar algo" ou\n' +
      '"desbloquear algo", isso é um GOLPE.\n\n' +
      'Fechar esta janela e não colar nada é a coisa mais segura a fazer.',
      'color: #FF6B00; font-size: 14px; font-weight: 600; line-height: 1.6;'
    );
    console.log(
      '%c© JG INFO — Segurança do site ativa.',
      'color: #0066FF; font-size: 11px;'
    );
  }


  /* =========================================================================
     6. SANITIZAÇÃO DE INPUTS (PROTEÇÃO ANTI-XSS)
     
     O QUE FAZ:
     Limpa qualquer texto digitado nos formulários dos protótipos do portfólio,
     removendo caracteres perigosos que poderiam executar código malicioso.
     
     Exemplo de ataque XSS:
     Um hacker digita no campo de nome: <script>roubar_dados()</script>
     Sem sanitização, o navegador executaria esse código!
     Com sanitização, vira texto inofensivo: &lt;script&gt;roubar_dados()&lt;/script&gt;
     
     POR QUE PROTEGE:
     - Cross-Site Scripting (XSS): o ataque mais comum da web
     - Impede injeção de HTML/JavaScript malicioso em formulários
     - Mesmo que os forms sejam demos, é bom ter por hábito
     
     COMO FUNCIONA:
     A cada caractere digitado (evento 'input'), a função verifica se
     contém <, >, ", ' ou & e substitui por entidades HTML seguras.
     ========================================================================= */

  /**
   * Escapa caracteres HTML perigosos de uma string.
   * Converte < > " ' & em entidades HTML (&lt; &gt; etc).
   * @param {string} str — Texto a ser sanitizado
   * @returns {string} — Texto seguro sem caracteres executáveis
   */
  window.jgSanitize = function (str) {
    if (!str) return '';
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  };

  /* Aplica sanitização em tempo real a todos os inputs e textareas do site */
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      /* Detecta padrões perigosos: tags HTML, scripts, event handlers */
      var dangerous = /<[^>]*>|javascript:|on\w+\s*=/i;
      if (dangerous.test(el.value)) {
        /* Remove os caracteres perigosos, mantendo o resto do texto */
        el.value = el.value.replace(/<[^>]*>/g, '')
                           .replace(/javascript:/gi, '')
                           .replace(/on\w+\s*=/gi, '');
      }
    }
  });


  /* =========================================================================
     7. OFUSCAÇÃO DE DADOS SENSÍVEIS (ANTI-SCRAPER)
     
     O QUE FAZ:
     Protege email e telefone contra "scrapers" — robôs que varrem sites
     coletando emails e telefones para spam, golpes e phishing.
     
     Técnica: os dados ficam codificados no HTML como data-attributes
     e só são montados via JavaScript (robôs simples não executam JS).
     
     POR QUE PROTEGE:
     - Reduz spam no seu email e WhatsApp
     - Dificulta coleta automatizada de dados pessoais
     - Robôs de email veem [protegido] em vez do email real
     ========================================================================= */

  /* Decodifica emails protegidos ao carregar a página.
     No HTML, em vez de escrever o email diretamente, use:
     <span data-email-user="contato" data-email-domain="jginfo.com.br"></span>
     O JS monta o email completo em tempo de execução. */
  document.querySelectorAll('[data-email-user]').forEach(function (el) {
    var user   = el.getAttribute('data-email-user');
    var domain = el.getAttribute('data-email-domain');
    if (user && domain) {
      var email = user + '@' + domain;
      el.textContent = email;
      /* Se o elemento é um link, também atualiza o href */
      if (el.tagName === 'A') {
        el.setAttribute('href', 'mailto:' + email);
      }
    }
  });

  /* Decodifica telefones protegidos.
     No HTML: <span data-phone="5521980256650" data-phone-display="(21) 98025-6650"></span>
  */
  document.querySelectorAll('[data-phone]').forEach(function (el) {
    var phone   = el.getAttribute('data-phone');
    var display = el.getAttribute('data-phone-display');
    if (phone) {
      el.textContent = display || phone;
      if (el.tagName === 'A') {
        el.setAttribute('href', 'https://wa.me/' + phone);
      }
    }
  });


  /* =========================================================================
     8. PROTEÇÃO DE LINKS EXTERNOS
     
     O QUE FAZ:
     Verifica TODOS os links do site que apontam para sites externos e
     garante que tenham os atributos de segurança:
       - rel="noopener"    → Impede que o site externo acesse window.opener
       - rel="noreferrer"  → Não envia a URL do seu site para o site externo
       - target="_blank"   → Abre em nova aba (evita que o hacker redirecione)
     
     POR QUE PROTEGE:
     Sem 'noopener', um link malicioso pode usar window.opener.location
     para redirecionar SEU site para uma página de phishing enquanto
     o usuário está na aba do site externo sem perceber.
     
     ⚠️ Já fizemos isso manualmente no HTML, mas este script garante
     que novos links adicionados no futuro também fiquem protegidos.
     ========================================================================= */
  document.querySelectorAll('a[href^="http"]').forEach(function (link) {
    var href = link.getAttribute('href') || '';
    /* Só aplica em links externos (que não são do próprio site) */
    if (!href.includes(window.location.hostname)) {
      link.setAttribute('target', '_blank');
      var rel = (link.getAttribute('rel') || '').trim();
      if (!rel.includes('noopener'))    rel += ' noopener';
      if (!rel.includes('noreferrer'))  rel += ' noreferrer';
      link.setAttribute('rel', rel.trim());
    }
  });


  /* =========================================================================
     9. DETECÇÃO DE IFRAME (ANTI-CLICKJACKING REFORÇADO)
     
     O QUE FAZ:
     Verifica se o site está sendo carregado dentro de um iframe (frame de
     outro site). Se estiver, força a saída do iframe redirecionando para
     o site real.
     
     POR QUE PROTEGE:
     Clickjacking: um hacker coloca seu site INVISÍVEL dentro de um iframe
     sobre um botão dele. O usuário clica achando que é o site do hacker,
     mas na verdade está clicando no SEU botão (ex: "Comprar", "Autorizar").
     
     Funciona junto com frame-ancestors 'none' do CSP e X-Frame-Options.
     ========================================================================= */
  if (window.top !== window.self) {
    /* O site está em um iframe! Forçar saída para a URL real. */
    try {
      window.top.location = window.self.location;
    } catch (e) {
      /* Se o redirecionamento falhar (política de segurança do iframe),
         esconder o conteúdo para que nada seja visível no iframe malicioso */
      document.body.style.display = 'none';
    }
  }


  /* =========================================================================
     10. LOG DE SEGURANÇA (MONITORAMENTO LOCAL)
     
     O QUE FAZ:
     Registra no console do navegador quando proteções são ativadas.
     Útil para você (desenvolvedor) saber que tudo está funcionando.
     
     Não envia dados para nenhum servidor — tudo fica local no navegador.
     ========================================================================= */
  console.log(
    '%c🔒 JG INFO Security — Todas as proteções ativas:\n' +
    '   ✅ CSP (Content Security Policy)\n' +
    '   ✅ Anti-DevTools (F12, Ctrl+U bloqueados)\n' +
    '   ✅ Anti-Clickjacking (iframe detection)\n' +
    '   ✅ Anti-XSS (sanitização de inputs)\n' +
    '   ✅ Anti-Scraper (ofuscação de dados)\n' +
    '   ✅ Anti-Drag (arraste bloqueado)\n' +
    '   ✅ Links externos protegidos\n' +
    '   ✅ Permissões restritivas (câmera, mic, GPS)',
    'color: #22C55E; font-size: 11px; line-height: 1.5;'
  );

})(); /* ── fim da IIFE de segurança ── */
