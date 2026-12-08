/* =========================================================
   DADOS DO SITE — edite só este arquivo para atualizar
   contatos, horários e planos.
   ========================================================= */

const SITE = {
  // WhatsApp com DDI + DDD, só números
  whatsapp: '5511997182811',
  whatsappExibicao: '(11) 99718-2811',

  mensagemPadrao: 'Olá! Vim pelo site e gostaria de agendar uma aula experimental de Jiu-Jitsu.',

  instagramEscola: 'gracie_itatiba',
  instagramProfessor: 'camargo_bjj10',

  endereco: 'Av. Pedro Mascagni, 580 — Jardim Galetto, Itatiba/SP, 13253-140',
  mapsBusca: 'Av. Pedro Mascagni, 580 - Jardim Galetto, Itatiba - SP, 13253-140',

  // Mapa da página Contato. No Google Maps: abra a escola → Compartilhar →
  // "Incorporar um mapa" → Copiar HTML. Cole aqui SÓ o endereço que está dentro
  // de src="...". Enquanto estiver vazio, o site mostra um cartão com o botão do mapa.
  mapaEmbed: '',

  // Avaliações no Google — atualize a nota e o total de vez em quando.
  // Para o link ir direto às avaliações: no Google Maps, abra a escola, toque em
  // "Compartilhar", copie o link e cole aqui no lugar do ''.
  google: {
    nota: 5.0,
    total: 59,
    link: '',
  },

};

/* Modalidades — mesmas cores do flyer da grade */
const CATEGORIAS = {
  kids:    { nome: 'Kids',           fundo: '#f6c600', texto: '#1a1a1a' },
  adulto:  { nome: 'Adulto',         fundo: '#123d8f', texto: '#ffffff' },
  defesa:  { nome: 'Defesa pessoal', fundo: '#141414', texto: '#ffffff' },
  barrafit:{ nome: 'BarraFit',       fundo: '#ffffff', texto: '#d7261e', borda: '#d7261e' },
};

/* Grade semanal (flyer de dez/2026). dia: 1 = segunda ... 6 = sábado */
const HORARIOS = [
  { dia: 2, hora: '07:10', cat: 'adulto' },
  { dia: 4, hora: '07:10', cat: 'adulto' },

  { dia: 6, hora: '08:30', cat: 'adulto' },
  { dia: 6, hora: '08:30', cat: 'kids' },

  { dia: 2, hora: '09:00', cat: 'kids' },
  { dia: 4, hora: '09:00', cat: 'kids' },

  { dia: 1, hora: '15:00', cat: 'adulto' },
  { dia: 3, hora: '15:00', cat: 'adulto' },

  { dia: 1, hora: '17:00', cat: 'kids' },
  { dia: 3, hora: '17:00', cat: 'kids' },

  { dia: 1, hora: '18:30', cat: 'adulto' },
  { dia: 2, hora: '18:30', cat: 'kids' },
  { dia: 3, hora: '18:30', cat: 'adulto' },
  { dia: 4, hora: '18:30', cat: 'kids' },

  { dia: 5, hora: '19:30', cat: 'adulto' },

  { dia: 1, hora: '20:00', cat: 'barrafit' },
  { dia: 2, hora: '20:00', cat: 'defesa' },
  { dia: 3, hora: '20:00', cat: 'barrafit' },
  { dia: 4, hora: '20:00', cat: 'adulto' },
];

/* Planos — valores do contrato (iguais para kids e adulto, sem limite de aulas na semana) */
const PLANOS = [
  { nome: 'Mensal',    valor: 259.10, detalhe: 'Treine quantas vezes quiser', obs: 'Sem fidelidade' },
  { nome: 'Semestral', valor: 215.90, detalhe: 'Treine quantas vezes quiser', obs: 'Fidelidade de 6 meses · economia de R$ 259,20' },
  { nome: 'Anual',     valor: 183.50, detalhe: 'Treine quantas vezes quiser', obs: 'Fidelidade de 12 meses · economia de R$ 907,20', destaque: 'Melhor custo' },
];

/* Plano familiar — a partir de 3 pessoas da mesma família */
const PLANO_FAMILIAR = { valor: 150.00, minimo: 3 };
