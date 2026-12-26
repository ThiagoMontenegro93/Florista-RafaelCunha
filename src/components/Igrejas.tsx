'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { IGREJAS, REGIOES, PACOTES_IGREJA, type Regiao } from '@/data/igrejas';
import { FotoArranjo } from './Foto';
import { brl, cn, waLink } from '@/lib/format';

const semAcento = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Lista das igrejas com filtro por região e busca pelo nome ou bairro. */
export function ListaIgrejas() {
  const [regiao, setRegiao] = useState<Regiao | 'Todas'>('Todas');
  const [busca, setBusca] = useState('');
  const lista = useMemo(() => IGREJAS.filter((i) => (regiao === 'Todas' || i.regiao === regiao) && semAcento(`${i.nome} ${i.bairro}`).includes(semAcento(busca.trim()))), [regiao, busca]);
  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(['Todas', ...REGIOES] as const).map((r) => (
            <button key={r} onClick={() => setRegiao(r)} aria-pressed={regiao === r} className={cn('rounded-full border px-4 py-2 text-sm', regiao === r ? 'border-ouro bg-blush' : 'border-areia bg-vidro')}>{r}</button>
          ))}
        </div>
        <input className="campo sm:max-w-xs" placeholder="Busque pelo nome ou bairro" aria-label="Buscar igreja" value={busca} onChange={(e) => setBusca(e.target.value)} />
      </div>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((i) => (
          <Link key={i.slug} href={`/casamento-na-igreja/${i.slug}`} className="moldura group flex flex-col overflow-hidden transition hover:-translate-y-0.5">
            <FotoArranjo alt={`Decoração floral de casamento: ${i.nome}`} seed={i.slug} flores={i.flores} paleta={i.paleta} forma="arco" className="aspect-[4/3]" />
            <div className="flex flex-1 flex-col p-5">
              <p className="text-[10px] uppercase tracking-[0.25em] text-champanhe">{i.oficial ? 'Florista oficial do Rafael' : [i.bairro, i.regiao !== i.bairro && i.regiao].filter(Boolean).join(' · ')}</p>
              <h3 className="mt-1 font-serif text-2xl leading-tight">{i.nome}</h3>
              <p className="mt-2 text-sm text-marrom/70">{i.estilo}</p>
              <span className="mt-auto pt-4 text-sm text-champanhe">Ver ideias para esta igreja →</span>
            </div>
          </Link>
        ))}
      </div>
      {lista.length === 0 && (
        <p className="moldura mt-6 p-6 text-sm">A sua igreja não está nesta lista? Sem problema: Rafael decora casamentos em <strong>qualquer igreja do Rio de Janeiro</strong>. Escreva o nome dela no formulário abaixo.</p>
      )}
    </div>
  );
}

/** Os três pacotes de cerimônia com preço de referência. */
export function PacotesIgreja({ igreja }: { igreja?: string }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {PACOTES_IGREJA.map((p) => (
        <div key={p.id} className={cn('moldura flex flex-col p-6', p.destaque && 'ring-2 ring-ouro/60')}>
          {p.destaque && <span className="etiqueta mb-2 self-start rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em]">Mais escolhido</span>}
          <h3 className="font-serif text-2xl">{p.nome}</h3>
          <p className="mt-1 text-sm text-marrom/70">a partir de</p>
          <p className="texto-ouro font-serif text-4xl">{brl(p.preco)}</p>
          <ul className="mt-4 space-y-1.5 text-sm">{p.itens.map((x) => <li key={x}>✿ {x}</li>)}</ul>
          <a href="#pedido" onClick={() => window.dispatchEvent(new CustomEvent('pacote-igreja', { detail: p.nome }))} className="btn-linha mt-auto pt-2.5">{igreja ? 'Quero este pacote' : 'Escolher este pacote'}</a>
        </div>
      ))}
    </div>
  );
}

/** Pedido de orçamento que abre o WhatsApp do Rafael com tudo preenchido. */
export function PedidoIgreja({ igreja = '' }: { igreja?: string }) {
  const [f, setF] = useState({ nome: '', igreja, bairro: '', data: '', horario: '', pacote: 'Ainda não sei', convidados: '', paleta: '', msg: '' });
  // escuta a escolha de pacote feita nos cartões acima
  useEffect(() => {
    const ouvir = (e: Event) => setF((x) => ({ ...x, pacote: String((e as CustomEvent).detail) }));
    window.addEventListener('pacote-igreja', ouvir);
    return () => window.removeEventListener('pacote-igreja', ouvir);
  }, []);
  const texto = `Olá Rafael! Quero decorar meu casamento na igreja.\n• Igreja: ${f.igreja || 'a definir'}${f.bairro ? ` (${f.bairro})` : ''}\n• Data: ${f.data ? f.data.split('-').reverse().join('/') : 'a definir'}${f.horario ? ` às ${f.horario}` : ''}\n• Pacote: ${f.pacote}\n• Convidados: ${f.convidados || 'a definir'}\n• Paleta: ${f.paleta || 'aberta'}${f.msg ? `\n• ${f.msg}` : ''}\n— ${f.nome}`;
  return (
    <form id="pedido" className="moldura scroll-mt-24 space-y-3 p-6" onSubmit={(e) => { e.preventDefault(); window.open(waLink(texto), '_blank'); }}>
      <p className="kicker">Peça seu orçamento</p>
      <div><label className="rotulo" htmlFor="pi-nome">Seu nome</label><input id="pi-nome" required className="campo" value={f.nome} onChange={(e) => setF({ ...f, nome: e.target.value })} /></div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div><label className="rotulo" htmlFor="pi-igreja">Igreja</label><input id="pi-igreja" required list="igrejas-rio" className="campo" placeholder="Qualquer igreja do Rio" value={f.igreja} onChange={(e) => setF({ ...f, igreja: e.target.value })} />
          <datalist id="igrejas-rio">{IGREJAS.map((i) => <option key={i.slug} value={i.nome} />)}</datalist></div>
        <div><label className="rotulo" htmlFor="pi-bairro">Bairro ou cidade</label><input id="pi-bairro" className="campo" placeholder="Urca, Niterói…" value={f.bairro} onChange={(e) => setF({ ...f, bairro: e.target.value })} /></div>
        <div><label className="rotulo" htmlFor="pi-data">Data da cerimônia</label><input id="pi-data" type="date" className="campo" value={f.data} onChange={(e) => setF({ ...f, data: e.target.value })} /></div>
        <div><label className="rotulo" htmlFor="pi-hora">Horário</label><input id="pi-hora" type="time" className="campo" value={f.horario} onChange={(e) => setF({ ...f, horario: e.target.value })} /></div>
        <div><label className="rotulo" htmlFor="pi-pacote">Pacote</label><select id="pi-pacote" className="campo" value={f.pacote} onChange={(e) => setF({ ...f, pacote: e.target.value })}>{['Ainda não sei', ...PACOTES_IGREJA.map((p) => p.nome), 'Projeto sob medida'].map((p) => <option key={p}>{p}</option>)}</select></div>
        <div><label className="rotulo" htmlFor="pi-conv">Convidados</label><input id="pi-conv" inputMode="numeric" className="campo" value={f.convidados} onChange={(e) => setF({ ...f, convidados: e.target.value })} /></div>
      </div>
      <div><label className="rotulo" htmlFor="pi-paleta">Paleta dos sonhos</label><input id="pi-paleta" className="campo" placeholder="Branco puro, amarelo e azul…" value={f.paleta} onChange={(e) => setF({ ...f, paleta: e.target.value })} /></div>
      <div><label className="rotulo" htmlFor="pi-msg">Algo mais?</label><textarea id="pi-msg" rows={3} className="campo" value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} /></div>
      <button className="btn-ouro w-full">Enviar pelo WhatsApp</button>
      <p className="text-center text-xs text-marrom/60">Rafael responde em até 1h no horário comercial e agenda a visita técnica à igreja.</p>
    </form>
  );
}
