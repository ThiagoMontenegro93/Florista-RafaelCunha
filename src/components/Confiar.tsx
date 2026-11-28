import Link from 'next/link';
import { Icone } from './Ornamentos';
import { waLink } from '@/lib/format';

/**
 * "Sua encomenda, sem surpresa": mostra o caminho da compra em quatro passos e responde
 * às dúvidas que travam a decisão. Só usa fatos do ateliê (foto para aprovar, sinal de 50%,
 * Mercado Pago, entrega combinada pelo WhatsApp).
 */
const PASSOS = [
  { i: 'flor' as const, t: 'Escolha e personalize', d: 'Tamanho, paleta e extras no próprio arranjo. O preço muda na hora, sem letra miúda.' },
  { i: 'cadeado' as const, t: 'Pague com segurança', d: 'Pix ou cartão parcelado pelo Mercado Pago. Em celebrações, reserve com sinal de 50%.' },
  { i: 'camera' as const, t: 'Aprove a foto', d: 'Antes de sair do ateliê, o Rafael te manda a foto do seu arranjo pelo WhatsApp.' },
  { i: 'caminhao' as const, t: 'Receba no seu horário', d: 'Entrega combinada com você em todo o RJ, com cartão escrito à mão e guia de cuidados.' },
];

const DUVIDAS = [
  { q: 'O arranjo vem igual à foto?', r: 'Cada arranjo é único: você recebe a mesma paleta, o mesmo estilo e o mesmo frescor, não uma cópia exata. E vê a foto do seu antes da entrega.' },
  { q: 'Posso pagar só uma parte agora?', r: 'Sim. Em casamentos, igrejas e eventos você garante a data com sinal de 50% e paga o restante perto do dia.' },
  { q: 'Como combino a entrega?', r: 'Depois do pedido o Rafael fala com você no WhatsApp para acertar endereço e horário. Atendemos os 92 municípios do RJ.' },
  { q: 'Tenho uma dúvida antes de comprar.', r: 'Fale direto com o Rafael no WhatsApp. Quem responde é ele, não um robô.' },
];

export function ComoComprar() {
  return (
    <section className="secao py-20" id="como-comprar">
      <div className="mx-auto max-w-2xl text-center" data-rev>
        <p className="kicker justify-center">Como funciona</p>
        <h2 className="titulo-secao mt-2">Sua encomenda, <em className="texto-ouro">sem surpresa</em></h2>
        <p className="mt-4 text-sm text-marrom/70">Do clique ao laço, você sabe exatamente o que acontece em cada etapa.</p>
      </div>

      <ol className="caminho relative mt-14 grid gap-5 md:grid-cols-4" data-rev="trilho" data-rev-grupo>
        {PASSOS.map((p, i) => (
          <li key={p.t} className="passo moldura relative p-6" data-tilt>
            <div className="flex items-center justify-between">
              <span className="passo-icone flex h-12 w-12 items-center justify-center rounded-full border border-champanhe/30 bg-gradient-to-br from-ouro/25 to-transparent text-champanhe shadow-brilho"><Icone nome={p.i} className="h-5 w-5" /></span>
              <span className="font-serif text-4xl text-ouro/50">{String(i + 1).padStart(2, '0')}</span>
            </div>
            <h3 className="mt-5 font-serif text-2xl leading-tight">{p.t}</h3>
            <p className="mt-2 text-sm text-marrom/65">{p.d}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start">
        <div data-rev="esq">
          <h3 className="font-serif text-3xl">Ficou alguma dúvida?</h3>
          <p className="mt-2 max-w-sm text-sm text-marrom/70">As respostas que as noivas e os clientes mais pedem antes de encomendar.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/loja" className="btn-ouro">Escolher meu arranjo <span className="seta" aria-hidden>→</span></Link>
            <a className="btn-whats" target="_blank" rel="noreferrer" href={waLink('Olá Rafael! Tenho uma dúvida antes de encomendar.')}>Perguntar ao Rafael</a>
          </div>
        </div>
        <div className="space-y-3" data-rev="dir" data-rev-grupo>
          {DUVIDAS.map((d, i) => (
            <details key={d.q} className="duvida moldura group/d px-5 py-4" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl">
                {d.q}
                <span className="duvida-mais flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ouro/40 text-champanhe" aria-hidden>+</span>
              </summary>
              <div className="duvida-corpo"><p className="pt-3 text-sm text-marrom/70">{d.r}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
