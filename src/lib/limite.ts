/**
 * Limite de tentativas em memória (janela deslizante simples), por chave.
 * Serve para um servidor único (VPS/Render com 1 instância). Com várias instâncias,
 * troque por Redis (REDIS_URL já existe para a fila) mantendo a mesma assinatura.
 */
const baldes = new Map<string, number[]>();

export function excedeuLimite(chave: string, max: number, janelaMs: number): boolean {
  const agora = Date.now();
  const recentes = (baldes.get(chave) ?? []).filter((t) => agora - t < janelaMs);
  if (recentes.length >= max) { baldes.set(chave, recentes); return true; }
  recentes.push(agora);
  baldes.set(chave, recentes);
  // limpeza ocasional para o mapa não crescer sem fim
  if (baldes.size > 5000) for (const [k, v] of baldes) if (!v.some((t) => agora - t < janelaMs)) baldes.delete(k);
  return false;
}

export function limparLimite(chave: string) { baldes.delete(chave); }

/** IP do cliente atrás de proxy (Vercel/Render/Nginx enviam x-forwarded-for). */
export function ipDe(headers: Headers | Record<string, string | string[] | undefined> | undefined): string {
  if (!headers) return 'desconhecido';
  const get = (n: string) => (headers instanceof Headers ? headers.get(n) : (() => { const v = headers[n]; return Array.isArray(v) ? v[0] : v; })());
  return (get('x-forwarded-for')?.split(',')[0] ?? get('x-real-ip') ?? 'desconhecido').trim();
}
