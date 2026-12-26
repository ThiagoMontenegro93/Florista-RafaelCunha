// Casamentos em igrejas da cidade do Rio de Janeiro: lista de igrejas, pacotes de cerimônia e cuidados.
// As igrejas são as mais procuradas para casamento na cidade. Não indicam parceria: cada paróquia
// tem regras próprias, e o ateliê confirma tudo com a secretaria antes de fechar o projeto.
import { SIMULADOR } from './servicos';

export type Regiao = 'Zona Sul' | 'Centro' | 'Tijuca e Alto da Boa Vista' | 'Barra';

export type Igreja = {
  slug: string;
  nome: string;
  bairro: string;
  /** vazio quando a região não está confirmada (aparece só em "Todas") */
  regiao?: Regiao;
  estilo: string;
  sugestao: string;
  flores: string[];
  paleta: string;
  /** Rafael é o florista oficial deste espaço */
  oficial?: boolean;
};

export const REGIOES: Regiao[] = ['Zona Sul', 'Centro', 'Tijuca e Alto da Boa Vista', 'Barra'];

export const IGREJAS: Igreja[] = [
  { slug: 'casa-e-capela-santa-ignez', nome: 'Casa e Capela Santa Ignêz', bairro: 'Rio de Janeiro', oficial: true, estilo: 'Capela intimista, onde Rafael é o florista oficial', sugestao: 'Arco branco na entrada, montado com escada, e arranjos baixos nos bancos para não tapar a vista do altar.', flores: ['rosa', 'lisianthus', 'eucalipto'], paleta: 'Branco puro' },
  { slug: 'nossa-senhora-do-brasil', nome: 'Igreja Nossa Senhora do Brasil', bairro: 'Urca', regiao: 'Zona Sul', estilo: 'Nave clara e alta, muito procurada para casamentos', sugestao: 'Arranjos altos de altar que acompanham a altura da nave, com verde e branco para conversar com a luz natural.', flores: ['rosa', 'hortensia-azul', 'eucalipto'], paleta: 'Branco puro' },
  { slug: 'santo-inacio', nome: 'Igreja de Santo Inácio', bairro: 'Botafogo', regiao: 'Zona Sul', estilo: 'Corredor longo e imponente', sugestao: 'Corredor marcado com arranjos de banco a cada duas fileiras e um par de arranjos grandes no altar.', flores: ['lirio-amarelo', 'rosa', 'eucalipto'], paleta: 'Rosa queimado' },
  { slug: 'nossa-senhora-da-paz', nome: 'Igreja Nossa Senhora da Paz', bairro: 'Ipanema', regiao: 'Zona Sul', estilo: 'Clássica, de frente para a praça', sugestao: 'Entrada com vasos altos dos dois lados da porta e flores brancas com toques de azul.', flores: ['hortensia-azul', 'rosa', 'lisianthus'], paleta: 'Amarelo+Azul assinatura' },
  { slug: 'santa-monica', nome: 'Paróquia Santa Mônica', bairro: 'Leblon', regiao: 'Zona Sul', estilo: 'Moderna e acolhedora', sugestao: 'Composição leve e orgânica, com folhagens soltas no altar e lisianthus nos bancos.', flores: ['lisianthus', 'eucalipto', 'rosa'], paleta: 'Branco puro' },
  { slug: 'santa-margarida-maria', nome: 'Igreja Santa Margarida Maria', bairro: 'Lagoa', regiao: 'Zona Sul', estilo: 'Arquitetura moderna, muita luz', sugestao: 'Arranjos assimétricos no altar e pétalas no corredor para a entrada da noiva.', flores: ['orquidea-roxa', 'rosa', 'eucalipto'], paleta: 'Roxo orquídea' },
  { slug: 'nossa-senhora-de-copacabana', nome: 'Igreja Nossa Senhora de Copacabana', bairro: 'Copacabana', regiao: 'Zona Sul', estilo: 'Tradicional, no coração do bairro', sugestao: 'Par de arranjos de altar e arranjos de banco com fita de cetim no tom do vestido das madrinhas.', flores: ['rosa', 'lisianthus', 'eucalipto'], paleta: 'Rosa queimado' },
  { slug: 'outeiro-da-gloria', nome: 'Igreja de Nossa Senhora da Glória do Outeiro', bairro: 'Glória', regiao: 'Centro', estilo: 'Barroca, pequena e no alto do morro', sugestao: 'Flores delicadas e baixas, que valorizam os azulejos e a talha sem competir com eles.', flores: ['rosa', 'lisianthus', 'hortensia-azul'], paleta: 'Branco puro' },
  { slug: 'candelaria', nome: 'Igreja da Candelária', bairro: 'Centro', regiao: 'Centro', estilo: 'Grandiosa, de mármore e pé-direito monumental', sugestao: 'Escala grande: arranjos altos de altar, arco no corredor e bancos marcados do começo ao fim.', flores: ['lirio-amarelo', 'orquidea-roxa', 'rosa'], paleta: 'Branco puro' },
  { slug: 'antiga-se', nome: 'Igreja de Nossa Senhora do Carmo da Antiga Sé', bairro: 'Centro', regiao: 'Centro', estilo: 'Histórica, com talha dourada', sugestao: 'Branco e verde com toques de dourado, que conversam com o ouro dos altares.', flores: ['rosa', 'eucalipto', 'lisianthus'], paleta: 'Branco puro' },
  { slug: 'sao-francisco-de-paula', nome: 'Igreja de São Francisco de Paula', bairro: 'Centro', regiao: 'Centro', estilo: 'Barroca, no Largo de São Francisco', sugestao: 'Arranjos clássicos e simétricos, com rosas e lírios em tons claros.', flores: ['rosa', 'lirio-amarelo', 'eucalipto'], paleta: 'Branco puro' },
  { slug: 'capela-mayrink', nome: 'Capela Mayrink', bairro: 'Alto da Boa Vista', regiao: 'Tijuca e Alto da Boa Vista', estilo: 'Capela pequena dentro da Floresta da Tijuca', sugestao: 'Estilo jardim: folhagens, flores do campo e madeira, para casar com a mata em volta.', flores: ['hortensia-azul', 'eucalipto', 'lisianthus'], paleta: 'Branco puro' },
  { slug: 'capuchinhos-tijuca', nome: 'Igreja dos Capuchinhos (São Sebastião)', bairro: 'Tijuca', regiao: 'Tijuca e Alto da Boa Vista', estilo: 'Tradicional da Tijuca, nave ampla', sugestao: 'Arranjos de banco em todo o corredor e um arco de flores no início da nave.', flores: ['rosa', 'hortensia-azul', 'eucalipto'], paleta: 'Rosa queimado' },
  { slug: 'santa-rita-barra', nome: 'Igreja de Santa Rita de Cássia', bairro: 'Barra da Tijuca', regiao: 'Barra', estilo: 'Igreja nova e espaçosa', sugestao: 'Projeto amplo e contemporâneo, com arranjos altos e a paleta amarela e azul da casa.', flores: ['lirio-amarelo', 'hortensia-azul', 'orquidea-roxa'], paleta: 'Amarelo+Azul assinatura' },
];

const igrejaBase = SIMULADOR.altar;

export const PACOTES_IGREJA = [
  { id: 'essencial', nome: 'Cerimônia Essencial', preco: igrejaBase + 10 * SIMULADOR.banco, itens: ['Par de arranjos de altar', '10 arranjos de banco', 'Visita técnica à igreja'], destaque: false },
  { id: 'classica', nome: 'Cerimônia Clássica', preco: igrejaBase + 16 * SIMULADOR.banco + SIMULADOR.arco, itens: ['Par de arranjos de altar', '16 arranjos de banco', 'Arco de entrada', 'Visita técnica à igreja'], destaque: true },
  { id: 'catedral', nome: 'Cerimônia Catedral', preco: igrejaBase + 24 * SIMULADOR.banco + SIMULADOR.arco + SIMULADOR.buque, itens: ['Par de arranjos de altar', '24 arranjos de banco', 'Arco de entrada', 'Buquê da noiva', 'Visita técnica à igreja'], destaque: false },
];

export const CUIDADOS_IGREJA = [
  'Cada paróquia tem regras próprias: horário de montagem, o que pode ficar no altar e se pétalas no chão são permitidas. Rafael confirma tudo com a secretaria antes de fechar o projeto.',
  'Nada de pregos, fita adesiva ou arame nos bancos: as peças são presas com fitas de cetim e suportes próprios do ateliê.',
  'Em igrejas com mais de um casamento no dia, a montagem é feita em até 1 hora e a retirada logo após a cerimônia.',
  'As flores da igreja podem seguir para a recepção. É só avisar: elas viram centros de mesa ou decoram a mesa do bolo.',
];

export const igrejaPorSlug = (slug: string) => IGREJAS.find((i) => i.slug === slug);
