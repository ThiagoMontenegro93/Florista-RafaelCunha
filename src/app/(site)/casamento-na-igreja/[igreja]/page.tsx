import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { IGREJAS, CUIDADOS_IGREJA, igrejaPorSlug } from '@/data/igrejas';
import { PacotesIgreja, PedidoIgreja } from '@/components/Igrejas';
import { FotoArranjo } from '@/components/Foto';
import { jsonLdFlorist } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return IGREJAS.map((i) => ({ igreja: i.slug }));
}

export function generateMetadata({ params }: { params: { igreja: string } }): Metadata {
  const i = igrejaPorSlug(params.igreja);
  if (!i) return {};
  return {
    title: `Decoração de casamento na ${i.nome} (${i.bairro})`,
    description: `Flores para casamento na ${i.nome}, ${i.bairro}, Rio de Janeiro. ${i.sugestao} Pacotes a partir de R$ 2.800.`,
    alternates: { canonical: `/casamento-na-igreja/${i.slug}` },
  };
}

export default function PaginaIgreja({ params }: { params: { igreja: string } }) {
  const i = igrejaPorSlug(params.igreja);
  if (!i) notFound();
  const outras = IGREJAS.filter((x) => x.slug !== i.slug && (!i.regiao || x.regiao === i.regiao)).slice(0, 4);
  return (
    <div className="secao space-y-14 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFlorist()) }} />
      <nav className="text-sm text-marrom/60"><Link href="/casamento-na-igreja" className="hover:text-champanhe">Casamento na igreja</Link> › {i.nome}</nav>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <p className="kicker">{[i.bairro, i.regiao !== i.bairro && i.regiao].filter(Boolean).join(' · ')}</p>
          <h1 className="titulo-secao mt-2">Casamento na <em className="texto-ouro">{i.nome}</em></h1>
          {i.oficial && <p className="etiqueta mt-4 inline-block rounded-full px-3 py-1 text-xs">Rafael é o florista oficial deste espaço</p>}
          <p className="mt-4 text-marrom/75">{i.estilo}.</p>
          <div className="moldura mt-6 p-5">
            <p className="rotulo">A ideia do Rafael para esta igreja</p>
            <p className="font-serif text-xl leading-snug">{i.sugestao}</p>
            <p className="mt-2 text-sm text-marrom/70">Paleta sugerida: {i.paleta}. Tudo se ajusta ao estilo do casal.</p>
          </div>
        </div>
        <FotoArranjo alt={`Ideia de decoração floral na ${i.nome}`} seed={i.slug} flores={i.flores} paleta={i.paleta} forma="arco" prioridade className="moldura aspect-[4/3]" sizes="(max-width: 1024px) 92vw, 600px" />
      </div>

      <section aria-labelledby="t-pacotes">
        <h2 id="t-pacotes" className="font-serif text-3xl">Pacotes para a cerimônia</h2>
        <div className="mt-6"><PacotesIgreja igreja={i.nome} /></div>
      </section>

      <section className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl">Cuidados com a igreja</h2>
          <ul className="mt-4 space-y-2 text-sm">{CUIDADOS_IGREJA.map((c) => <li key={c}>✿ {c}</li>)}</ul>
          {outras.length > 0 && (
            <>
              <h3 className="mt-10 font-serif text-2xl">Outras igrejas</h3>
              <div className="mt-3 flex flex-wrap gap-2">{outras.map((x) => <Link key={x.slug} href={`/casamento-na-igreja/${x.slug}`} className="rounded-full border border-areia bg-vidro px-3 py-1.5 text-sm hover:border-ouro">{x.nome}</Link>)}</div>
            </>
          )}
        </div>
        <PedidoIgreja igreja={i.nome} />
      </section>
    </div>
  );
}
