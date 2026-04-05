import React, { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardMedia,
  Dialog,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CloseIcon from '@mui/icons-material/Close';
import { Button as AuralithButton, Input as AuralithInput, SectionLabel, Tag, Textarea as AuralithTextarea } from 'auralith-ui';

import { useLandingBuilder } from './LandingBuilderContext';
import type { EstiloVisual, ImagemUpload, LayoutType, TipoNegocio } from './types';
import {
  getDialogPaperSx,
  getGlassCardSx,
  getGlassPanelSx,
  getMutedTextSx,
  getPrimaryAccent,
  getSectionTitleSx,
  getThemePalette,
} from './visualIdentity';

interface ServiceCard {
  category: string;
  title: string;
  description: string;
  highlights: string[];
}

interface ProjectCard {
  id: number;
  type: string;
  title: string;
  summary: string;
  details: string;
  technologies: string[];
}

interface RecommendationCard {
  name: string;
  role: string;
  company: string;
  quote: string;
}

interface BusinessPreset {
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  cta: string;
  image: string;
  metrics: string[];
  services: ServiceCard[];
  projects: ProjectCard[];
  recommendations: RecommendationCard[];
  contactFocus: string[];
  footerLabel: string;
}

interface StylePreset {
  heroLabel: string;
  supportTags: string[];
  fontFamily: string;
  bodyFontFamily: string;
  radius: number;
  imageRadius: number;
  sectionSpacing: number;
  cardPadding: number;
  titleWeight: number;
  titleTracking: string;
  lineStyle: 'solid' | 'dashed';
  glowOpacity: number;
  chipOpacity: number;
  cardGradient: string;
}

const businessPresets: Record<Exclude<TipoNegocio, null>, BusinessPreset> = {
  ecommerce: {
    heroTitle: 'Estruture sua vitrine digital para vender com mais impacto',
    heroSubtitle: 'Oferta, colecao e conversao em uma landing com presenca premium.',
    heroDescription: 'A estrutura destaca produtos, beneficios e provas de confianca sem cair em visual generico de loja pronta.',
    cta: 'Comprar agora',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&h=900&fit=crop',
    metrics: ['Checkout simplificado', 'Campanhas sazonais', 'Oferta em destaque'],
    services: [
      { category: 'Conversao', title: 'Vitrine orientada a acao', description: 'Hero, colecoes e blocos de prova para guiar a decisao de compra.', highlights: ['Oferta clara', 'Escaneavel', 'CTA recorrente'] },
      { category: 'Comercial', title: 'Secoes para campanhas', description: 'Espacos para lancamentos, categorias especiais e promocoes.', highlights: ['Sazonal', 'Bundles', 'Cross-sell'] },
      { category: 'Experiencia', title: 'Mobile sem friccao', description: 'Leitura leve e componentes pensados para navegacao rapida.', highlights: ['Mobile-first', 'Scroll limpo', 'Mais clareza'] },
    ],
    projects: [
      { id: 1, type: 'Colecao', title: 'Hero de lancamento', summary: 'Bloco principal para destacar produto e urgencia.', details: 'Ideal para colecoes novas, campanhas e produtos com forte apelo visual.', technologies: ['Hero', 'Oferta', 'CTA'] },
      { id: 2, type: 'Catalogo', title: 'Grade de produtos', summary: 'Cards com ritmo visual para produtos e categorias.', details: 'A estrutura facilita leitura rapida sem perder atmosfera premium.', technologies: ['Grid', 'Cards', 'Responsivo'] },
      { id: 3, type: 'Checkout', title: 'Fechamento otimizado', summary: 'Secoes para garantir clareza antes da compra.', details: 'Prova social, beneficios e CTA ficam alinhados para reduzir atrito.', technologies: ['Conversao', 'Prova', 'Checkout'] },
    ],
    recommendations: [
      { name: 'Marina Costa', role: 'E-commerce Manager', company: 'Nova Store', quote: 'A pagina ficou com mais valor percebido e muito mais clara para vender.' },
      { name: 'Rafael Mendes', role: 'Founder', company: 'Box Commerce', quote: 'O visual premium elevou a percepcao do produto logo no hero.' },
      { name: 'Livia Ramos', role: 'Marketing Lead', company: 'Atelie One', quote: 'A estrutura ajudou a organizar promocoes e colecoes sem poluir.' },
    ],
    contactFocus: ['WhatsApp comercial', 'Apoio para campanhas', 'Suporte para criativos'],
    footerLabel: 'Pronto para escalar sua vitrine digital',
  },
  servico: {
    heroTitle: 'Apresente seu servico com mais autoridade e clareza',
    heroSubtitle: 'Comunicacao premium para captar contatos qualificados.',
    heroDescription: 'A landing organiza proposta, processo e prova social para negocios que dependem de confianca e boa apresentacao.',
    cta: 'Solicitar proposta',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&h=900&fit=crop',
    metrics: ['Autoridade visual', 'Fluxo de contato', 'Oferta bem definida'],
    services: [
      { category: 'Posicionamento', title: 'Hero de autoridade', description: 'Abertura forte para explicar valor, metodo e especialidade.', highlights: ['Mais confianca', 'Tom premium', 'Hierarquia forte'] },
      { category: 'Processo', title: 'Secoes explicativas', description: 'Blocos para mostrar etapas, diferenciais e resultado esperado.', highlights: ['Metodo', 'Beneficios', 'Escopo'] },
      { category: 'Contato', title: 'Captura sem excesso', description: 'Formulario e CTA com menos friccao e mais objetividade.', highlights: ['Lead qualificado', 'CTA claro', 'Conversao'] },
    ],
    projects: [
      { id: 1, type: 'Landing', title: 'Pagina institucional forte', summary: 'Estrutura para apresentar proposta e gerar contato.', details: 'Boa para consultorias, servicos B2B e prestadores especializados.', technologies: ['Autoridade', 'CTA', 'Contato'] },
      { id: 2, type: 'Fluxo', title: 'Processo em destaque', summary: 'Secoes para explicar como o servico funciona.', details: 'Ajuda a reduzir duvidas e aumentar confianca antes do contato.', technologies: ['Metodo', 'FAQ', 'Prova'] },
      { id: 3, type: 'Conversao', title: 'Fechamento consultivo', summary: 'Final da pagina com argumentos e canal direto.', details: 'Ideal para servicos de ticket medio e alto.', technologies: ['Lead', 'Formulario', 'Fechamento'] },
    ],
    recommendations: [
      { name: 'Camila Rocha', role: 'Project Manager', company: 'Nova Stack', quote: 'A oferta ficou muito mais clara e profissional no resultado final.' },
      { name: 'Daniel Pires', role: 'Consultor', company: 'Pires Advisory', quote: 'O hero transmite autoridade sem parecer frio ou generico.' },
      { name: 'Renata Lima', role: 'CMO', company: 'Focus Hub', quote: 'Os blocos de servico ajudam muito a explicar valor com rapidez.' },
    ],
    contactFocus: ['Reuniao de alinhamento', 'Escopo inicial', 'Proposta comercial'],
    footerLabel: 'Vamos transformar sua ideia em uma entrega clara',
  },
  portfolio: {
    heroTitle: 'Mostre seus trabalhos com atmosfera autoral e tecnologica',
    heroSubtitle: 'Portfolio para destacar repertorio, processo e impacto.',
    heroDescription: 'A composicao valoriza cases, narrativa visual e uma leitura mais editorial para diferenciar sua apresentacao.',
    cta: 'Ver projetos',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1400&h=900&fit=crop',
    metrics: ['Cases em destaque', 'Tom autoral', 'Contato direto'],
    services: [
      { category: 'Apresentacao', title: 'Hero com identidade', description: 'Abertura pensada para valorizar assinatura visual e posicionamento.', highlights: ['Assinatura', 'Autoral', 'Impacto'] },
      { category: 'Cases', title: 'Projetos com contexto', description: 'Cards e modais para explicar desafio, stack e resultado.', highlights: ['Case completo', 'Detalhes', 'Stack'] },
      { category: 'Fechamento', title: 'Contato com personalidade', description: 'Secao final menos engessada para conversa e novos trabalhos.', highlights: ['Networking', 'Leads', 'Parcerias'] },
    ],
    projects: [
      { id: 1, type: 'Case', title: 'Projeto editorial', summary: 'Bloco para mostrar contexto, visual e resultado.', details: 'Funciona bem para estudios, criativos e portfolios tecnicos.', technologies: ['Case', 'Storytelling', 'UX'] },
      { id: 2, type: 'Stack', title: 'Detalhamento tecnico', summary: 'Espaco para tecnologias e highlights.', details: 'A stack aparece como parte da narrativa e nao como enfeite.', technologies: ['React', 'TypeScript', 'API'] },
      { id: 3, type: 'Contato', title: 'Convite para novos projetos', summary: 'Fechamento mais humano e direto.', details: 'Mantem a coerencia visual ate o ultimo scroll.', technologies: ['CTA', 'Contato', 'Branding'] },
    ],
    recommendations: [
      { name: 'Mariana Costa', role: 'Product Designer', company: 'Studio Norte', quote: 'O resultado ficou muito mais autoral e com cara de portfolio premium.' },
      { name: 'Igor Sales', role: 'Creative Lead', company: 'Northside', quote: 'Os projetos ganharam mais contexto e presenca no layout.' },
      { name: 'Julia Prado', role: 'Founder', company: 'Atomo', quote: 'Deixou de parecer template e passou a parecer apresentacao propria.' },
    ],
    contactFocus: ['Projetos autorais', 'Parcerias criativas', 'Novos cases'],
    footerLabel: 'Vamos criar algo com mais presenca visual',
  },
  startup: {
    heroTitle: 'Apresente seu produto digital com cara de sistema pronto',
    heroSubtitle: 'Linguagem visual premium para saas, app ou plataforma.',
    heroDescription: 'O preview combina atmosfera tech, blocos glass e narrativa de produto para aumentar percepcao de maturidade.',
    cta: 'Agendar demo',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1400&h=900&fit=crop',
    metrics: ['Pitch visual', 'Produto em foco', 'Clima de software'],
    services: [
      { category: 'Produto', title: 'Hero de plataforma', description: 'Abertura para explicar visao, modulo principal e promessa.', highlights: ['Produto', 'SaaS', 'Clareza'] },
      { category: 'Tecnologia', title: 'Secoes com clima tech', description: 'Mais profundidade visual para passar sensacao de sistema bem acabado.', highlights: ['Tech', 'Glow', 'Glass'] },
      { category: 'Growth', title: 'Captação para demo', description: 'CTA e formulario preparados para conversao comercial.', highlights: ['Leads', 'Demo', 'Pipeline'] },
    ],
    projects: [
      { id: 1, type: 'SaaS', title: 'Hero para produto', summary: 'Visual forte para explicar proposta de valor.', details: 'Perfeito para plataforma, app web ou produto B2B.', technologies: ['SaaS', 'UI', 'Pitch'] },
      { id: 2, type: 'Modulo', title: 'Blocos de beneficios', summary: 'Secoes para comunicar ganho operacional e diferencial.', details: 'Os cards ajudam a organizar recursos e funcionalidades.', technologies: ['Feature', 'Module', 'Growth'] },
      { id: 3, type: 'Go-to-market', title: 'Conversao para demo', summary: 'Fluxo desenhado para qualificar e captar interesse.', details: 'Fecha a pagina com objetivo comercial bem definido.', technologies: ['Leads', 'Demo', 'CRM'] },
    ],
    recommendations: [
      { name: 'Rafael Mendes', role: 'Founder', company: 'LeadOps', quote: 'Passa sensacao de produto muito mais maduro logo de cara.' },
      { name: 'Bruna Teles', role: 'Product Marketing', company: 'Flowstack', quote: 'A narrativa visual ajuda demais a explicar uma plataforma complexa.' },
      { name: 'Leo Matos', role: 'CTO', company: 'Orbit Labs', quote: 'O preview ficou com a cara de software premium, nao de template.' },
    ],
    contactFocus: ['Demo comercial', 'Pitch de produto', 'Onboarding inicial'],
    footerLabel: 'Mostre sua startup com mais maturidade visual',
  },
  restaurante: {
    heroTitle: 'Transforme sua pagina em uma experiencia mais convidativa',
    heroSubtitle: 'Ambiente, cardapio e reserva em uma apresentacao premium.',
    heroDescription: 'A estrutura usa imagem forte, ritmo visual e CTA rapido para aumentar desejo e facilitar a reserva.',
    cta: 'Reservar mesa',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&h=900&fit=crop',
    metrics: ['Imagem principal forte', 'Menu em destaque', 'Reserva rapida'],
    services: [
      { category: 'Experiencia', title: 'Hero visual', description: 'Abertura para mostrar ambiente, prato e proposta do local.', highlights: ['Ambiente', 'Imagem', 'Desejo'] },
      { category: 'Oferta', title: 'Menu com presenca', description: 'Blocos para pratos, diferenciais e selecoes especiais.', highlights: ['Cardapio', 'Destaques', 'Storytelling'] },
      { category: 'Reserva', title: 'Contato sem friccao', description: 'CTA rapido para WhatsApp, reservas ou delivery.', highlights: ['WhatsApp', 'Mesa', 'Conversao'] },
    ],
    projects: [
      { id: 1, type: 'Hero', title: 'Abertura de impacto', summary: 'Visual forte para valorizar clima e gastronomia.', details: 'Ajuda a construir sensacao premium antes mesmo do menu.', technologies: ['Hero', 'Imagem', 'CTA'] },
      { id: 2, type: 'Menu', title: 'Secao de destaques', summary: 'Cards para pratos, combos e experiencias.', details: 'A estrutura pode servir tanto para restaurante quanto delivery.', technologies: ['Menu', 'Cards', 'Oferta'] },
      { id: 3, type: 'Reserva', title: 'Fechamento rapido', summary: 'Fluxo simples para reservar ou entrar em contato.', details: 'Ideal para reduzir atrito e converter interesse em visita.', technologies: ['Reserva', 'Contato', 'Mobile'] },
    ],
    recommendations: [
      { name: 'Aline Porto', role: 'Gestora', company: 'Casa Brasa', quote: 'A pagina ficou mais elegante e muito mais convidativa.' },
      { name: 'Vinicius Amorim', role: 'Chef Executivo', company: 'Mare', quote: 'As imagens ganharam mais peso e o CTA ficou muito mais claro.' },
      { name: 'Tais Fernandes', role: 'Marketing', company: 'Bistro 81', quote: 'A apresentacao ficou mais premium sem perder simplicidade.' },
    ],
    contactFocus: ['Reserva de mesa', 'Eventos', 'Delivery e pedidos'],
    footerLabel: 'Leve mais atmosfera e desejo para sua pagina',
  },
  profissional: {
    heroTitle: 'Construa uma presenca digital confiavel para seu atendimento',
    heroSubtitle: 'Estrutura premium para especialistas, consultores e profissionais liberais.',
    heroDescription: 'O resultado organiza proposta, credibilidade e contato em uma pagina elegante, legivel e pronta para captar interesse.',
    cta: 'Entrar em contato',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1400&h=900&fit=crop',
    metrics: ['Credibilidade', 'Contato direto', 'Leitura clara'],
    services: [
      { category: 'Autoridade', title: 'Proposta profissional', description: 'Hero e secoes para apresentar area de atuacao, metodo e diferencial.', highlights: ['Especialidade', 'Confianca', 'Clareza'] },
      { category: 'Relacionamento', title: 'Contato mais humano', description: 'Fechamento pensado para conversa inicial e proximidade.', highlights: ['Agenda', 'Mensagem', 'Relacionamento'] },
      { category: 'Marca pessoal', title: 'Visual refinado', description: 'Estetica premium sem perder seriedade e legibilidade.', highlights: ['Elegante', 'Limpo', 'Responsivo'] },
    ],
    projects: [
      { id: 1, type: 'Presenca', title: 'Hero de credibilidade', summary: 'Abertura para consolidar imagem e proposta.', details: 'Ideal para medicos, advogados, consultores e especialistas.', technologies: ['Autoridade', 'Imagem', 'CTA'] },
      { id: 2, type: 'Servico', title: 'Blocos de atendimento', summary: 'Secoes que explicam servicos e areas de atuacao.', details: 'Organiza o conteudo sem sobrecarregar a pagina.', technologies: ['Servico', 'Hierarquia', 'UX'] },
      { id: 3, type: 'Contato', title: 'Formulario leve', summary: 'Fechamento preparado para conversas iniciais.', details: 'Funciona bem para agenda, consulta ou avaliacao.', technologies: ['Agenda', 'Contato', 'Lead'] },
    ],
    recommendations: [
      { name: 'Paula Nogueira', role: 'Advogada', company: 'Nogueira Legal', quote: 'A estrutura ficou muito mais confiavel e profissional.' },
      { name: 'Dr. Felipe Monteiro', role: 'Medico', company: 'Clinica Prisma', quote: 'A pagina transmite seriedade sem ficar fria demais.' },
      { name: 'Helena Duarte', role: 'Consultora', company: 'HD Advisory', quote: 'Deixa a proposta muito mais clara e elegante.' },
    ],
    contactFocus: ['Agendamento inicial', 'Avaliacao do caso', 'Atendimento consultivo'],
    footerLabel: 'Vamos apresentar seu trabalho com mais confianca',
  },
};

const genericPreset: BusinessPreset = {
  heroTitle: 'Construa uma landing page com a mesma linguagem premium do sistema',
  heroSubtitle: 'Atmosfera tecnologica, superficies glass e narrativa clara.',
  heroDescription: 'O preview organiza conteudo, acentos visuais e secoes principais para gerar algo mais personalizado a cada escolha.',
  cta: 'Comecar agora',
  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1400&h=900&fit=crop',
  metrics: ['Tema customizado', 'Secoes responsivas', 'Mais identidade'],
  services: [
    { category: 'Estrutura', title: 'Secoes com respiro', description: 'Composicao pensada para leitura clara e impacto visual.', highlights: ['Editorial', 'Premium', 'Responsivo'] },
    { category: 'Visual', title: 'Glass e gradiente', description: 'Paleta, glows e superfícies conectadas ao sistema original.', highlights: ['Glass', 'Glow', 'Grid'] },
    { category: 'Conversao', title: 'CTA em evidencia', description: 'Botoes, cards e fechamento priorizam a principal acao da pagina.', highlights: ['CTA', 'Fluxo', 'Hierarquia'] },
  ],
  projects: [
    { id: 1, type: 'Landing', title: 'Pagina principal', summary: 'Estrutura orientada a oferta, narrativa e contato.', details: 'Serve como base para negocios, profissionais e produtos digitais.', technologies: ['Hero', 'Cards', 'CTA'] },
    { id: 2, type: 'Preview', title: 'Blocos customizados', summary: 'O preview responde a layout, estilo e cor selecionados.', details: 'As secoes mudam para mostrar como a estrutura final pode se adaptar.', technologies: ['Layout', 'Estilo', 'Tema'] },
    { id: 3, type: 'Contato', title: 'Fechamento funcional', summary: 'Formulario e CTA com visual coerente ao restante da pagina.', details: 'Mantem a mesma atmosfera do primeiro ao ultimo bloco.', technologies: ['Contato', 'Lead', 'Conversao'] },
  ],
  recommendations: [
    { name: 'Mariana Costa', role: 'Product Designer', company: 'Studio Norte', quote: 'A apresentacao ficou muito mais solida e com cara de produto premium.' },
    { name: 'Rafael Mendes', role: 'Founder', company: 'LeadOps', quote: 'O layout transmite clareza e valor logo no primeiro scroll.' },
    { name: 'Camila Rocha', role: 'Project Manager', company: 'Nova Stack', quote: 'A identidade visual ajuda bastante a diferenciar do visual comum de template.' },
  ],
  contactFocus: ['Descoberta inicial', 'Objetivo da pagina', 'Canal de contato'],
  footerLabel: 'Pronto para transformar a landing em algo mais autoral',
};

const stylePresets: Record<EstiloVisual, StylePreset> = {
  moderno: {
    heroLabel: 'Sistema visual aplicado',
    supportTags: ['Glassmorphism equilibrado', 'Grid tecnico', 'CTA premium'],
    fontFamily: 'Space Grotesk, Trebuchet MS, sans-serif',
    bodyFontFamily: 'Outfit, Segoe UI, sans-serif',
    radius: 28,
    imageRadius: 22,
    sectionSpacing: 10,
    cardPadding: 3,
    titleWeight: 700,
    titleTracking: '-0.04em',
    lineStyle: 'solid',
    glowOpacity: 0.22,
    chipOpacity: 1,
    cardGradient: 'linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.012))',
  },
  classico: {
    heroLabel: 'Direcao mais classica',
    supportTags: ['Hierarquia forte', 'Tom sobrio', 'Mais confianca'],
    fontFamily: 'Outfit, Segoe UI, sans-serif',
    bodyFontFamily: 'Outfit, Segoe UI, sans-serif',
    radius: 22,
    imageRadius: 18,
    sectionSpacing: 9,
    cardPadding: 3,
    titleWeight: 600,
    titleTracking: '-0.02em',
    lineStyle: 'solid',
    glowOpacity: 0.12,
    chipOpacity: 0.9,
    cardGradient: 'linear-gradient(180deg, rgba(255,255,255,0.028), rgba(255,255,255,0.01))',
  },
  minimalista: {
    heroLabel: 'Direcao minimalista',
    supportTags: ['Menos ruido', 'Mais respiro', 'Conteudo em foco'],
    fontFamily: 'Outfit, Segoe UI, sans-serif',
    bodyFontFamily: 'Outfit, Segoe UI, sans-serif',
    radius: 18,
    imageRadius: 16,
    sectionSpacing: 12,
    cardPadding: 2.5,
    titleWeight: 600,
    titleTracking: '-0.02em',
    lineStyle: 'solid',
    glowOpacity: 0.08,
    chipOpacity: 0.84,
    cardGradient: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.006))',
  },
  vibrante: {
    heroLabel: 'Direcao vibrante',
    supportTags: ['Mais contraste', 'Acentos fortes', 'Energia visual'],
    fontFamily: 'Space Grotesk, Trebuchet MS, sans-serif',
    bodyFontFamily: 'Outfit, Segoe UI, sans-serif',
    radius: 30,
    imageRadius: 24,
    sectionSpacing: 10,
    cardPadding: 3.25,
    titleWeight: 700,
    titleTracking: '-0.05em',
    lineStyle: 'dashed',
    glowOpacity: 0.3,
    chipOpacity: 1,
    cardGradient: 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.016))',
  },
  corporativo: {
    heroLabel: 'Direcao corporativa',
    supportTags: ['Tom profissional', 'Mais objetividade', 'Apresentacao institucional'],
    fontFamily: 'Space Grotesk, Trebuchet MS, sans-serif',
    bodyFontFamily: 'Outfit, Segoe UI, sans-serif',
    radius: 20,
    imageRadius: 18,
    sectionSpacing: 8,
    cardPadding: 2.75,
    titleWeight: 600,
    titleTracking: '-0.02em',
    lineStyle: 'solid',
    glowOpacity: 0.1,
    chipOpacity: 0.88,
    cardGradient: 'linear-gradient(180deg, rgba(255,255,255,0.024), rgba(255,255,255,0.01))',
  },
  criativo: {
    heroLabel: 'Direcao criativa',
    supportTags: ['Mais personalidade', 'Ritmo visual', 'Presenca autoral'],
    fontFamily: 'Space Grotesk, Trebuchet MS, sans-serif',
    bodyFontFamily: 'Outfit, Segoe UI, sans-serif',
    radius: 34,
    imageRadius: 28,
    sectionSpacing: 11,
    cardPadding: 3.25,
    titleWeight: 700,
    titleTracking: '-0.045em',
    lineStyle: 'dashed',
    glowOpacity: 0.26,
    chipOpacity: 1,
    cardGradient: 'linear-gradient(180deg, rgba(255,255,255,0.036), rgba(255,255,255,0.014))',
  },
};

const getHeroImage = (images: ImagemUpload[], fallback: string) => images.find((image) => image.tipo === 'hero')?.preview ?? fallback;
const getLogoImage = (images: ImagemUpload[]) => images.find((image) => image.tipo === 'logo')?.preview;
const getGalleryImages = (images: ImagemUpload[]) => images.filter((image) => image.tipo === 'galeria').slice(0, 6);
const getProductImages = (images: ImagemUpload[]) => images.filter((image) => image.tipo === 'produto');

const LandingPreview: React.FC = () => {
  const { config, darkMode, language } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);
  const accent = getPrimaryAccent(config.corPrimaria);
  const businessPreset = config.tipoNegocio ? businessPresets[config.tipoNegocio] : genericPreset;
  const stylePreset = config.estiloVisual ? stylePresets[config.estiloVisual] : stylePresets.moderno;
  const layoutMode: LayoutType = config.layout ?? 'hero-split';

  const heroImage = getHeroImage(config.imagens, businessPreset.image);
  const logoImage = getLogoImage(config.imagens);
  const galleryImages = getGalleryImages(config.imagens);
  const productImages = getProductImages(config.imagens);
  const [selectedProject, setSelectedProject] = useState<(ProjectCard & { image: string }) | null>(null);

  const title = config.titulo || businessPreset.heroTitle;
  const subtitle = config.subtitulo || businessPreset.heroSubtitle;
  const description = config.descricao || businessPreset.heroDescription;
  const cta = config.ctaTexto || businessPreset.cta;

  const sectionTitleSx = {
    ...getSectionTitleSx(palette),
    fontFamily: stylePreset.fontFamily,
    fontWeight: stylePreset.titleWeight,
    letterSpacing: stylePreset.titleTracking,
  };

  const bodyTextSx = {
    ...getMutedTextSx(palette),
    fontFamily: stylePreset.bodyFontFamily,
  };

  const surfaceSx = {
    borderRadius: `${stylePreset.radius}px`,
  };

  const cardSx = {
    ...getGlassCardSx(darkMode, false, config.corPrimaria),
    borderRadius: `${stylePreset.radius}px`,
  };

  const supportTags = useMemo(
    () => [...businessPreset.metrics, ...stylePreset.supportTags].slice(0, 4),
    [businessPreset.metrics, stylePreset.supportTags],
  );

  const projectCards = useMemo(
    () =>
      businessPreset.projects.map((project, index) => ({
        ...project,
        summary: `${project.summary} ${businessPreset.metrics[index % businessPreset.metrics.length]}.`,
        details: `${project.details} O estilo ${config.estiloVisual ?? 'moderno'} altera tipografia, borda e ritmo visual; o layout ${layoutMode} reorganiza a hierarquia principal da pagina.`,
      })),
    [businessPreset.metrics, businessPreset.projects, config.estiloVisual, layoutMode],
  );

  const showRail = layoutMode === 'sidebar';
  const centeredHero = layoutMode === 'hero-centered';
  const fullHero = layoutMode === 'hero-full';
  const gridLayout = layoutMode === 'grid';
  const contentWidth = centeredHero ? 12 : fullHero ? 8 : 7;

  const railItems = ['Sobre', 'Servicos', 'Projetos', 'Reviews', 'Contato'];

  const heroTextBlock = (
    <Box sx={{ textAlign: centeredHero ? 'center' : 'left' }}>
      <Box sx={{ display: 'flex', justifyContent: centeredHero ? 'center' : 'flex-start' }}>
        <SectionLabel>{stylePreset.heroLabel}</SectionLabel>
      </Box>
      <Typography variant="h1" sx={{ ...sectionTitleSx, mt: 2, fontSize: { xs: centeredHero ? '2.6rem' : '2.8rem', md: fullHero ? '5.2rem' : '4.7rem' }, mx: centeredHero ? 'auto' : 0, maxWidth: centeredHero ? 860 : 760 }}>
        {title}
      </Typography>
      <Typography variant="h5" sx={{ mt: 1.5, color: palette.textMain, fontFamily: stylePreset.bodyFontFamily, maxWidth: 720, mx: centeredHero ? 'auto' : 0 }}>
        {subtitle}
      </Typography>
      <Typography variant="body1" sx={{ ...bodyTextSx, mt: 2.5, maxWidth: 660, mx: centeredHero ? 'auto' : 0 }}>
        {description}
      </Typography>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4, justifyContent: centeredHero ? 'center' : 'flex-start' }}>
        <AuralithButton type="button">
          {cta}
          <ArrowForwardIcon fontSize="small" />
        </AuralithButton>
        <AuralithButton type="button" variant="secondary">
          {config.tipoNegocio === 'startup' ? 'Ver produto' : 'Falar comigo'}
        </AuralithButton>
      </Stack>

      <Stack direction="row" spacing={1.25} flexWrap="wrap" sx={{ mt: 4, justifyContent: centeredHero ? 'center' : 'flex-start' }}>
        {supportTags.map((item) => (
          <Box key={item} sx={{ opacity: stylePreset.chipOpacity }}>
            <Tag className="border-white/30 bg-white/10">{item}</Tag>
          </Box>
        ))}
      </Stack>
    </Box>
  );

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ maxWidth: 1180, mx: 'auto' }}>
        <Box sx={{ ...getGlassPanelSx(darkMode, false, config.corPrimaria), borderRadius: `${stylePreset.radius}px`, p: { xs: 2, md: 3 }, mb: 3 }}>
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 2.5, alignItems: 'flex-start' }}>
            {showRail ? (
              <Box sx={{ width: 92, display: 'flex', flexDirection: 'column', gap: 1.5, pt: 1 }}>
                <Box sx={{ height: 64, borderRadius: '24px', border: `1px solid ${palette.navBorder}`, backgroundColor: palette.navBg, display: 'grid', placeItems: 'center', boxShadow: '0 20px 48px rgba(0,0,0,0.18)' }}>
                  <Box sx={{ width: 42, height: 42, borderRadius: '14px', background: accent.gradient, boxShadow: `0 0 22px ${palette.accentShadow}` }} />
                </Box>
                {railItems.map((item, index) => (
                  <Box
                    key={item}
                    sx={{
                      height: 56,
                      borderRadius: '20px',
                      border: `1px solid ${palette.navBorder}`,
                      background: index === 0 ? accent.gradient : palette.navBg,
                      color: index === 0 ? '#fff' : palette.textMain,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      backdropFilter: 'blur(22px)',
                    }}
                  >
                    {item.slice(0, 3)}
                  </Box>
                ))}
              </Box>
            ) : null}

            <Box sx={{ flex: 1 }}>
              <Box
                sx={{
                  ...getGlassPanelSx(darkMode),
                  ...surfaceSx,
                  p: { xs: 3, md: 5 },
                  overflow: 'hidden',
                  position: 'relative',
                  background: fullHero
                    ? `linear-gradient(180deg, rgba(5,9,22,0.5), rgba(5,9,22,0.84)), url(${heroImage}) center/cover`
                    : 'transparent',
                }}
              >
                {fullHero ? <Box sx={{ position: 'absolute', inset: 0, opacity: stylePreset.glowOpacity, background: `radial-gradient(circle at 18% 22%, ${accent.soft}88, transparent 24%), radial-gradient(circle at 82% 30%, ${accent.solid}55, transparent 22%)` }} /> : null}
                <Grid container spacing={4} alignItems="center" justifyContent={centeredHero ? 'center' : 'space-between'}>
                  <Grid size={{ xs: 12, lg: contentWidth }}>{heroTextBlock}</Grid>

                  {!centeredHero && !fullHero ? (
                    <Grid size={{ xs: 12, lg: 5 }}>
                      <Box sx={{ position: 'relative', minHeight: gridLayout ? 380 : 480, display: { xs: 'none', lg: 'block' } }}>
                        {[
                          { top: gridLayout ? 18 : 56, left: gridLayout ? 0 : -18, width: gridLayout ? '47%' : '58%' },
                          { top: 0, right: 0, width: gridLayout ? '47%' : '70%' },
                          { top: gridLayout ? 196 : 232, left: gridLayout ? '26%' : '10%', width: gridLayout ? '47%' : '70%' },
                        ].map((card, index) => (
                          <Box
                            key={index}
                            sx={{
                              ...cardSx,
                              position: 'absolute',
                              top: card.top,
                              left: card.left,
                              right: card.right,
                              width: card.width,
                              p: 2.25,
                            }}
                          >
                            <Box sx={{ height: 10, width: '34%', borderRadius: 999, backgroundColor: accent.solid, mb: 2, opacity: 0.6 }} />
                            <Box
                              sx={{
                                height: index === 1 ? 112 : 84,
                                borderRadius: `${stylePreset.imageRadius}px`,
                                border: `1px ${stylePreset.lineStyle} ${palette.cardBorder}`,
                                background:
                                  index === 1
                                    ? `linear-gradient(180deg, rgba(18,29,76,0.18), rgba(8,14,37,0.14)), url(${heroImage}) center/cover`
                                    : `linear-gradient(180deg, ${accent.soft}16, rgba(255,255,255,0.03))`,
                              }}
                            />
                          </Box>
                        ))}
                      </Box>
                    </Grid>
                  ) : null}
                </Grid>
              </Box>

              <Box sx={{ mt: stylePreset.sectionSpacing }}>
                <Box sx={{ mb: 3.5, maxWidth: 760 }}>
                  <SectionLabel>{language === 'pt' ? 'Servicos' : 'Services'}</SectionLabel>
                  <Typography variant="h2" sx={{ ...sectionTitleSx, mt: 2 }}>
                    {config.tipoNegocio ? `O conteudo muda para ${config.tipoNegocio}.` : 'Solucoes que respondem ao seu contexto.'}
                  </Typography>
                </Box>

                <Grid container spacing={4}>
                  {businessPreset.services.map((service) => (
                    <Grid key={service.title} size={{ xs: 12, lg: gridLayout ? 6 : 4 }} sx={{ display: 'flex' }}>
                      <Card sx={{ ...cardSx, p: stylePreset.cardPadding, display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <SectionLabel>{service.category}</SectionLabel>
                        <Typography variant="h5" sx={{ color: palette.textMain, mt: 2, fontFamily: stylePreset.fontFamily, fontWeight: stylePreset.titleWeight }}>
                          {service.title}
                        </Typography>
                        <Typography variant="body1" sx={{ ...bodyTextSx, mt: 1.5 }}>
                          {service.description}
                        </Typography>
                        <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
                          {service.highlights.map((highlight) => (
                            <Box key={highlight} sx={{ borderRadius: 999, border: `1px ${stylePreset.lineStyle} ${palette.chipBorder}`, backgroundColor: `${accent.solid}12`, px: 1.8, py: 1 }}>
                              <Typography variant="caption" sx={{ color: palette.textSoft, letterSpacing: '0.12em' }}>
                                {highlight}
                              </Typography>
                            </Box>
                          ))}
                        </Box>
                        <Box sx={{ mt: 'auto', pt: 3.5 }}>
                          <Box sx={{ height: 2, width: '100%', background: `linear-gradient(90deg, ${accent.solid}, transparent)` }} />
                        </Box>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              <Box sx={{ mt: stylePreset.sectionSpacing }}>
                <Box sx={{ mb: 3.5, maxWidth: 760 }}>
                  <SectionLabel>{language === 'pt' ? 'Projetos' : 'Projects'}</SectionLabel>
                  <Typography variant="h2" sx={{ ...sectionTitleSx, mt: 2 }}>
                    {layoutMode === 'grid' ? 'Os cards reorganizam em grade para reforcar a estrutura escolhida.' : 'Os cases se ajustam ao estilo e ao tema selecionados.'}
                  </Typography>
                </Box>

                <Grid container spacing={4}>
                  {projectCards.map((project, index) => {
                    const image = productImages[index]?.preview ?? galleryImages[index]?.preview ?? heroImage;

                    return (
                      <Grid key={project.id} size={{ xs: 12, lg: gridLayout ? 6 : 4 }} sx={{ display: 'flex' }}>
                        <Card sx={{ ...cardSx, p: 0, overflow: 'hidden', display: 'flex', flex: 1 }}>
                          <Button
                            onClick={() => setSelectedProject({ ...project, image })}
                            sx={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'stretch',
                              flex: 1,
                              width: '100%',
                              p: 0,
                              minWidth: 0,
                              textAlign: 'left',
                              color: 'inherit',
                              textTransform: 'none',
                              borderRadius: 0,
                              backgroundColor: 'transparent',
                              '&:hover': { backgroundColor: 'transparent' },
                            }}
                          >
                            <Box sx={{ position: 'relative', height: layoutMode === 'hero-full' ? 260 : 224, overflow: 'hidden' }}>
                              <CardMedia component="img" image={image} alt={project.title} sx={{ height: '100%', width: '100%', objectFit: 'cover', transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)', '.MuiButton-root:hover &': { transform: 'scale(1.018)' } }} />
                              <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(3,8,20,0.05), rgba(3,8,20,0.75))' }} />
                              <Box sx={{ position: 'absolute', top: 20, left: 20, borderRadius: 999, border: '1px solid rgba(255,255,255,0.2)', backgroundColor: 'rgba(0,0,0,0.2)', px: 1.6, py: 0.9, backdropFilter: 'blur(10px)' }}>
                                <Typography variant="caption" sx={{ color: '#fff', letterSpacing: '0.12em' }}>
                                  {project.type}
                                </Typography>
                              </Box>
                            </Box>
                            <Box sx={{ p: stylePreset.cardPadding + 0.5, display: 'flex', flexDirection: 'column', flex: 1 }}>
                              <Typography variant="h5" sx={{ color: palette.textMain, fontFamily: stylePreset.fontFamily, fontWeight: stylePreset.titleWeight }}>
                                {project.title}
                              </Typography>
                              <Typography variant="body1" sx={{ ...bodyTextSx, mt: 1.5 }}>
                                {project.summary}
                              </Typography>
                              <Box sx={{ mt: 2.5, display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
                                {project.technologies.map((technology) => (
                                  <Box key={technology} sx={{ borderRadius: 999, border: `1px ${stylePreset.lineStyle} ${palette.chipBorder}`, backgroundColor: palette.chipBg, px: 1.8, py: 1, opacity: stylePreset.chipOpacity }}>
                                    <Typography variant="caption" sx={{ color: palette.textSoft, letterSpacing: '0.12em' }}>
                                      {technology}
                                    </Typography>
                                  </Box>
                                ))}
                              </Box>
                              <Typography variant="body2" sx={{ color: accent.solid, mt: 'auto', pt: 2.5, fontWeight: 600 }}>
                                Ver mais detalhes +
                              </Typography>
                            </Box>
                          </Button>
                        </Card>
                      </Grid>
                    );
                  })}
                </Grid>
              </Box>

              <Box sx={{ mt: stylePreset.sectionSpacing }}>
                <Box sx={{ mb: 3.5, maxWidth: 760 }}>
                  <SectionLabel>{language === 'pt' ? 'Recomendacoes' : 'Recommendations'}</SectionLabel>
                  <Typography variant="h2" sx={{ ...sectionTitleSx, mt: 2 }}>
                    A prova social tambem responde ao segmento escolhido.
                  </Typography>
                </Box>

                <Grid container spacing={4}>
                  {businessPreset.recommendations.map((recommendation) => (
                    <Grid key={recommendation.name} size={{ xs: 12, lg: layoutMode === 'hero-full' ? 6 : 4 }}>
                      <Card sx={{ ...cardSx, p: stylePreset.cardPadding }}>
                        <Typography sx={{ color: accent.solid, fontSize: '2.5rem', lineHeight: 1 }}>
                          &quot;
                        </Typography>
                        <Typography variant="body1" sx={{ color: palette.textSoft, mt: 2, lineHeight: 1.8, fontFamily: stylePreset.bodyFontFamily }}>
                          {recommendation.quote}
                        </Typography>
                        <Box sx={{ mt: 3, pt: 2.5, borderTop: `1px ${stylePreset.lineStyle} ${palette.cardBorder}` }}>
                          <Typography variant="subtitle1" sx={{ color: palette.textMain, fontFamily: stylePreset.fontFamily }}>
                            {recommendation.name}
                          </Typography>
                          <Typography variant="body2" sx={{ color: palette.textMuted, mt: 0.5 }}>
                            {recommendation.role} - {recommendation.company}
                          </Typography>
                        </Box>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              <Box sx={{ mt: stylePreset.sectionSpacing }}>
                <Box sx={{ mb: 3.5, maxWidth: 760 }}>
                  <SectionLabel>{language === 'pt' ? 'Contato' : 'Contact'}</SectionLabel>
                  <Typography variant="h2" sx={{ ...sectionTitleSx, mt: 2 }}>
                    O formulario tambem muda o foco conforme o contexto da pagina.
                  </Typography>
                </Box>

                <Grid container spacing={4}>
                  <Grid size={{ xs: 12, lg: layoutMode === 'sidebar' ? 4 : 5 }}>
                    <Box sx={{ ...getGlassPanelSx(darkMode, false, config.corPrimaria), ...surfaceSx, p: stylePreset.cardPadding + 0.5, height: '100%' }}>
                      <Typography variant="body1" sx={{ ...bodyTextSx, maxWidth: 480 }}>
                        {description}
                      </Typography>
                      <Stack spacing={2.5} sx={{ mt: 4 }}>
                        {businessPreset.contactFocus.map((item, index) => (
                          <Box key={item}>
                            <Typography variant="subtitle2" sx={{ color: palette.textMain, mb: 0.75, fontFamily: stylePreset.fontFamily }}>
                              {index === 0 ? 'Foco principal' : index === 1 ? 'Prioridade' : 'Canal de valor'}
                            </Typography>
                            <Typography variant="body2" sx={bodyTextSx}>
                              {item}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  </Grid>

                  <Grid size={{ xs: 12, lg: layoutMode === 'sidebar' ? 8 : 7 }}>
                    <Box sx={{ ...getGlassPanelSx(darkMode, false, config.corPrimaria), ...surfaceSx, p: stylePreset.cardPadding + 0.5 }}>
                      <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <AuralithInput.Root>
                            <AuralithInput.Label>{language === 'pt' ? 'Nome' : 'Name'}</AuralithInput.Label>
                            <AuralithInput.Field className="min-h-[48px]" placeholder={language === 'pt' ? 'Seu nome' : 'Your name'} />
                          </AuralithInput.Root>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6 }}>
                          <AuralithInput.Root>
                            <AuralithInput.Label>Email</AuralithInput.Label>
                            <AuralithInput.Field className="min-h-[48px]" placeholder={language === 'pt' ? 'voce@email.com' : 'you@email.com'} />
                          </AuralithInput.Root>
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                          <AuralithInput.Root>
                            <AuralithInput.Label>{language === 'pt' ? 'Assunto' : 'Subject'}</AuralithInput.Label>
                            <AuralithInput.Field className="min-h-[48px]" placeholder={title} />
                          </AuralithInput.Root>
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                          <AuralithTextarea.Root>
                            <AuralithTextarea.Label>{language === 'pt' ? 'Mensagem' : 'Message'}</AuralithTextarea.Label>
                            <AuralithTextarea.Field className="min-h-[148px]" placeholder={description} rows={5} />
                          </AuralithTextarea.Root>
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, gap: 2 }}>
                            <Typography variant="body2" sx={{ color: palette.textMuted }}>
                              {config.tipoNegocio ? `Formulario adaptado para ${config.tipoNegocio}.` : 'Preencha os campos para enviar sua mensagem.'}
                            </Typography>
                            <AuralithButton style={{ minHeight: 48, minWidth: 180, justifyContent: 'center', paddingInline: 20 }} type="button">
                              {cta}
                            </AuralithButton>
                          </Box>
                        </Grid>
                      </Grid>
                    </Box>
                  </Grid>
                </Grid>
              </Box>

              <Box sx={{ ...getGlassPanelSx(darkMode, false, config.corPrimaria), ...surfaceSx, mt: stylePreset.sectionSpacing, p: stylePreset.cardPadding + 0.5, display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', lg: layoutMode === 'grid' ? '1fr' : '1.1fr 0.9fr' }, alignItems: 'end' }}>
                <Box sx={{ maxWidth: 544 }}>
                  <SectionLabel>{language === 'pt' ? 'Contato direto' : 'Direct contact'}</SectionLabel>
                  <Typography variant="h3" sx={{ color: palette.textMain, mt: 2, fontFamily: stylePreset.fontFamily }}>
                    {businessPreset.footerLabel}
                  </Typography>
                  <Typography variant="body1" sx={{ ...bodyTextSx, mt: 2 }}>
                    {config.titulo ? `A pagina ja incorpora o seu titulo: ${config.titulo}.` : 'O fechamento segue a mesma atmosfera do resto da pagina e reforca a acao principal.'}
                  </Typography>
                </Box>

                <Box sx={{ display: 'grid', gap: 2, justifyItems: { lg: 'end' } }}>
                  {[cta, config.subtitulo || 'GitHub', config.descricao ? 'LinkedIn' : 'Email'].map((item) => (
                    <Box key={item} sx={{ borderRadius: `${Math.max(16, stylePreset.radius - 8)}px`, border: `1px ${stylePreset.lineStyle} ${palette.chipBorder}`, backgroundColor: palette.chipBg, px: 2.2, py: 1.6, color: palette.textMain, minWidth: { xs: '100%', lg: 'auto' } }}>
                      <Typography variant="body2">{item}</Typography>
                    </Box>
                  ))}
                  <Typography variant="caption" sx={{ color: palette.textMuted, letterSpacing: '0.14em', mt: 0.5 }}>
                    Tema {config.corPrimaria} aplicado em botoes, focos e acentos
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: { xs: 'block', lg: 'none' } }}>
            <Box sx={{ ...getGlassPanelSx(darkMode, false, config.corPrimaria), ...surfaceSx, p: stylePreset.cardPadding + 0.5 }}>
              {logoImage ? <Box component="img" src={logoImage} alt="Logo" sx={{ width: 54, height: 54, borderRadius: `${stylePreset.imageRadius}px`, mb: 2 }} /> : null}
              {heroTextBlock}
            </Box>
          </Box>
        </Box>
      </Box>

      <Dialog
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        maxWidth="md"
        fullWidth
        sx={{
          '& .MuiBackdrop-root': {
            backgroundColor: 'rgba(4,10,24,0.72)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          },
        }}
        PaperProps={{
          sx: {
            ...getDialogPaperSx(darkMode, config.corPrimaria),
            maxWidth: '960px',
            maxHeight: '90vh',
          },
        }}
      >
        {selectedProject ? (
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.1fr 0.9fr' } }}>
            <Box sx={{ position: 'relative', minHeight: 288 }}>
              <CardMedia component="img" image={selectedProject.image} alt={selectedProject.title} sx={{ height: '100%', minHeight: { xs: 288, lg: 520 }, objectFit: 'cover' }} />
              <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,9,22,0.04), rgba(5,9,22,0.86))' }} />
              <Box sx={{ position: 'absolute', left: 20, bottom: 20, borderRadius: 999, border: '1px solid rgba(255,255,255,0.2)', backgroundColor: 'rgba(0,0,0,0.2)', px: 1.6, py: 0.9, backdropFilter: 'blur(10px)' }}>
                <Typography variant="caption" sx={{ color: '#fff', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  {selectedProject.type}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', maxHeight: '90vh', flexDirection: 'column', overflowY: 'auto', p: { xs: 3, sm: 4 } }}>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2 }}>
                <Box>
                  <SectionLabel>{language === 'pt' ? 'Projeto em destaque' : 'Featured project'}</SectionLabel>
                  <Typography variant="h4" sx={{ color: palette.textMain, mt: 2.5, fontFamily: stylePreset.fontFamily, fontWeight: stylePreset.titleWeight, lineHeight: 1.08 }}>
                    {selectedProject.title}
                  </Typography>
                </Box>

                <IconButton onClick={() => setSelectedProject(null)} sx={{ color: palette.textMain, border: `1px solid ${palette.chipBorder}`, backgroundColor: palette.chipBg, transition: 'transform 280ms ease', '&:hover': { backgroundColor: palette.chipBg, transform: 'translateY(-2px)' } }}>
                  <CloseIcon />
                </IconButton>
              </Box>

              <Typography variant="body1" sx={{ ...bodyTextSx, mt: 2.5, lineHeight: 1.75 }}>
                {selectedProject.details}
              </Typography>

              <Box sx={{ mt: 3.5, display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
                {selectedProject.technologies.map((technology) => (
                  <Box key={technology} sx={{ borderRadius: 999, border: `1px ${stylePreset.lineStyle} ${palette.chipBorder}`, backgroundColor: palette.chipBg, px: 1.8, py: 1 }}>
                    <Typography variant="caption" sx={{ color: palette.textSoft, letterSpacing: '0.12em' }}>
                      {technology}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Stack spacing={1.75} sx={{ mt: 4.5 }}>
                {[businessPreset.metrics[0], businessPreset.metrics[1], stylePreset.supportTags[0]].map((item) => (
                  <Box key={item} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                    <Box sx={{ mt: 0.8, height: 10, width: 10, flexShrink: 0, borderRadius: 999, background: accent.gradient, boxShadow: `0 0 16px ${palette.accentShadow}` }} />
                    <Typography variant="body2" sx={{ color: palette.textSoft }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Stack>

                <AuralithButton className="mt-6 self-start" type="button">
                  {language === 'pt' ? 'Quero um projeto nesse nivel' : 'I want a project at this level'}
                </AuralithButton>
            </Box>
          </Box>
        ) : null}
      </Dialog>
    </Box>
  );
};

export default LandingPreview;
