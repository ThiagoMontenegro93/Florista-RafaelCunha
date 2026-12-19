// Separado de auth.ts porque o middleware roda no Edge Runtime, que não tem o módulo 'crypto' do Node.
// Mesmo segredo no middleware e no NextAuth. Em produção não há fallback: sem NEXTAUTH_SECRET o NextAuth recusa tudo.
export const AUTH_SECRET = process.env.NEXTAUTH_SECRET ?? (process.env.NODE_ENV === 'production' ? undefined : 'dev-secret-troque-em-producao');
