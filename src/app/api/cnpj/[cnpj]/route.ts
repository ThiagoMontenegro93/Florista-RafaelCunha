import { NextResponse } from 'next/server';
import { consultarCnpj } from '@/lib/cnpj';
import { excedeuLimite, ipDe } from '@/lib/limite';

// Público (formulário corporativo): devolve só os dados cadastrais necessários
export async function GET(req: Request, { params }: { params: { cnpj: string } }) {
  if (excedeuLimite('cnpj:' + ipDe(req.headers), 20, 10 * 60 * 1000)) return NextResponse.json({ erro: 'Muitas consultas. Tente de novo em alguns minutos.' }, { status: 429 });
  const { status, corpo } = await consultarCnpj(params.cnpj);
  if (status !== 200) return NextResponse.json(corpo, { status });
  const { cnpj, razao, fantasia, situacao, endereco, municipio, uf } = corpo;
  return NextResponse.json({ cnpj, razao, fantasia, situacao, endereco, municipio, uf });
}
