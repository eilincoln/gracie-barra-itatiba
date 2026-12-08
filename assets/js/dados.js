/* =========================================================
   DADOS DO SITE — edite só este arquivo para atualizar
   contatos, horários, planos e Pix.
   ========================================================= */

const SITE = {
  // WhatsApp com DDI + DDD, só números
  whatsapp: '5511940322912',
  whatsappExibicao: '(11) 94032-2912',

  mensagemPadrao: 'Olá! Vim pelo site e gostaria de agendar uma aula experimental de Jiu-Jitsu.',

  instagramEscola: 'gracie_itatiba',
  instagramProfessor: 'camargo_bjj10',

  endereco: 'Av. Pedro Mascagni, 580 — Jardim Galetto, Itatiba/SP, 13253-240',
  mapsBusca: 'Gracie Barra Itatiba, Av. Pedro Mascagni, 580, Itatiba - SP, 13253-240',

  pix: {
    chave: '',              // TODO: CPF, CNPJ, e-mail, telefone (+5511...) ou chave aleatória
    nome: 'GRACIE BARRA ITATIBA', // nome do titular (até 25 caracteres, sem acento)
    cidade: 'ITATIBA',      // até 15 caracteres, sem acento
  },
};

/* Modalidades — mesmas cores do flyer da grade */
const CATEGORIAS = {
  kids:    { nome: 'Kids',           fundo: '#f6c600', texto: '#1a1a1a' },
  adulto:  { nome: 'Adulto',         fundo: '#123d8f', texto: '#ffffff' },
  defesa:  { nome: 'Defesa pessoal', fundo: '#141414', texto: '#ffffff' },
  barrafit:{ nome: 'BarraFit',       fundo: '#ffffff', texto: '#d7261e', borda: '#d7261e' },
};

/* Grade semanal (flyer oficial). dia: 1 = segunda ... 6 = sábado */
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
  { dia: 2, hora: '17:00', cat: 'barrafit' },
  { dia: 3, hora: '17:00', cat: 'kids' },
  { dia: 4, hora: '17:00', cat: 'barrafit' },

  { dia: 1, hora: '18:30', cat: 'adulto' },
  { dia: 2, hora: '18:30', cat: 'kids' },
  { dia: 3, hora: '18:30', cat: 'adulto' },
  { dia: 4, hora: '18:30', cat: 'kids' },

  { dia: 5, hora: '19:30', cat: 'adulto' },

  { dia: 2, hora: '20:00', cat: 'defesa' },
  { dia: 4, hora: '20:00', cat: 'adulto' },
];

/* Planos — valores do Taggo atual */
const PLANOS = {
  adulto: {
    itens: [
      { nome: 'Mensal',    valor: 239.90, detalhe: 'Treine todos os dias', obs: 'Sem fidelidade' },
      { nome: 'Semestral', valor: 199.90, detalhe: 'Treine todos os dias', obs: 'Economia de R$ 240 no período' },
      { nome: 'Anual',     valor: 169.90, detalhe: 'Treine todos os dias', obs: 'Economia de R$ 840 no ano', destaque: 'Melhor custo' },
    ],
  },
  kids: {
    itens: [
      { nome: 'Mensal',    valor: 239.90, detalhe: '2x por semana', obs: 'Sem fidelidade' },
      { nome: 'Semestral', valor: 199.90, detalhe: '2x por semana', obs: 'Economia de R$ 240 no período' },
      { nome: 'Anual',     valor: 169.90, detalhe: '2x por semana', obs: 'Economia de R$ 840 no ano', destaque: 'Mais escolhido' },
    ],
  },
};
