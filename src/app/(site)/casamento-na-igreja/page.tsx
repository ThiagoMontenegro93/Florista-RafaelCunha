import type { Metadata } from 'next';
import Link from 'next/link';
import { ListaIgrejas, PacotesIgreja, PedidoIgreja } from '@/components/Igrejas';
import { CUIDADOS_IGREJA } from '@/data/igrejas';
import { MUNICIPIOS_RJ } from '@/data/municipios';
import { jsonLdFlorist } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Decoração de casamento em igrejas do Rio de Janeiro',
  description: 'Rafael Cunha decora casamentos em qualquer igreja do Rio: Candelária, Nossa Senhora do Brasil, Santo Inácio, Outeiro da Glória, Capela Mayrink e muitas outras. Pacotes a partir de R$ 2.800.',
  alternates: { canonical: '/casamento-na-igreja' },
};

const PASSOS = [
  ['Conversa', 'Você conta a data, a igreja e o estilo. Rafael responde no WhatsApp em até 1h.'],
  ['Visita técnica', 'Rafael vai até a igreja, mede o corredor e confirma as regras com a secretaria.'],
  ['Proposta e sinal', 'Você recebe o projeto com flores e valores. O sinal de 50% reserva a data.'],
  ['Montagem e retirada', 'No dia, a equipe monta antes da cerimônia e retira tudo logo depois.'],
];

export default function CasamentoNaIgreja() {
  const metropolitana = MUNICIPIOS_RJ.filter((m) => m.regiao === 'Metropolitana' && m.slug !== 'rio-de-janeiro').slice(0, 12);
  return (
    <div className="secao space-y-16 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFlorist()) }} />
      <header className="max-w-3xl">
        <p className="kicker">Casamento na igreja · Rio de Janeiro</p>
        <h1 className="titulo-secao mt-2">Flores para o seu <em className="texto-ouro">sim no altar</em></h1>
        <p className="mt-4 text-marrom/75">Rafael Cunha decora cerimônias religiosas em todas as igrejas do Rio de Janeiro, das capelas mais íntimas às grandes igrejas históricas. São 320 celebrações reais, como florista oficial da Casa e Capela Santa Ignêz, sempre com flores brasileiras da estação e sem espuma floral.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#pedido" className="btn-ouro">Pedir orçamento</a>
          <Link href="/simulador" className="btn-linha">Simular o casamento completo</Link>
        </div>
      </header>

      <section aria-labelledby="t-igrejas">
        <h2 id="t-igrejas" className="font-serif text-3xl sm:text-4xl">Igrejas do Rio onde a noiva sonha casar</h2>
        <p className="mt-2 max-w-3xl text-sm text-marrom/70">Estas são algumas das igrejas mais procuradas para casamento. A sua não está aqui? Rafael atende qualquer igreja da cidade e do estado, é só escrever o nome no pedido.</p>
        <div className="mt-6"><ListaIgrejas /></div>
      </section>

      <section aria-labelledby="t-pacotes">
        <h2 id="t-pacotes" className="font-serif text-3xl sm:text-4xl">Pacotes para a cerimônia</h2>
        <p className="mt-2 max-w-3xl text-sm text-marrom/70">Valores de referência com flores na paleta branca. Montagem e retirada, paletas especiais e o tamanho da igreja entram na proposta final.</p>
        <div className="mt-6"><PacotesIgreja /></div>
      </section>

      <section aria-labelledby="t-como" className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 id="t-como" className="font-serif text-3xl sm:text-4xl">Como funciona</h2>
          <ol className="mt-6 space-y-4">
            {PASSOS.map(([t, d], i) => (
              <li key={t} className="flex gap-4"><span className="texto-ouro font-serif text-3xl leading-none">{i + 1}</span><div><p className="font-serif text-xl">{t}</p><p className="text-sm text-marrom/70">{d}</p></div></li>
            ))}
          </ol>
          <h3 className="mt-10 font-serif text-2xl">Cuidados com a igreja</h3>
          <ul className="mt-3 space-y-2 text-sm">{CUIDADOS_IGREJA.map((c) => <li key={c}>✿ {c}</li>)}</ul>
        </div>
        <PedidoIgreja />
      </section>

      <section aria-labelledby="t-estado">
        <h2 id="t-estado" className="font-serif text-2xl">Fora da capital</h2>
        <p className="mt-2 text-sm text-marrom/70">Também decoramos igrejas nos 92 municípios do estado do Rio. Veja algumas cidades:</p>
        <div className="mt-3 flex flex-wrap gap-2">{metropolitana.map((m) => <Link key={m.slug} href={`/${m.slug}/igrejas`} className="rounded-full border border-areia bg-vidro px-3 py-1.5 text-sm hover:border-ouro">{m.nome}</Link>)}</div>
      </section>
    </div>
  );
}
