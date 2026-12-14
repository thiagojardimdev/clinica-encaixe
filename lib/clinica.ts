export const CLINICA = {
  nome: "Clínica Encaixe",
  completo: "Clínica Encaixe – Desenvolvimento Infanto Juvenil",
  cidade: "Vale do Jequitinhonha/MG",
  lema: "Cada criança no seu tempo. Cada peça no seu lugar.",
  bio: "Cuidado com o desenvolvimento de crianças e adolescentes, uma peça de cada vez",
  whatsapp: "5531983202569",
  whatsappVisivel: "(31) 98320-2569",
  endereco: {
    rua: "Rua das Flores, 300 (endereço fictício)",
    bairro: "Bairro Jardim",
    cidade: "Vale do Jequitinhonha",
    uf: "MG",
  },
} as const;

/** Clínica fictícia: as mensagens do site vão para o WhatsApp do estúdio que fez o site. */
export const DEMO = {
  autor: "Thiago Jardim",
  site: "https://www.thiagojardim.dev",
};

export const ENDERECO_LINHA = `${CLINICA.endereco.rua}, ${CLINICA.endereco.bairro}, ${CLINICA.endereco.cidade}/${CLINICA.endereco.uf}`;


export function whats(texto = `Olá! Vim pelo site da ${CLINICA.nome} e gostaria de agendar uma avaliação.`) {
  return `https://wa.me/${CLINICA.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export type Cor = "verm" | "amar" | "verde" | "azul";

export type Area = "fala" | "aprender" | "emocoes" | "corpo" | "medico";

export const AREAS: { id: Area | "todas"; nome: string }[] = [
  { id: "todas", nome: "Todas" },
  { id: "fala", nome: "Fala e comunicação" },
  { id: "aprender", nome: "Aprendizagem" },
  { id: "emocoes", nome: "Emoções e comportamento" },
  { id: "corpo", nome: "Corpo e sentidos" },
  { id: "medico", nome: "Acompanhamento médico" },
];

export type Especialidade = {
  id: string;
  nome: string;
  cor: Cor;
  areas: Area[];
  texto: string;
  quem?: string;
};

export const ESPECIALIDADES: Especialidade[] = [
  {
    id: "neuropediatria",
    nome: "Neuropediatria",
    cor: "azul",
    areas: ["medico"],
    texto: "Acompanha o desenvolvimento do cérebro e do sistema nervoso: atrasos, atenção, sono, convulsões e investigação do neurodesenvolvimento.",
  },
  {
    id: "psiquiatria",
    nome: "Psiquiatria",
    cor: "azul",
    areas: ["medico", "emocoes"],
    texto: "Avaliação e acompanhamento médico de ansiedade, humor, atenção e comportamento, sempre junto da família.",
    quem: "Dr. André Viana",
  },
  {
    id: "fonoaudiologia",
    nome: "Fonoaudiologia",
    cor: "verm",
    areas: ["fala"],
    texto: "Fala, linguagem, voz, audição e alimentação (mastigar e engolir). Para a criança se comunicar e ser entendida.",
  },
  {
    id: "terapia-ocupacional",
    nome: "Terapia Ocupacional",
    cor: "verde",
    areas: ["corpo"],
    texto: "Coordenação motora, integração sensorial e autonomia no dia a dia: vestir, comer, brincar e participar da escola.",
  },
  {
    id: "psicopedagogia",
    nome: "Psicopedagogia e Neuropsicopedagogia",
    cor: "amar",
    areas: ["aprender"],
    texto: "Leitura, escrita, cálculo e organização dos estudos. Entende como a criança aprende e ajuda a escola a ajudar.",
    quem: "Cecília Prates",
  },
  {
    id: "neuropsicologia",
    nome: "Neuropsicologia",
    cor: "amar",
    areas: ["aprender", "emocoes"],
    texto: "Avaliação de atenção, memória, raciocínio e funções executivas, com relatório que orienta família, escola e equipe.",
    quem: "Renata Moura",
  },
  {
    id: "psicologia",
    nome: "Psicologia infantil",
    cor: "verm",
    areas: ["emocoes"],
    texto: "Espaço para a criança e o adolescente lidarem com medos, birras, ansiedade, luto e mudanças, com orientação aos pais.",
    quem: "Paula Brandão e Fernanda Rocha",
  },
  {
    id: "aba",
    nome: "Terapia ABA",
    cor: "verde",
    areas: ["emocoes", "fala"],
    texto: "Intervenção comportamental estruturada, muito usada no autismo, para desenvolver comunicação, interação e autonomia.",
    quem: "Larissa Teles",
  },
  {
    id: "psicanalise",
    nome: "Psicanálise",
    cor: "azul",
    areas: ["emocoes"],
    texto: "Escuta do que a criança, o adolescente ou a família sentem e ainda não conseguem colocar em palavras.",
    quem: "Cláudia Nery",
  },
  {
    id: "musicoterapia",
    nome: "Musicoterapia",
    cor: "amar",
    areas: ["fala", "emocoes", "corpo"],
    texto: "A música como caminho para comunicação, atenção, regulação das emoções e interação. Tem sessão de musicalização.",
    quem: "Juliana Matos",
  },
  {
    id: "nutricao",
    nome: "Nutrição infantil",
    cor: "verde",
    areas: ["corpo", "medico"],
    texto: "Seletividade alimentar, crescimento e uma rotina de comida que funcione na mesa de casa.",
    quem: "Bianca Lopes",
  },
  {
    id: "massoterapia",
    nome: "Massoterapia",
    cor: "verm",
    areas: ["corpo"],
    texto: "Alívio de tensões e do estresse. Também para quem cuida: porque quem cuida também precisa de cuidado.",
    quem: "Vera Campos",
  },
];

export type Profissional = { nome: string; funcao: string; cor: Cor };

/** Profissionais fictícios, criados para a demonstração. */
export const EQUIPE: Profissional[] = [
  { nome: "Cecília Prates", funcao: "Neuropsicopedagoga e psicopedagoga", cor: "amar" },
  { nome: "Renata Moura", funcao: "Neuropsicóloga", cor: "verm" },
  { nome: "Paula Brandão", funcao: "Psicóloga infantil", cor: "azul" },
  { nome: "Dr. André Viana", funcao: "Psiquiatra", cor: "verde" },
  { nome: "Larissa Teles", funcao: "Terapeuta ABA", cor: "amar" },
  { nome: "Fernanda Rocha", funcao: "Psicóloga", cor: "verm" },
  { nome: "Juliana Matos", funcao: "Musicoterapeuta", cor: "azul" },
  { nome: "Cláudia Nery", funcao: "Psicanalista", cor: "verde" },
  { nome: "Bianca Lopes", funcao: "Nutricionista infantil", cor: "amar" },
  { nome: "Vera Campos", funcao: "Massoterapeuta", cor: "verm" },
];

export type Sinal = { id: string; texto: string; indica: string[] };

/** Ligações gerais entre o que a família observa e quem costuma participar. Não é diagnóstico. */
export const SINAIS: Sinal[] = [
  { id: "fala", texto: "Fala pouco ou troca sons", indica: ["fonoaudiologia", "neuropediatria"] },
  { id: "interacao", texto: "Pouco contato visual ou dificuldade de brincar junto", indica: ["neuropediatria", "aba", "fonoaudiologia", "terapia-ocupacional"] },
  { id: "atencao", texto: "Não para quieto ou se distrai muito", indica: ["neuropediatria", "neuropsicologia", "psicologia"] },
  { id: "escola", texto: "Dificuldade para ler, escrever ou fazer contas", indica: ["psicopedagogia", "neuropsicologia"] },
  { id: "emocoes", texto: "Birras fortes, medos ou ansiedade", indica: ["psicologia", "psicanalise", "musicoterapia"] },
  { id: "humor", texto: "Tristeza, isolamento ou mudança de humor (adolescente)", indica: ["psicologia", "psiquiatria"] },
  { id: "motor", texto: "Desajeitado, cai muito ou evita pegar no lápis", indica: ["terapia-ocupacional"] },
  { id: "sensorial", texto: "Incomoda-se muito com barulho, roupa ou texturas", indica: ["terapia-ocupacional", "musicoterapia"] },
  { id: "comida", texto: "Come poucos alimentos ou recusa comida nova", indica: ["nutricao", "fonoaudiologia", "terapia-ocupacional"] },
  { id: "sono", texto: "Dorme mal ou acorda muitas vezes", indica: ["neuropediatria", "psicologia"] },
];

export const PASSOS = [
  { titulo: "Você chama no WhatsApp", texto: "Conte com as suas palavras o que tem percebido. Não precisa ter diagnóstico nem encaminhamento para conversar." },
  { titulo: "Primeiro acolhimento", texto: "A equipe escuta a história da criança, da gestação à escola, e entende o que preocupa a família." },
  { titulo: "Avaliação com quem precisa", texto: "A criança passa pelos profissionais indicados para o caso dela, e não por todos ao mesmo tempo." },
  { titulo: "Plano e acompanhamento", texto: "Família, terapeutas e escola caminham juntos, com retornos para ver cada peça se encaixando." },
];

export const DUVIDAS = [
  {
    p: "Meu filho não tem diagnóstico. Posso procurar a clínica mesmo assim?",
    r: "Pode, e é muito comum. Muitas famílias chegam só com uma observação da escola ou uma sensação de que algo está diferente. A primeira conversa serve justamente para entender por onde começar.",
  },
  {
    p: "Que idade a clínica atende?",
    r: "Crianças e adolescentes. Quanto mais cedo a família procura, mais cedo a criança recebe o estímulo certo, mas nunca é tarde para começar.",
  },
  {
    p: "Como agendo uma avaliação?",
    r: `Pelo WhatsApp ${CLINICA.whatsappVisivel}. Conte a idade da criança e o que tem observado; a recepção explica os horários e com qual profissional começar.`,
  },
  {
    p: "O que devo levar na primeira consulta?",
    r: "A caderneta da criança, relatórios ou bilhetes da escola, exames e laudos anteriores (se houver) e a lista de remédios em uso. Anotar exemplos do dia a dia também ajuda muito.",
  },
  {
    p: "A clínica atende convênio? Quanto custa?",
    r: "Valores e convênios são informados pela recepção, pelo WhatsApp, de acordo com a especialidade e a frequência das sessões.",
  },
  {
    p: "Os pais participam das terapias?",
    r: "Sim. A família recebe orientação para levar para casa o que é trabalhado nas sessões, e a equipe conversa com a escola quando é preciso.",
  },
  {
    p: "Onde a clínica fica?",
    r: `${ENDERECO_LINHA}. A clínica é fictícia, criada para demonstrar este site.`,
  },
];

export const MARQUEE = [
  "Neuropediatria",
  "Fonoaudiologia",
  "Psicopedagogia",
  "Terapia Ocupacional",
  "Neuropsicologia",
  "Psicologia infantil",
  "Terapia ABA",
  "Musicoterapia",
  "Psiquiatria",
  "Nutrição infantil",
  "Psicanálise",
  "Massoterapia",
];
