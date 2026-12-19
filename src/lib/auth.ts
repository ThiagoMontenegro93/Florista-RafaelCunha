import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { createHash, timingSafeEqual } from 'crypto';
import { excedeuLimite, ipDe, limparLimite } from './limite';
import { AUTH_SECRET } from './auth-segredo';

export type Papel = 'FLORISTA' | 'CLIENTE';

const PRODUCAO = process.env.NODE_ENV === 'production';
const SENHA_DEMO = 'atelier2026';

export { AUTH_SECRET };

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL ?? 'rafaelsoaresdecor@gmail.com').toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? (PRODUCAO ? undefined : SENHA_DEMO);
// Em produção a senha precisa existir, ter 10+ caracteres e não ser a senha de demonstração.
const SENHA_VALIDA = !!ADMIN_PASSWORD && (!PRODUCAO || (ADMIN_PASSWORD.length >= 10 && ADMIN_PASSWORD !== SENHA_DEMO));
if (PRODUCAO && !SENHA_VALIDA) console.error('[auth] ADMIN_PASSWORD ausente, curta ou igual à de demonstração: login do admin bloqueado.');

// Comparação em tempo constante (não vaza, pelo tempo de resposta, quantos caracteres batem).
const igual = (a: string, b: string) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
// Anti força bruta: 5 tentativas erradas a cada 15 min por IP.
const TENTATIVAS = 5;
const JANELA_MS = 15 * 60 * 1000;

// RBAC: só o email do ateliê recebe o papel FLORISTA. Qualquer outro login é CLIENTE e nunca vê /admin.
export const authOptions: NextAuthOptions = {
  secret: AUTH_SECRET,
  session: { strategy: 'jwt' },
  pages: { signIn: '/admin/login' },
  providers: [
    CredentialsProvider({
      name: 'Ateliê',
      credentials: { email: { label: 'Email', type: 'email' }, password: { label: 'Senha', type: 'password' } },
      async authorize(c, req) {
        if (!SENHA_VALIDA || !ADMIN_PASSWORD || !c?.email || !c.password) return null;
        const chave = 'login:' + ipDe(req?.headers);
        if (excedeuLimite(chave, TENTATIVAS, JANELA_MS)) {
          console.warn('[auth] login bloqueado por excesso de tentativas', chave);
          return null;
        }
        if (igual(c.email.trim().toLowerCase(), ADMIN_EMAIL) && igual(c.password, ADMIN_PASSWORD)) {
          limparLimite(chave);
          return { id: 'rafael', email: ADMIN_EMAIL, name: 'Rafael Cunha', role: 'FLORISTA' as Papel };
        }
        console.warn('[auth] tentativa de login recusada', chave);
        return null;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) token.role = (user as { role?: Papel }).role ?? 'CLIENTE';
      return token;
    },
    async session({ session, token }) {
      (session.user as { role?: Papel }).role = (token.role as Papel) ?? 'CLIENTE';
      return session;
    },
  },
};
