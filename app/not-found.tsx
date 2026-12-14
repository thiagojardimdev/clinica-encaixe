import Link from "next/link";
import { Marca } from "./components/ui";

export default function NaoEncontrada() {
  return (
    <main className="papel-pontos grid min-h-screen place-items-center px-4 text-center">
      <div>
        <Marca className="mx-auto h-20 w-20 rotate-12" />
        <h1 className="mt-6 font-title text-4xl font-semibold">Essa peça não está aqui.</h1>
        <p className="mt-3 text-tinta-2">A página que você procurou não existe ou mudou de lugar.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-tinta px-6 py-3 font-bold text-papel">Voltar ao início</Link>
      </div>
    </main>
  );
}
