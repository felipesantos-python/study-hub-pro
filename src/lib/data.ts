export const student = {
  name: "Anderson Pokas",
  ra: "123459088-02",
  email: "anderson.pokas@aluno.uscs.edu.br",
  cpf: "412.786.930-11",
  rg: "39.884.221-7",
  celular: "(11) 99357-5442",
  etnia: "Pardo",
  nascimento: "1999-04-12",
  curso: "Ciência da Computação",
  semestre: "6º Semestre",
  cep: "09571-030",
  endereco: "Av. Goiás, 1250",
  numero: "1250",
  complemento: "Apto 74",
  bairro: "Centro",
  cidade: "São Caetano do Sul",
  estado: "SP",
};

export const support = {
  email: "Uscs123@gmail.com",
  phone: "11993575442",
  credits: "Felipe Sobral, Kaua Brito, Luan Calvi, Pedro Tavares",
};

export type Subject = {
  id: string;
  name: string;
  professor: string;
  horario: string;
  sala: string;
  progresso: number;
  arquivos: { nome: string; tipo: string; tamanho: string }[];
  avisos: { data: string; texto: string }[];
  atividades: { nome: string; entrega: string; status: "Pendente" | "Entregue" | "Atrasada" }[];
};

export const subjects: Subject[] = [
  {
    id: "programacao-avancada",
    name: "Programação Avançada",
    professor: "Prof. Jacinto",
    horario: "Seg e Qua · 19h20",
    sala: "Lab 204",
    progresso: 72,
    arquivos: [
      { nome: "Aula 08 - Concorrência.pdf", tipo: "PDF", tamanho: "2,4 MB" },
      { nome: "Slides - Padrões de Projeto.pptx", tipo: "PPTX", tamanho: "6,1 MB" },
      { nome: "Exercícios resolvidos.docx", tipo: "DOCX", tamanho: "480 KB" },
    ],
    avisos: [
      { data: "28/09", texto: "Dia 02/10 não terá aula." },
      { data: "22/09", texto: "Entrega da Atividade 01 prorrogada para 18/10." },
      { data: "15/09", texto: "Prova prática no Lab 204, tragam notebook." },
    ],
    atividades: [
      { nome: "Atividade 01 - Threads em Java", entrega: "18/10", status: "Pendente" },
      { nome: "Atividade 02 - Design Patterns", entrega: "21/10", status: "Pendente" },
      { nome: "Atividade 03 - Estudo de caso", entrega: "05/10", status: "Entregue" },
    ],
  },
  {
    id: "projeto-de-extensao-2",
    name: "Projeto de Extensão 2",
    professor: "Profa. Marina Alves",
    horario: "Ter · 21h00",
    sala: "Sala 118",
    progresso: 55,
    arquivos: [
      { nome: "Modelo de relatório.docx", tipo: "DOCX", tamanho: "320 KB" },
      { nome: "Cronograma do semestre.pdf", tipo: "PDF", tamanho: "890 KB" },
    ],
    avisos: [
      { data: "26/09", texto: "Apresentação parcial dia 24/10." },
      { data: "10/09", texto: "Grupos devem ter no máximo 5 integrantes." },
    ],
    atividades: [
      { nome: "Relatório parcial", entrega: "24/10", status: "Pendente" },
      { nome: "Formação de grupos", entrega: "12/09", status: "Entregue" },
    ],
  },
  {
    id: "redes",
    name: "Redes de Computadores",
    professor: "Prof. Ricardo Lima",
    horario: "Qui · 19h20",
    sala: "Lab 301",
    progresso: 64,
    arquivos: [{ nome: "Camadas TCP-IP.pdf", tipo: "PDF", tamanho: "1,7 MB" }],
    avisos: [{ data: "20/09", texto: "Prova 2 no dia 30/10." }],
    atividades: [{ nome: "Atividade 01 - Sub-redes", entrega: "19/10", status: "Atrasada" }],
  },
  {
    id: "programacao-orientada",
    name: "Programação Orientada a Objetos",
    professor: "Profa. Helena Souza",
    horario: "Sex · 19h20",
    sala: "Lab 205",
    progresso: 81,
    arquivos: [{ nome: "Herança e Polimorfismo.pdf", tipo: "PDF", tamanho: "1,1 MB" }],
    avisos: [{ data: "18/09", texto: "Lista de exercícios liberada no mural." }],
    atividades: [{ nome: "Lista 04", entrega: "22/10", status: "Pendente" }],
  },
];

export const grades = [
  { materia: "Projeto de Extensão 2", frequencia: 92, nota: 8.5, faltas: 2 },
  { materia: "Programação Avançada", frequencia: 88, nota: 7.8, faltas: 4 },
  { materia: "Redes de Computadores", frequencia: 71, nota: 6.2, faltas: 9 },
  { materia: "Programação Orientada a Objetos", frequencia: 96, nota: 9.4, faltas: 1 },
];

export type CalEvent = { day: number; type: "materia" | "importante" | "prova"; label: string };

export const octoberEvents: CalEvent[] = [
  { day: 2, type: "importante", label: "Sem aula - Programação Avançada" },
  { day: 6, type: "materia", label: "Programação Avançada · Lab 204" },
  { day: 9, type: "materia", label: "Redes · Lab 301" },
  { day: 12, type: "importante", label: "Feriado - Nossa Senhora Aparecida" },
  { day: 18, type: "prova", label: "Entrega Atividade 01" },
  { day: 21, type: "prova", label: "Entrega Atividade 02" },
  { day: 24, type: "prova", label: "Apresentação parcial - Extensão 2" },
  { day: 28, type: "materia", label: "Programação Orientada · Lab 205" },
  { day: 30, type: "prova", label: "Prova 2 - Redes" },
];

export const languages = [
  { code: "pt-BR", flag: "🇧🇷", label: "Português (Brasil)" },
  { code: "pt-PT", flag: "🇵🇹", label: "Português (Portugal)" },
  { code: "en-US", flag: "🇺🇸", label: "Inglês" },
  { code: "es-ES", flag: "🇪🇸", label: "Espanhol" },
  { code: "fr-FR", flag: "🇫🇷", label: "Francês" },
  { code: "it-IT", flag: "🇮🇹", label: "Italiano" },
  { code: "de-DE", flag: "🇩🇪", label: "Alemão" },
  { code: "ja-JP", flag: "🇯🇵", label: "Japonês" },
];
