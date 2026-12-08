/* =========================================================
   Interações do site — menu, WhatsApp, grade e planos.
   Cada bloco só roda se a página tiver o elemento dele.
   ========================================================= */

const DIAS = ['', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const DIAS_CURTOS = ['', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const brl = (valor) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const linkWhats = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
const horaCurta = (hora) => hora.replace(/^0/, '').replace(':00', 'h').replace(':', 'h');

/* ---------- Header e menu mobile ---------- */
const header = document.querySelector('.header');
const menuBtn = document.querySelector('.menu-toggle');

window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 10);
}, { passive: true });

menuBtn.addEventListener('click', () => {
  const aberto = document.body.classList.toggle('menu-open');
  menuBtn.setAttribute('aria-expanded', aberto);
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    document.body.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- Links de WhatsApp, Instagram e mapa ---------- */
function abrirFora(el, href) {
  el.href = href;
  el.target = '_blank';
  el.rel = 'noopener';
}

document.querySelectorAll('[data-wa]').forEach((el) => abrirFora(el, linkWhats(el.dataset.wa || SITE.mensagemPadrao)));

document.querySelectorAll('[data-insta]').forEach((el) => {
  const perfil = el.dataset.insta === 'professor' ? SITE.instagramProfessor : SITE.instagramEscola;
  abrirFora(el, `https://instagram.com/${perfil}`);
});

const busca = encodeURIComponent(SITE.mapsBusca);
document.querySelectorAll('[data-maps]').forEach((el) => abrirFora(el, `https://www.google.com/maps/search/?api=1&query=${busca}`));
const mapa = document.querySelector('.map');
if (mapa && SITE.mapaEmbed) {
  mapa.querySelector('iframe').src = SITE.mapaEmbed;
} else if (mapa) {
  // Sem o código do Google Maps: mostra um cartão com foto e botão no lugar do mapa
  mapa.innerHTML = `
    <a class="map-card" href="https://www.google.com/maps/search/?api=1&query=${busca}" target="_blank" rel="noopener">
      <img src="assets/images/treino-tatame.webp" alt="Tatame da Gracie Barra Itatiba" loading="lazy" />
      <span class="map-card-info">
        <b>${SITE.endereco}</b>
        <span class="btn btn-red">Abrir no Google Maps</span>
      </span>
    </a>`;
}

const linkAvaliacoes = SITE.google.link || `https://www.google.com/maps/search/?api=1&query=${busca}`;
document.querySelectorAll('[data-avaliacoes]').forEach((el) => abrirFora(el, linkAvaliacoes));
document.querySelectorAll('[data-nota]').forEach((el) => (el.textContent = SITE.google.nota.toFixed(1).replace('.', ',')));
document.querySelectorAll('[data-total]').forEach((el) => (el.textContent = SITE.google.total));

document.querySelectorAll('[data-endereco]').forEach((el) => (el.textContent = SITE.endereco));
document.querySelectorAll('[data-fone]').forEach((el) => (el.textContent = SITE.whatsappExibicao));
document.querySelector('[data-ano]').textContent = new Date().getFullYear();

/* ---------- Resumo de horários nos cards de turma ---------- */
function resumoHorarios(cat) {
  const porHora = {};
  HORARIOS.filter((a) => a.cat === cat).forEach((a) => {
    (porHora[a.hora] ||= []).push(a.dia);
  });
  return Object.keys(porHora).sort().map((hora) => {
    const dias = porHora[hora].sort().map((d) => DIAS_CURTOS[d]).join(' e ');
    return `<li><b>${dias}</b> ${horaCurta(hora)}</li>`;
  }).join('');
}

document.querySelectorAll('[data-resumo]').forEach((el) => {
  el.innerHTML = resumoHorarios(el.dataset.resumo);
});

/* ---------- Grade de horários ---------- */
function blocoAula(aula) {
  const c = CATEGORIAS[aula.cat];
  const borda = c.borda ? `box-shadow: inset 0 0 0 2px ${c.borda};` : '';
  return `<span class="slot" style="background:${c.fundo};color:${c.texto};${borda}">${c.nome}</span>`;
}

function renderLegenda() {
  document.querySelector('.legend').innerHTML = Object.keys(CATEGORIAS)
    .map((cat) => blocoAula({ cat }))
    .join('');
}

function renderTabela() {
  const horas = [...new Set(HORARIOS.map((a) => a.hora))].sort();
  const cabecalho = DIAS.slice(1).map((d) => `<th scope="col">${d}</th>`).join('');

  const linhas = horas.map((hora) => {
    const celulas = [1, 2, 3, 4, 5, 6].map((dia) => {
      const aulas = HORARIOS.filter((a) => a.dia === dia && a.hora === hora);
      return `<td>${aulas.map(blocoAula).join('')}</td>`;
    }).join('');
    return `<tr><th scope="row">${hora}</th>${celulas}</tr>`;
  }).join('');

  document.querySelector('.schedule-table').innerHTML =
    `<thead><tr><th scope="col">Horário</th>${cabecalho}</tr></thead><tbody>${linhas}</tbody>`;
}

function renderDia(dia) {
  document.querySelectorAll('.day-tab').forEach((tab) => {
    tab.setAttribute('aria-selected', Number(tab.dataset.dia) === dia);
  });
  const aulas = HORARIOS.filter((a) => a.dia === dia).sort((a, b) => a.hora.localeCompare(b.hora));
  document.querySelector('.day-list').innerHTML = aulas.length
    ? aulas.map((a) => `<div class="day-row"><time>${a.hora}</time>${blocoAula(a)}</div>`).join('')
    : '<p class="day-empty">Sem aulas neste dia.</p>';
}

function renderAbasDias() {
  const hoje = new Date().getDay();
  const abas = document.querySelector('.day-tabs');

  abas.innerHTML = [1, 2, 3, 4, 5, 6]
    .map((d) => `<button class="day-tab" role="tab" data-dia="${d}">${DIAS_CURTOS[d]}</button>`)
    .join('');
  abas.addEventListener('click', (e) => {
    const tab = e.target.closest('.day-tab');
    if (tab) renderDia(Number(tab.dataset.dia));
  });
  renderDia(hoje >= 1 && hoje <= 6 ? hoje : 1);
}

if (document.querySelector('.schedule-table')) {
  renderLegenda();
  renderTabela();
  renderAbasDias();
}

/* ---------- Planos ---------- */
const gradePlanos = document.querySelector('.plans');
if (gradePlanos) {
  gradePlanos.innerHTML = PLANOS.map((p) => {
    const [reais, centavos] = p.valor.toFixed(2).split('.');
    return `
      <article class="plan ${p.destaque ? 'is-featured' : ''}">
        <h3>${p.nome}${p.destaque ? ` <span class="plan-badge">${p.destaque}</span>` : ''}</h3>
        <p class="plan-price">R$ <strong>${reais}</strong>,${centavos}<span>/mês</span></p>
        <p class="plan-obs">${p.obs}</p>
      </article>`;
  }).join('');
}

document.querySelectorAll('[data-familiar]').forEach((el) => (el.textContent = brl(PLANO_FAMILIAR.valor)));
document.querySelectorAll('[data-preco-min]').forEach((el) => {
  el.textContent = brl(Math.min(...PLANOS.map((p) => p.valor)));
});

/* ---------- Animações ao rolar a página ---------- */
const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function contar(el) {
  const fim = Number(el.dataset.count);
  if (semMovimento) return;
  const inicio = performance.now();
  const duracao = 1400;
  const passo = (agora) => {
    const t = Math.min((agora - inicio) / duracao, 1);
    const valor = Math.round(fim * (1 - Math.pow(1 - t, 3)));
    el.textContent = valor.toLocaleString('pt-BR');
    if (t < 1) requestAnimationFrame(passo);
  };
  requestAnimationFrame(passo);
}

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (!entrada.isIntersecting) return;
    entrada.target.classList.add('is-visible');
    entrada.target.querySelectorAll('[data-count]').forEach(contar);
    if (entrada.target.matches('[data-count]')) contar(entrada.target);
    observador.unobserve(entrada.target);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

// Elementos lado a lado entram um pouco depois do outro
document.querySelectorAll('[data-reveal]').forEach((el) => {
  const irmaos = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
  el.style.transitionDelay = `${Math.min(irmaos.indexOf(el), 4) * 90}ms`;
  observador.observe(el);
});

/* ---------- Foto ampliada (galeria) ---------- */
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const foto = lightbox.querySelector('img');
  document.querySelectorAll('[data-zoom]').forEach((botao) => {
    botao.addEventListener('click', () => {
      const img = botao.querySelector('img');
      foto.src = img.src;
      foto.alt = img.alt;
      lightbox.showModal();
    });
  });
  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
}
