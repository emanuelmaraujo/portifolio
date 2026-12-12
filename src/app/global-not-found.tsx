import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import Link from "next/link";
import Plate from "@/components/fora/Plate";
import "@/components/fora/fora.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Fora da planta · Emanuel Araújo",
  description: "Este endereço não existe ou mudou de lugar.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#2a2622" };

/** Every route group has its own root layout, so the 404 is a whole document of its own (experimental.globalNotFound). */
export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <body className="fp">
        <Plate />
        <main className="fp-main">
          <p className="fp-eyebrow"><b>404</b> · fora da planta</p>
          <h1>Esta página saiu da <em>planta</em>.</h1>
          <p className="fp-lead">O endereço não existe ou mudou de lugar. A linha continua no início da mesa.</p>
          <ul className="fp-ways">
            <li><Link className="fp-go" href="/">Voltar ao percurso</Link></li>
            <li><Link href="/portifolio/pt">Versão clássica</Link></li>
            <li><Link href="/projetos">Notas de projeto</Link></li>
          </ul>
          <p className="fp-en" lang="en">Page not found. <Link href="/en">Back to the start, in English</Link>.</p>
        </main>
      </body>
    </html>
  );
}
