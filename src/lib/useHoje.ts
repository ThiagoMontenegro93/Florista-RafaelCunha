'use client';

import { useEffect, useState } from 'react';

/**
 * "Hoje" só no navegador. As páginas são pré-renderizadas no build; usar `new Date()` direto
 * na renderização congela a data do build no HTML e gera erro de hidratação dias depois.
 * Devolve null na renderização do servidor e na primeira do cliente, e a data real logo após montar.
 */
export function useHoje() {
  const [hoje, setHoje] = useState<Date | null>(null);
  useEffect(() => setHoje(new Date()), []);
  return hoje;
}
