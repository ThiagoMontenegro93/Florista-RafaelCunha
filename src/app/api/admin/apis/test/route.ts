import { NextResponse } from 'next/server';

// Testa uma integração. Sem chave real configurada, responde em modo demonstração.
export async function POST(req: Request) {
  const corpo = (await req.json().catch(() => null)) as { id?: unknown; chave?: unknown } | null;
  const id = typeof corpo?.id === 'string' ? corpo.id : '';
  const k = typeof corpo?.chave === 'string' ? corpo.chave.trim().slice(0, 500) : undefined;
  if (!id) return NextResponse.json({ ok: false, msg: 'Integração não informada' }, { status: 400 });
  const placeholder = !k || k.endsWith('_AQUI') || k === 'LINKEDIN_COOKIE';
  try {
    if (id === 'IBGE') {
      const r = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados/RJ', { signal: AbortSignal.timeout(6000) });
      return NextResponse.json({ ok: r.ok, msg: r.ok ? 'IBGE respondeu' : 'IBGE fora do ar' });
    }
    if (placeholder) return NextResponse.json({ ok: true, demo: true, msg: 'Conectado (modo demonstração: cole a chave real para testar de verdade)' });
    if (id === 'RESEND') {
      const r = await fetch('https://api.resend.com/domains', { headers: { Authorization: `Bearer ${k}` }, signal: AbortSignal.timeout(6000) });
      return NextResponse.json({ ok: r.ok, msg: r.ok ? 'Resend autenticado' : 'Chave Resend inválida' });
    }
    if (id === 'TELEGRAM') {
      // o token entra no caminho da URL: só aceita o formato oficial (123456:ABC-xyz)
      if (!/^\d+:[\w-]+$/.test(k!)) return NextResponse.json({ ok: false, msg: 'Formato de token inválido' });
      const r = await fetch(`https://api.telegram.org/bot${k}/getMe`, { signal: AbortSignal.timeout(6000) });
      return NextResponse.json({ ok: r.ok, msg: r.ok ? 'Bot Telegram ok' : 'Token inválido' });
    }
    return NextResponse.json({ ok: true, msg: 'Chave salva. Teste ao vivo disponível após configurar o provedor.' });
  } catch {
    return NextResponse.json({ ok: false, msg: 'Falha de rede ao testar' }, { status: 502 });
  }
}
