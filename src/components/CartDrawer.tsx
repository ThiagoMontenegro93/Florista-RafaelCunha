'use client';

import { PRODUTOS, fotoProduto, formaProduto } from '@/data/produtos';
import { FotoArranjo } from './Foto';

import Link from 'next/link';
import { useState } from 'react';
import { useAtelie, descontoCupom } from '@/lib/store';
import { CUPONS } from '@/data/produtos';
import { brl } from '@/lib/format';

export function CartDrawer() {
  const { carrinho, carrinhoAberto, abrirCarrinho, set, cupom, creditos } = useAtelie();
  const [codigo, setCodigo] = useState(cupom ?? '');
  const [erro, setErro] = useState('');
  const subtotal = carrinho.reduce((s, i) => s + i.preco, 0);
  const desconto = descontoCupom(cupom, subtotal, creditos);

  if (!carrinhoAberto) return null;
  return (
    <div className="gaveta-fundo no-print fixed inset-0 z-[65] flex justify-end bg-overlay/45 backdrop-blur-[2px]" onClick={() => abrirCarrinho(false)}>
      <aside className="gaveta flex h-full w-full max-w-md flex-col bg-creme shadow-2xl" onClick={(e) => e.stopPropagation()} aria-label="Seu Atelier">
        <div className="flex items-center justify-between border-b border-areia p-5">
          <h2 className="text-3xl">Seu Atelier</h2>
          <button onClick={() => abrirCarrinho(false)} aria-label="Fechar" className="flex h-9 w-9 items-center justify-center rounded-full border border-areia transition hover:rotate-90 hover:border-ouro">✕</button>
        </div>
        {carrinho.length > 0 && <EtapasCompra atual={0} />}
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {carrinho.length === 0 && <p className="py-16 text-center text-marrom/60">Seu atelier está vazio. <Link className="text-ouro underline" href="/loja" onClick={() => abrirCarrinho(false)}>Ver a loja</Link></p>}
          {carrinho.map((i, k) => (
            <div key={i.uid} className={`item-gaveta flex gap-3 rounded-2xl border border-areia bg-vidro p-3 ${k === carrinho.length - 1 ? 'recem' : ''}`} style={{ animationDelay: `${Math.min(k, 5) * 60}ms` }}>
              <Miniatura produtoId={i.produtoId} emoji={i.emoji} paleta={i.paleta} />
              <div className="min-w-0 flex-1 text-sm">
                <p className="font-serif text-lg leading-tight">{i.nome}</p>
                {i.detalhe ? <p className="text-xs text-marrom/60">{i.detalhe}</p> : (
                  <>
                    <p className="text-xs text-marrom/60">Tam. {i.tamanho} · {i.paleta}{i.extras.length ? ` · ${i.extras.join(', ')}` : ''}</p>
                    <p className="text-xs text-marrom/60">{i.entrega}{i.dataDesejada ? ` · ${new Date(i.dataDesejada + 'T12:00').toLocaleDateString('pt-BR')}` : ''}</p>
                  </>
                )}
                {i.sinal && <p className="text-[11px] text-salvia">Reserva com sinal de 50%</p>}
              </div>
              <div className="text-right">
                <p className="text-ouro">{brl(i.preco)}</p>
                <button className="text-xs text-marrom/50 hover:text-rosa" onClick={() => set('carrinho', (c) => c.filter((x) => x.uid !== i.uid))}>remover</button>
              </div>
            </div>
          ))}
        </div>
        {carrinho.length > 0 && (
          <div className="space-y-3 border-t border-areia p-5 text-sm">
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); const c = codigo.trim().toUpperCase(); if (CUPONS[c] || creditos[c]) { set('cupom', c); setErro(''); } else setErro('Cupom inválido ou já utilizado'); }}>
              <input value={codigo} onChange={(e) => setCodigo(e.target.value)} placeholder="Cupom ou crédito (ex: NOIVA10)" className="campo" />
              <button className="btn-linha">Aplicar</button>
            </form>
            {erro && <p className="text-xs text-rosa">{erro}</p>}
            <div className="flex justify-between"><span>Subtotal</span><span>{brl(subtotal)}</span></div>
            {desconto > 0 && <div className="flex justify-between text-salvia"><span>Cupom {cupom}</span><span>−{brl(desconto)}</span></div>}
            <div className="flex justify-between text-marrom/70"><span>Entrega</span><span>A combinar</span></div>
            <div className="flex justify-between font-serif text-2xl"><span>Total parcial</span><span className="text-ouro">{brl(subtotal - desconto)}</span></div>
            <p className="rounded-xl bg-blush p-3 text-xs">🌸 Entrega combinada com carinho após o pedido. Rafael fala com você no WhatsApp.</p>
            <Link href="/checkout" onClick={() => abrirCarrinho(false)} className="btn-ouro w-full">Ir para Checkout <span className="seta" aria-hidden>→</span></Link>
            <p className="flex items-center justify-center gap-3 text-[11px] text-marrom/55"><span>🔒 Mercado Pago</span><span>·</span><span>Pix ou cartão</span><span>·</span><span>Foto para aprovar</span></p>
          </div>
        )}
      </aside>
    </div>
  );
}

export function Miniatura({ produtoId, emoji, paleta, className = 'h-16 w-14' }: { produtoId?: string; emoji: string; paleta?: string; className?: string }) {
  const p = PRODUTOS.find((x) => x.id === produtoId);
  if (!p) return <div className={`flex ${className} shrink-0 items-center justify-center rounded-xl border border-ouro/50 bg-blush text-2xl`}>{emoji}</div>;
  return <FotoArranjo imagem={fotoProduto(p)} sizes="96px" alt={p.nome} seed={p.id} flores={p.flores} paleta={paleta || p.paletas[0]} forma={formaProduto(p)} fundo={p.gradiente} className={`${className} shrink-0 rounded-xl border border-ouro/40`} />;
}

/** Onde a pessoa está no caminho da compra: dá segurança de que falta pouco. */
export function EtapasCompra({ atual }: { atual: 0 | 1 | 2 }) {
  const etapas = ['Atelier', 'Dados e pagamento', 'Foto e entrega'];
  return (
    <ol className="etapas-compra flex items-center gap-2 border-b border-areia px-5 py-3 text-[10px] uppercase tracking-[0.16em]" aria-label="Etapas da compra">
      {etapas.map((e, i) => (
        <li key={e} className={`flex flex-1 items-center gap-2 ${i <= atual ? 'text-champanhe' : 'text-marrom/45'}`} aria-current={i === atual ? 'step' : undefined}>
          <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] ${i < atual ? 'border-ouro bg-ouro text-tinta' : i === atual ? 'border-ouro bg-ouro/20' : 'border-areia'}`}>{i < atual ? '✓' : i + 1}</span>
          <span className="leading-tight">{e}</span>
          {i < etapas.length - 1 && <span className={`h-px flex-1 ${i < atual ? 'bg-ouro' : 'bg-areia'}`} />}
        </li>
      ))}
    </ol>
  );
}
