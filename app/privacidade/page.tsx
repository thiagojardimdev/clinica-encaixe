import type { Metadata } from "next";
import Link from "next/link";
import { CLINICA, DEMO } from "@/lib/clinica";
import { Logo, Peca } from "../components/ui";

export const metadata: Metadata = {
  title: "Privacidade | Clínica Encaixe",
  description: "Como o site da Clínica Encaixe trata os seus dados e os dados do seu filho ou da sua filha.",
  alternates: { canonical: "/privacidade" },
};

const BLOCOS = [
  {
    cor: "#e04a33",
    t: "O que este site guarda",
    d: "Nada. O site não tem cadastro, formulário, login nem cookies de rastreamento. O que você marca no guia \"Por onde começar?\" fica só no seu aparelho enquanto a página está aberta e some quando você sai.",
  },
  {
    cor: "#f4b223",
    t: "Quando você chama no WhatsApp",
    d: "Os botões abrem o WhatsApp com uma mensagem pronta. Na mensagem do guia vão os sinais que você marcou, para a recepção entender por onde começar. Você pode editar ou apagar qualquer parte antes de enviar. A conversa segue as regras do WhatsApp e é atendida pela equipe da clínica.",
  },
  {
    cor: "#2f9e57",
    t: "Dados de crianças e adolescentes",
    d: "Informações sobre o desenvolvimento e a saúde de crianças são dados sensíveis pela Lei Geral de Proteção de Dados (LGPD) e recebem cuidado redobrado. Elas são tratadas apenas no atendimento, pelos profissionais da clínica, com sigilo profissional e com o consentimento do responsável.",
  },
  {
    cor: "#2b6fd6",
    t: "Clínica fictícia",
    d: `A ${CLINICA.nome} não existe: foi criada por ${DEMO.autor} para demonstrar este site. As mensagens do WhatsApp chegam a quem fez o site. O texto acima mostra como seria a política de uma clínica de verdade.`,
  },
  {
    cor: "#e04a33",
    t: "Fale com a clínica",
    d: `Para dúvidas sobre os seus dados ou para pedir a exclusão de uma conversa, chame no WhatsApp ${CLINICA.whatsappVisivel}.`,
  },
];

export default function Privacidade() {
  return (
    <main className="papel-pontos min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="inline-flex">
          <Logo />
          <span className="sr-only">, voltar ao início</span>
        </Link>
        <h1 className="mt-14 font-title text-5xl font-semibold text-tinta">Privacidade</h1>
        <p className="mt-4 text-tinta-2">Texto de exemplo para a clínica revisar. Atualizado em dezembro de 2026.</p>
        <div className="mt-10 space-y-8">
          {BLOCOS.map((b) => (
            <section key={b.t} className="flex gap-4">
              <Peca cor={b.cor} className="mt-1 h-7 w-7 shrink-0" />
              <div>
                <h2 className="font-title text-2xl font-semibold text-tinta">{b.t}</h2>
                <p className="mt-2 text-tinta-2">{b.d}</p>
              </div>
            </section>
          ))}
        </div>
        <Link href="/" className="mt-12 inline-flex min-h-12 items-center rounded-full bg-tinta px-6 font-bold text-papel">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
