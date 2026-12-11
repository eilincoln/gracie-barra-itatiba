/* =========================================================
   MENU E RODAPÉ — iguais em todas as páginas.
   Para mudar um link do menu, edite só a lista PAGINAS.
   ========================================================= */

// Avisa o CSS que o JS está ativo (as animações de entrada só rodam com JS)
document.documentElement.classList.add('js');

const PAGINAS = [
  { href: 'index.html',         nome: 'Início' },
  { href: 'escola.html',        nome: 'A escola' },
  { href: 'aulas.html',         nome: 'Aulas' },
  { href: 'horarios.html',      nome: 'Horários e planos' },
  { href: 'professor.html',     nome: 'Professor' },
  { href: 'primeira-aula.html', nome: 'Primeira aula' },
  { href: 'contato.html',       nome: 'Contato' },
];

const paginaAtual = location.pathname.split('/').pop() || 'index.html';

const marca = (classe = '') => `
  <a href="index.html" class="brand ${classe}" aria-label="Gracie Barra Itatiba, página inicial">
    <img src="assets/images/logo-gb-itatiba.png" alt="" width="48" height="48" />
    <span>Gracie Barra <b>Itatiba</b></span>
  </a>`;

const linksMenu = PAGINAS.map((p) => {
  const atual = p.href === paginaAtual ? ' aria-current="page"' : '';
  return `<a href="${p.href}"${atual}>${p.nome}</a>`;
}).join('');

document.querySelector('[data-header]').outerHTML = `
  <header class="header">
    <div class="container header-inner">
      ${marca()}
      <nav class="nav" id="menu" aria-label="Principal">
        ${linksMenu}
        <a data-wa class="btn btn-red">Agendar aula grátis</a>
      </nav>
      <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>`;

document.querySelector('[data-footer]').outerHTML = `
  <footer class="footer">
    <div class="container footer-grid">
      <div>
        ${marca('brand-light')}
        <p class="footer-motto">Honra, respeito e disciplina.</p>
      </div>
      <div>
        <h2 class="footer-title">Páginas</h2>
        <nav class="footer-links" aria-label="Rodapé">${linksMenu}</nav>
      </div>
      <div>
        <h2 class="footer-title">Fale com a gente</h2>
        <ul class="footer-contact">
          <li><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.9 9.9 0 0 0 12.04 2Zm5.8 14.06c-.24.68-1.42 1.31-1.95 1.36-.5.05-.97.23-3.28-.68-2.77-1.09-4.53-3.93-4.67-4.11-.13-.18-1.12-1.49-1.12-2.84 0-1.35.71-2.02.96-2.29.25-.27.55-.34.73-.34h.52c.17 0 .4-.06.62.47.24.56.8 1.93.87 2.07.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.6.75 1.87.89.27.14.45.2.52.32.07.11.07.66-.17 1.34Z"/></svg><a data-wa data-fone></a></li>
          <li><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg><a data-insta>@gracie_itatiba</a></li>
          <li><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg><a data-insta="professor">@camargo_bjj10</a></li>
          <li><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg><a data-maps data-endereco></a></li>
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>© <span data-ano></span> Gracie Barra Itatiba · Escola oficial da rede Gracie Barra</p>
    </div>
  </footer>

  <a data-wa class="wa-float" aria-label="Falar no WhatsApp">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.9 9.9 0 0 0 12.04 2Zm5.8 14.06c-.24.68-1.42 1.31-1.95 1.36-.5.05-.97.23-3.28-.68-2.77-1.09-4.53-3.93-4.67-4.11-.13-.18-1.12-1.49-1.12-2.84 0-1.35.71-2.02.96-2.29.25-.27.55-.34.73-.34h.52c.17 0 .4-.06.62.47.24.56.8 1.93.87 2.07.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.6.75 1.87.89.27.14.45.2.52.32.07.11.07.66-.17 1.34Z"/></svg>
  </a>`;
