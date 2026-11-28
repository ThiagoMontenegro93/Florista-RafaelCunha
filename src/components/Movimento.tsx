'use client';

/**
 * Camada de movimento do site público: tudo leve (CSS + um único rAF por rolagem),
 * sem bibliotecas e desligado com prefers-reduced-motion.
 *
 * - barra dourada de progresso de leitura no topo
 * - cabeçalho que fica compacto ao rolar e se recolhe ao descer (volta ao subir)
 * - revelar ao rolar por atributo: data-rev="subir|esq|dir|zoom", data-rev-grupo escalona os filhos
 * - parallax suave: data-parallax="0.08" (fração da rolagem)
 * - cartões que inclinam com o cursor: data-tilt (só mouse/caneta)
 * - brilho que segue o cursor nos botões dourados
 * - barra de compra fixa no celular depois do topo
 */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { useAtelie } from '@/lib/store';
import { brl, waLink, cn } from '@/lib/format';

const semMovimento = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Movimento() {
  const path = usePathname();
  const barra = useRef<HTMLDivElement>(null);

  // rolagem: progresso, cabeçalho e parallax num único quadro de animação
  useEffect(() => {
    const html = document.documentElement;
    const reduzir = semMovimento();
    let ultimo = window.scrollY;
    let pedido = 0;
    const parallax = reduzir ? [] : Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
    const quadro = () => {
      pedido = 0;
      const y = window.scrollY;
      const max = Math.max(1, html.scrollHeight - window.innerHeight);
      if (barra.current) barra.current.style.transform = `scaleX(${Math.min(1, y / max)})`;
      html.toggleAttribute('data-rolado', y > 24);
      // recolhe ao descer depois do topo, mostra ao subir
      if (Math.abs(y - ultimo) > 6) { html.toggleAttribute('data-descendo', y > ultimo && y > 420); ultimo = y; }
      for (const el of parallax) {
        const f = parseFloat(el.dataset.parallax || '0');
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
        const centro = r.top + r.height / 2 - window.innerHeight / 2;
        el.style.setProperty('--py', `${(-centro * f).toFixed(1)}px`);
      }
    };
    const rolar = () => { if (!pedido) pedido = requestAnimationFrame(quadro); };
    quadro();
    window.addEventListener('scroll', rolar, { passive: true });
    window.addEventListener('resize', rolar, { passive: true });
    return () => { window.removeEventListener('scroll', rolar); window.removeEventListener('resize', rolar); cancelAnimationFrame(pedido); html.removeAttribute('data-descendo'); };
  }, [path]);

  // revelar ao rolar (qualquer elemento com data-rev), inclusive os que aparecem depois (filtros, abas)
  useEffect(() => {
    const reduzir = semMovimento() || !('IntersectionObserver' in window);
    const io = reduzir ? null : new IntersectionObserver((entradas) => entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('rev-on'); io!.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
    const varrer = () => {
      document.querySelectorAll<HTMLElement>('[data-rev-grupo]').forEach((g) => Array.from(g.children).forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i))));
      document.querySelectorAll<HTMLElement>('[data-rev]:not(.rev-on):not([data-rev-vigiado])').forEach((el) => {
        if (!io) { el.classList.add('rev-on'); return; }
        el.setAttribute('data-rev-vigiado', '');
        io.observe(el);
      });
    };
    varrer();
    let pend = 0;
    const mo = new MutationObserver(() => { if (!pend) pend = requestAnimationFrame(() => { pend = 0; varrer(); }); });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io?.disconnect(); mo.disconnect(); cancelAnimationFrame(pend); document.querySelectorAll('[data-rev-vigiado]').forEach((e) => e.removeAttribute('data-rev-vigiado')); };
  }, [path]);

  // micro-interações do cursor (só em dispositivos com mouse)
  useEffect(() => {
    if (semMovimento() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let alvo: HTMLElement | null = null;
    const mover = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const btn = t?.closest?.<HTMLElement>('.btn-ouro');
      if (btn) {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty('--mx', `${e.clientX - r.left}px`);
        btn.style.setProperty('--my', `${e.clientY - r.top}px`);
      }
      const card = t?.closest?.<HTMLElement>('[data-tilt]') ?? null;
      if (alvo && alvo !== card) { alvo.style.removeProperty('--rx'); alvo.style.removeProperty('--ry'); }
      alvo = card;
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
      }
    };
    const sair = () => { if (alvo) { alvo.style.removeProperty('--rx'); alvo.style.removeProperty('--ry'); alvo = null; } };
    window.addEventListener('pointermove', mover, { passive: true });
    document.addEventListener('pointerleave', sair);
    return () => { window.removeEventListener('pointermove', mover); document.removeEventListener('pointerleave', sair); };
  }, []);

  return <div ref={barra} className="barra-progresso no-print" aria-hidden />;
}

/** Barra fixa no celular: leva direto à loja ou ao carrinho, com o WhatsApp do lado. */
export function BarraCompraMobile() {
  const path = usePathname();
  const { carrinho, abrirCarrinho } = useAtelie();
  const [ver, setVer] = useState(false);
  const oculta = path.startsWith('/checkout') || path.startsWith('/pedido');
  useEffect(() => {
    if (oculta) return;
    const html = document.documentElement;
    const f = () => setVer(window.scrollY > 520);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => { window.removeEventListener('scroll', f); html.removeAttribute('data-barra'); };
  }, [oculta]);
  useEffect(() => { document.documentElement.toggleAttribute('data-barra', ver && !oculta); }, [ver, oculta]);
  if (oculta) return null;
  const total = carrinho.reduce((s, i) => s + i.preco, 0);
  return (
    <div className={cn('barra-compra no-print fixed inset-x-3 bottom-3 z-[45] lg:hidden', ver && 'visivel')} aria-hidden={!ver}>
      <div className="moldura flex items-center gap-2 bg-creme/95 p-2 pl-4">
        <div className="min-w-0 flex-1 leading-tight">
          {carrinho.length ? (
            <><p className="text-[10px] uppercase tracking-[0.22em] text-champanhe">Seu atelier · {carrinho.length} {carrinho.length === 1 ? 'item' : 'itens'}</p><p className="font-serif text-xl text-marrom">{brl(total)}</p></>
          ) : (
            <><p className="whitespace-nowrap text-[10px] uppercase tracking-[0.16em] text-champanhe">★ 4.9 no Google</p><p className="truncate text-xs text-marrom/70">Você aprova a foto antes</p></>
          )}
        </div>
        <a href={waLink('Olá Rafael! Estou no site e tenho uma dúvida antes de encomendar.')} target="_blank" rel="noreferrer" tabIndex={ver ? 0 : -1} aria-label="Tirar dúvida no WhatsApp" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" /></svg>
        </a>
        {carrinho.length ? (
          <button tabIndex={ver ? 0 : -1} onClick={() => abrirCarrinho(true)} className="btn-ouro !px-5">Finalizar</button>
        ) : (
          <Link tabIndex={ver ? 0 : -1} href="/loja" className="btn-ouro !px-5">Encomendar</Link>
        )}
      </div>
    </div>
  );
}

/** Número que conta até o valor quando aparece na tela (ex.: "320", "4.9★", "0%"). */
export function Contador({ valor, className }: { valor: string; className?: string }) {
  const m = valor.match(/^(\d+(?:[.,]\d+)?)(.*)$/);
  const alvo = m ? parseFloat(m[1].replace(',', '.')) : 0;
  const casas = m && m[1].includes('.') ? 1 : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!m || !el || semMovimento() || !('IntersectionObserver' in window) || alvo === 0) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const ini = performance.now();
      const passo = (t: number) => {
        const p = Math.min(1, (t - ini) / 1600);
        setN(alvo * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(passo); else setN(null);
      };
      raf = requestAnimationFrame(passo);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valor]);
  return <span ref={ref} className={className}>{n === null || !m ? valor : `${n.toFixed(casas)}${m[2]}`}</span>;
}
