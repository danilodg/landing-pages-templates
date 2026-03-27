export type Language = 'pt' | 'en';

export type TipoNegocio = 'ecommerce' | 'servico' | 'portfolio' | 'startup' | 'restaurante' | 'profissional';

export type EstiloVisual = 'moderno' | 'classico' | 'minimalista' | 'vibrante' | 'corporativo' | 'criativo';

export type LayoutType = 'hero-centered' | 'hero-split' | 'hero-full' | 'grid' | 'sidebar';

export type CorPrimaria = 'blue' | 'green' | 'red' | 'purple' | 'orange' | 'teal' | 'pink' | 'indigo';

export interface ImagemUpload {
  id: string;
  file: File;
  preview: string;
  tipo: 'hero' | 'galeria' | 'depoimento' | 'produto' | 'logo' | 'banner';
}

export interface LandingConfig {
  tipoNegocio: TipoNegocio | null;
  estiloVisual: EstiloVisual | null;
  layout: LayoutType | null;
  corPrimaria: CorPrimaria;
  imagens: ImagemUpload[];
  titulo: string;
  subtitulo: string;
  descricao: string;
  ctaTexto: string;
}

export const CORES_PRIMARIAS: Record<CorPrimaria, string> = {
  blue: '#1976d2',
  green: '#2e7d32',
  red: '#d32f2f',
  purple: '#7b1fa2',
  orange: '#e65100',
  teal: '#00796b',
  pink: '#c2185b',
  indigo: '#303f9f',
};

export const TIPOS_NEGOCIO: { key: TipoNegocio; label: Record<Language, string>; icon: string; descricao: Record<Language, string> }[] = [
  { key: 'ecommerce', label: { pt: 'E-commerce', en: 'E-commerce' }, icon: '🛒', descricao: { pt: 'Loja virtual para vendas online', en: 'Online store focused on digital sales' } },
  { key: 'servico', label: { pt: 'Prestacao de Servicos', en: 'Services' }, icon: '🔧', descricao: { pt: 'Servicos profissionais e especializados', en: 'Professional and specialized services' } },
  { key: 'portfolio', label: { pt: 'Portfolio', en: 'Portfolio' }, icon: '🎨', descricao: { pt: 'Mostre trabalhos e projetos', en: 'Showcase work and selected projects' } },
  { key: 'startup', label: { pt: 'Startup', en: 'Startup' }, icon: '🚀', descricao: { pt: 'Tecnologia e inovacao', en: 'Technology and innovation products' } },
  { key: 'restaurante', label: { pt: 'Restaurante', en: 'Restaurant' }, icon: '🍽️', descricao: { pt: 'Restaurantes e delivery', en: 'Restaurant, menu and delivery flows' } },
  { key: 'profissional', label: { pt: 'Profissional Liberal', en: 'Independent Professional' }, icon: '👔', descricao: { pt: 'Advogados, medicos e consultores', en: 'Lawyers, doctors and consultants' } },
];

export const ESTILOS_VISUAIS: { key: EstiloVisual; label: Record<Language, string>; icon: string; descricao: Record<Language, string> }[] = [
  { key: 'moderno', label: { pt: 'Moderno', en: 'Modern' }, icon: '✨', descricao: { pt: 'Design atual e limpo', en: 'Current and clean design' } },
  { key: 'classico', label: { pt: 'Classico', en: 'Classic' }, icon: '🏛️', descricao: { pt: 'Elegancia atemporal', en: 'Timeless elegance' } },
  { key: 'minimalista', label: { pt: 'Minimalista', en: 'Minimal' }, icon: '◻️', descricao: { pt: 'Menos e mais', en: 'Less is more' } },
  { key: 'vibrante', label: { pt: 'Vibrante', en: 'Vibrant' }, icon: '🌈', descricao: { pt: 'Cores vivas e dinamicas', en: 'Vivid and dynamic colors' } },
  { key: 'corporativo', label: { pt: 'Corporativo', en: 'Corporate' }, icon: '🏢', descricao: { pt: 'Profissional e confiavel', en: 'Professional and trustworthy' } },
  { key: 'criativo', label: { pt: 'Criativo', en: 'Creative' }, icon: '💡', descricao: { pt: 'Unico e memoravel', en: 'Distinct and memorable' } },
];

export const LAYOUTS: { key: LayoutType; label: Record<Language, string>; icon: string; descricao: Record<Language, string> }[] = [
  { key: 'hero-centered', label: { pt: 'Hero Centralizado', en: 'Centered Hero' }, icon: '⬛', descricao: { pt: 'Conteudo centralizado com imagem de fundo', en: 'Centered content with background image' } },
  { key: 'hero-split', label: { pt: 'Hero Dividido', en: 'Split Hero' }, icon: '⬜', descricao: { pt: 'Texto de um lado, imagem do outro', en: 'Text on one side, image on the other' } },
  { key: 'hero-full', label: { pt: 'Hero Fullscreen', en: 'Fullscreen Hero' }, icon: '📱', descricao: { pt: 'Tela cheia com banner', en: 'Full-screen layout with banner' } },
  { key: 'grid', label: { pt: 'Grade', en: 'Grid' }, icon: '⊞', descricao: { pt: 'Layout em grid para produtos', en: 'Grid-based layout for products' } },
  { key: 'sidebar', label: { pt: 'Sidebar', en: 'Sidebar' }, icon: '📋', descricao: { pt: 'Menu lateral com conteudo', en: 'Side navigation with content area' } },
];
