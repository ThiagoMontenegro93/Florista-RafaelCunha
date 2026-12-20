'use client';

import { useEffect, useRef, useState } from 'react';
import { ArteArranjo, type Forma } from './Arte';
import { cn } from '@/lib/format';
import { LARGURA_FOTO } from '@/data/fotosVariantes';

/** srcset com as versões menores geradas por scripts/fotos-menores.py (só fotos locais). */
function srcsetDe(src: string) {
  const w = LARGURA_FOTO[src];
  if (!w) return undefined;
  const base = src.slice(0, -'.webp'.length);
  return [...[480, 768].filter((l) => l < w).map((l) => `${base}-${l}.webp ${l}w`), `${src} ${w}w`].join(', ');
}

type Props = {
  imagem?: string;
  alt: string;
  seed: string;
  flores: string[];
  paleta?: string;
  forma?: Forma;
  fundo?: [string, string];
  className?: string;
  /** carrega antes (imagem acima da dobra) */
  prioridade?: boolean;
  /**
   * Largura exibida, para o navegador escolher a versão certa (padrão: cartão em grade).
   * No celular usamos ~64vw de propósito: em telas 2x e 3x o navegador fica com a versão de 768 px
   * (nítida, ~2x de densidade) em vez da foto cheia.
   */
  sizes?: string;
};

/**
 * Foto do arranjo com zoom lento no hover. Sem foto cadastrada (ou se a foto falhar),
 * mostra a arte botânica com as mesmas flores e paleta.
 */
export function FotoArranjo({ imagem, alt, seed, flores, paleta, forma, fundo, className, prioridade, sizes = '(max-width: 640px) 64vw, (max-width: 1024px) 46vw, 380px' }: Props) {
  const [erro, setErro] = useState(false);
  // A foto do topo já aparece no HTML, sem esperar o JS (melhora o LCP).
  const [carregou, setCarregou] = useState(!!prioridade);
  const img = useRef<HTMLImageElement>(null);
  // a foto pode terminar de carregar antes da hidratação (cache): confere no mount
  useEffect(() => { if (img.current?.complete && img.current.naturalWidth) setCarregou(true); }, [imagem]);
  const usarFoto = imagem && !erro;
  return (
    <div className={cn('relative overflow-hidden bg-blush', className)}>
      {usarFoto ? (
        // eslint-disable-next-line @next/next/no-img-element -- fotos locais ou Cloudinary, tamanho definido pelo contêiner
        <img
          ref={img}
          src={imagem}
          srcSet={srcsetDe(imagem)}
          sizes={sizes}
          alt={alt}
          loading={prioridade ? 'eager' : 'lazy'}
          // React 18 não conhece fetchPriority em camelCase; o atributo minúsculo chega ao HTML
          {...(prioridade ? { fetchpriority: 'high' } : {})}
          decoding="async"
          onLoad={() => setCarregou(true)}
          onError={() => setErro(true)}
          style={{ transition: 'opacity .6s ease-out, filter .6s ease-out, transform 1.4s ease-out' }}
          className={cn('foto-viva h-full w-full object-cover group-hover:scale-[1.06]', carregou ? 'opacity-100 blur-0' : 'opacity-0 blur-md')}
        />
      ) : (
        <ArteArranjo seed={seed} flores={flores} paleta={paleta} forma={forma} fundo={fundo} titulo={alt} className="h-full w-full transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]" />
      )}
      {/* brilho de vitrine que atravessa no hover */}
      <span aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(105deg,transparent_40%,rgba(255,255,255,.35)_50%,transparent_60%)] transition-transform duration-[1100ms] ease-out group-hover:translate-x-full" />
    </div>
  );
}

/** Revela o conteúdo com um leve deslizar quando entra na tela. */
export function Revelar({ children, className, atraso = 0, as: Tag = 'div' }: { children: React.ReactNode; className?: string; atraso?: number; as?: 'div' | 'section' | 'article' }) {
  const ref = useRef<HTMLElement>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setVisivel(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisivel(true); io.disconnect(); } }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      style={{ transitionDelay: `${atraso}ms` }}
      className={cn('revelar', visivel && 'revelado', className)}
    >
      {children}
    </Tag>
  );
}
