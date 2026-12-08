/* =========================================================
   Interações do site — menu, WhatsApp, grade, planos e Pix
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
document.querySelector('.map iframe').src = `https://www.google.com/maps?q=${busca}&output=embed`;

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

renderLegenda();
renderTabela();
renderAbasDias();

/* ---------- Planos ---------- */
function renderPlanos(tipo) {
  document.querySelectorAll('.plan-switch button').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.tipo === tipo);
  });

  document.querySelector('.plans-grid').innerHTML = PLANOS[tipo].itens.map((p, i) => {
    const [reais, centavos] = p.valor.toFixed(2).split('.');
    const titulo = `${p.nome} ${tipo === 'kids' ? 'Kids' : 'Adulto'}`;
    return `
      <article class="plan ${p.destaque ? 'is-featured' : ''}">
        ${p.destaque ? `<span class="plan-badge">${p.destaque}</span>` : ''}
        <h3>${p.nome}</h3>
        <p class="plan-detail">${p.detalhe}</p>
        <p class="plan-price">R$ <strong>${reais}</strong>,${centavos}<span>/mês</span></p>
        <p class="plan-obs">${p.obs}</p>
        <div class="plan-actions">
          <a class="btn ${p.destaque ? 'btn-red' : 'btn-dark'}" target="_blank" rel="noopener"
             href="${linkWhats(`Olá! Vim pelo site e tenho interesse no plano ${titulo} (${brl(p.valor)}/mês).`)}">Quero esse plano</a>
          <button class="btn btn-line" data-pix="${tipo}:${i}">Pagar com Pix</button>
        </div>
      </article>`;
  }).join('');
}

document.querySelector('.plan-switch').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (btn) renderPlanos(btn.dataset.tipo);
});
renderPlanos('adulto');

/* ---------- Modal Pix ---------- */
const modal = document.querySelector('.pix-modal');

function abrirPix(tipo, indice) {
  const plano = PLANOS[tipo].itens[indice];
  const titulo = `${plano.nome} ${tipo === 'kids' ? 'Kids' : 'Adulto'}`;

  modal.querySelector('.pix-plan').textContent = `Plano ${titulo}`;
  modal.querySelector('.pix-value').textContent = brl(plano.valor);

  const area = modal.querySelector('.pix-body');
  if (!SITE.pix.chave) {
    area.innerHTML = '<p class="pix-warning">A chave Pix ainda não foi configurada. Chama a gente no WhatsApp que passamos os dados de pagamento.</p>';
  } else {
    const payload = gerarPayloadPix({ ...SITE.pix, valor: plano.valor, descricao: `Mensalidade ${titulo}` });
    const qr = qrcode(0, 'M');
    qr.addData(payload);
    qr.make();
    area.innerHTML = `
      <div class="pix-qr">${qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true })}</div>
      <p class="pix-hint">Abra o app do banco e escaneie o código, ou copie o Pix Copia e Cola:</p>
      <textarea class="pix-code" readonly rows="3" aria-label="Código Pix Copia e Cola">${payload}</textarea>
      <button class="btn btn-red btn-block pix-copy">Copiar código Pix</button>`;
  }

  modal.querySelector('.pix-receipt').href =
    linkWhats(`Olá! Acabei de pagar o plano ${titulo} (${brl(plano.valor)}) via Pix. Segue o comprovante:`);
  modal.showModal();
}

document.addEventListener('click', (e) => {
  const gatilho = e.target.closest('[data-pix]');
  if (gatilho) {
    const [tipo, i] = gatilho.dataset.pix.split(':');
    abrirPix(tipo, Number(i));
  }

  const copiar = e.target.closest('.pix-copy');
  if (copiar) {
    const codigo = modal.querySelector('.pix-code');
    navigator.clipboard.writeText(codigo.value).catch(() => {
      codigo.select();
      document.execCommand('copy');
    });
    copiar.textContent = 'Copiado!';
    setTimeout(() => (copiar.textContent = 'Copiar código Pix'), 2500);
  }
});

modal.querySelector('.pix-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});
