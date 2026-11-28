/** Recriado a cada navegação: cada página entra com um leve fade, sem piscar o cabeçalho. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="entrar-pagina">{children}</div>;
}
