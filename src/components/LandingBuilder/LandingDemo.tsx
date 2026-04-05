import React, { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Container,
  Dialog,
  Grid,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CloseIcon from '@mui/icons-material/Close';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import { Button as AuralithButton, SectionLabel, Tag } from 'auralith-ui';

import { useLandingBuilder } from './LandingBuilderContext';
import {
  getBackdropGridSx,
  getDialogPaperSx,
  getGlassCardSx,
  getGlassPanelSx,
  getGlowSx,
  getGridOverlaySx,
  getMetricCardSx,
  getMutedTextSx,
  getSectionTitleSx,
  getShellBackgroundSx,
  getThemePalette,
} from './visualIdentity';
import type { Language } from './types';

interface TemplatePreview {
  id: string;
  titulo: string;
  descricao: string;
  imagem: string;
  tipo: string;
}

const templates: TemplatePreview[] = [
  {
    id: '1',
    titulo: 'E-commerce Moderno',
    descricao: 'Grid elegante com foco em produto, oferta e conversao.',
    tipo: 'ecommerce',
    imagem: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=700&fit=crop',
  },
  {
    id: '2',
    titulo: 'Servicos Premium',
    descricao: 'Estrutura pensada para autoridade, proposta e captura.',
    tipo: 'servico',
    imagem: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&h=700&fit=crop',
  },
  {
    id: '3',
    titulo: 'Portfolio Atmosferico',
    descricao: 'Layout editorial para destacar cases, processo e contato.',
    tipo: 'portfolio',
    imagem: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&h=700&fit=crop',
  },
  {
    id: '4',
    titulo: 'Startup Tech',
    descricao: 'Narrativa de produto digital com visual sofisticado.',
    tipo: 'startup',
    imagem: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&h=700&fit=crop',
  },
  {
    id: '5',
    titulo: 'Restaurante Contemporaneo',
    descricao: 'Hero forte, cardapio em destaque e CTA rapido.',
    tipo: 'restaurante',
    imagem: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&h=700&fit=crop',
  },
  {
    id: '6',
    titulo: 'Profissional Liberal',
    descricao: 'Visual confiavel para agendas, prova social e servicos.',
    tipo: 'profissional',
    imagem: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=900&h=700&fit=crop',
  },
];

const demoCopy = {
  pt: {
    themeLight: 'Light',
    themeDark: 'Dark',
    languageLabel: 'Idioma',
    systemApplied: 'Sistema visual aplicado',
    heroTitle: 'Monte landing pages com a nova identidade premium do sistema.',
    heroDescription: 'O builder agora herda a mesma atmosfera tecnologica, paineis glass, gradientes e tipografia expressiva do portfolio.',
    start: 'Comecar personalizacao',
    featured: 'Ver template em destaque',
    shellChip: 'Preview shell',
    shellTitle: 'Hero, secoes, cards e formulario no mesmo idioma visual.',
    shellItems: ['Glassmorphism equilibrado', 'Grid tecnico de fundo', 'CTA com gradiente de marca'],
    metrics: ['estruturas prontas para personalizar', 'para montar um preview funcional', 'foco em narrativa visual e conversao'],
    templatesLabel: 'Templates disponiveis',
    templatesTitle: 'Estruturas prontas para adaptar ao seu negocio.',
    readyLabel: 'Pronto para montar',
    readyTitle: 'Escolha um template e ajuste o conteudo no fluxo guiado.',
    readyDescription: 'O preview final segue a mesma direcao visual do sistema e preserva a flexibilidade para negocio, layout e imagens.',
    openBuilder: 'Abrir builder',
  },
  en: {
    themeLight: 'Light',
    themeDark: 'Dark',
    languageLabel: 'Language',
    systemApplied: 'Visual system applied',
    heroTitle: 'Build landing pages with the system\'s new premium identity.',
    heroDescription: 'The builder now inherits the same tech atmosphere, glass panels, gradients and expressive typography from the portfolio.',
    start: 'Start customizing',
    featured: 'See featured template',
    shellChip: 'Preview shell',
    shellTitle: 'Hero, sections, cards and form in the same visual language.',
    shellItems: ['Balanced glassmorphism', 'Technical background grid', 'Brand gradient CTA'],
    metrics: ['ready-made structures to customize', 'to build a functional preview', 'focus on visual storytelling and conversion'],
    templatesLabel: 'Available templates',
    templatesTitle: 'Ready structures to adapt to your business.',
    readyLabel: 'Ready to build',
    readyTitle: 'Choose a template and adjust the content in the guided flow.',
    readyDescription: 'The final preview follows the same visual direction and keeps flexibility for business type, layout and images.',
    openBuilder: 'Open builder',
  },
} as const;

const FloatingThemeButton: React.FC<{ darkMode: boolean; onToggleDarkMode: () => void; themeLabel: string; accentGradient: string; accentShadow: string; borderColor: string }> = ({ darkMode, onToggleDarkMode, themeLabel, accentGradient, accentShadow, borderColor }) => (
  <Box sx={{ pointerEvents: 'none', position: 'fixed', left: 24, bottom: 32, zIndex: 30, display: { xs: 'none', lg: 'block' } }}>
    <Box
      component="button"
      onClick={onToggleDarkMode}
      sx={{
        pointerEvents: 'auto',
        width: 56,
        height: 56,
        px: 0,
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        borderRadius: '20px',
        border: '1px solid',
        borderColor,
        background: accentGradient,
        color: '#fff',
        boxShadow: `0 0 28px ${accentShadow}`,
        backdropFilter: 'blur(22px)',
        transition: 'width 300ms ease, transform 300ms ease',
        '&:hover': {
          width: 160,
          transform: 'translateY(-2px)',
        },
      }}
      aria-label="Alternar tema"
    >
      <Box sx={{ width: 56, height: 56, flexShrink: 0, display: 'grid', placeItems: 'center' }}>
        <Box sx={{ color: '#fff', display: 'grid', placeItems: 'center' }}>
          {darkMode ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
        </Box>
      </Box>
      <Typography sx={{ pr: 2.5, minWidth: 'max-content', color: '#fff', fontSize: '0.9rem', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0, transition: 'opacity 200ms ease', '.MuiBox-root:hover > &': { opacity: 1 } }}>
        {themeLabel}
      </Typography>
    </Box>
  </Box>
);

const FloatingLanguageSelector: React.FC<{ language: Language; label: string; onSelectLanguage: (language: Language) => void; accentGradient: string; accentShadow: string }> = ({ language, label, onSelectLanguage, accentGradient, accentShadow }) => (
  <Box sx={{ position: 'fixed', right: 24, bottom: 32, zIndex: 30, display: { xs: 'none', lg: 'block' } }}>
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, borderRadius: '20px', border: '1px solid', borderColor: 'var(--floating-border)', background: 'var(--floating-bg)', color: 'var(--floating-text)', boxShadow: '0 18px 46px rgba(0,0,0,0.16)', backdropFilter: 'blur(22px)', height: 56, px: 1.5 }}>
      <Typography sx={{ pl: 0.5, color: 'var(--floating-muted)', fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
        {label}
      </Typography>
      <Box sx={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', alignItems: 'center', borderRadius: '16px', border: '1px solid', borderColor: 'var(--floating-chip-border)', background: 'var(--floating-chip-bg)', p: 1 }}>
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            top: 4,
            bottom: 4,
            left: 4,
            width: 'calc(50% - 4px)',
            borderRadius: '12px',
            background: accentGradient,
            boxShadow: `0 0 18px ${accentShadow}`,
            transform: `translateX(${language === 'pt' ? '0%' : '100%'})`,
            transition: 'transform 300ms ease',
          }}
        />
        {(['pt', 'en'] as const).map((option) => {
          const active = language === option;

          return (
            <Box
              key={option}
              component="button"
              type="button"
              aria-pressed={active}
              onClick={() => onSelectLanguage(option)}
              sx={{
                border: 'none',
                outline: 'none',
                position: 'relative',
                zIndex: 1,
                minWidth: 44,
                height: 32,
                px: 1.5,
                borderRadius: '12px',
                color: active ? '#fff' : 'var(--floating-text)',
                background: 'transparent',
                boxShadow: 'none',
                fontSize: '0.68rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                transition: 'color 200ms ease, background 200ms ease, box-shadow 200ms ease',
                '&:hover': {
                  color: active ? '#fff' : 'var(--floating-text-hover)',
                },
              }}
            >
              {option.toUpperCase()}
            </Box>
          );
        })}
      </Box>
    </Box>
  </Box>
);

interface LandingDemoProps {
  onStart: () => void;
  onToggleDarkMode: () => void;
}

const LandingDemo: React.FC<LandingDemoProps> = ({ onStart, onToggleDarkMode }) => {
  const { config, darkMode, language, setLanguage } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplatePreview | null>(null);
  const copy = demoCopy[language];
  const accentGradient = `linear-gradient(135deg,${palette.accentStart},${palette.accentMid} 55%,${palette.accentEnd})`;

  const metrics = useMemo(
      () => [
      { value: '12+', label: copy.metrics[0] },
      { value: '3 min', label: copy.metrics[1] },
      { value: '100%', label: copy.metrics[2] },
    ],
    [copy.metrics],
  );

  return (
    <Box sx={getShellBackgroundSx(darkMode, config.corPrimaria)}>
      <Box sx={getGridOverlaySx(darkMode, config.corPrimaria)} />
      <Box sx={getBackdropGridSx(darkMode, config.corPrimaria)} />
      <Box sx={getGlowSx(darkMode, 'left', config.corPrimaria)} />
      <Box sx={getGlowSx(darkMode, 'right', config.corPrimaria)} />
      <Box sx={getGlowSx(darkMode, 'bottom-left', config.corPrimaria)} />
      <Box sx={getGlowSx(darkMode, 'bottom-right', config.corPrimaria)} />

      <Box
        sx={{
          '--floating-bg': palette.cardBg,
          '--floating-border': palette.panelBorder,
          '--floating-text': palette.textMain,
          '--floating-text-hover': palette.textMain,
          '--floating-muted': palette.textMuted,
          '--floating-chip-border': palette.cardBorder,
          '--floating-chip-bg': palette.inputBg,
        }}
      >
        <FloatingThemeButton darkMode={darkMode} onToggleDarkMode={onToggleDarkMode} themeLabel={darkMode ? copy.themeLight : copy.themeDark} accentGradient={accentGradient} accentShadow={palette.accentShadow} borderColor={palette.panelBorder} />
        <FloatingLanguageSelector language={language} label={copy.languageLabel} onSelectLanguage={setLanguage} accentGradient={accentGradient} accentShadow={palette.accentShadow} />
      </Box>

      <Box sx={{ position: 'relative', zIndex: 1, py: { xs: 3, md: 5 } }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <IconButton
              onClick={onToggleDarkMode}
              sx={{
                display: { xs: 'inline-flex', lg: 'none' },
                color: palette.textMain,
                border: `1px solid ${palette.navBorder}`,
                backgroundColor: palette.navBg,
                backdropFilter: 'blur(18px)',
                '&:hover': {
                  backgroundColor: palette.navBg,
                  transform: 'translateY(-2px)',
                },
              }}
            >
              {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Box>

          <Box sx={{ ...getGlassPanelSx(darkMode, false, config.corPrimaria), px: { xs: 3, md: 5 }, py: { xs: 4, md: 5 } }}>
            <Grid container spacing={5} alignItems="center">
              <Grid size={{ xs: 12, md: 7 }}>
                <SectionLabel>{copy.systemApplied}</SectionLabel>
                <Typography variant="h1" sx={{ ...getSectionTitleSx(palette), mt: 2, fontSize: { xs: '2.5rem', md: '4.25rem' } }}>
                  {copy.heroTitle}
                </Typography>
                <Typography variant="h6" sx={{ ...getMutedTextSx(palette), mt: 2.5, maxWidth: 640 }}>
                  {copy.heroDescription}
                </Typography>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
                  <AuralithButton onClick={onStart} style={{ minHeight: 48, minWidth: 190, justifyContent: 'center', paddingInline: 16 }} type="button">
                    {copy.start}
                    <ArrowForwardIcon fontSize="small" />
                  </AuralithButton>
                  <AuralithButton
                    onClick={() => setSelectedTemplate(templates[0])}
                    style={{ minHeight: 48, minWidth: 190, justifyContent: 'center', paddingInline: 16 }}
                    type="button"
                    variant="secondary"
                  >
                    {copy.featured}
                  </AuralithButton>
                </Stack>
              </Grid>

              <Grid size={{ xs: 12, md: 5 }}>
                <Box
                  sx={{
                    ...getGlassCardSx(darkMode, false, config.corPrimaria),
                    p: 3,
                    minHeight: 340,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Box sx={{ mb: 2 }}>
                      <Tag>{copy.shellChip}</Tag>
                    </Box>
                    <Typography variant="h5" sx={{ color: palette.textMain }}>
                      {copy.shellTitle}
                    </Typography>
                  </Box>

                  <Stack spacing={1.5}>
                    {copy.shellItems.map((item) => (
                      <Box
                        key={item}
                        sx={{
                          px: 2,
                          py: 1.4,
                          borderRadius: 999,
                          border: `1px solid ${palette.cardBorder}`,
                          backgroundColor: palette.chipBg,
                        }}
                      >
                        <Typography variant="body2" sx={{ color: palette.textSoft }}>
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </Grid>
            </Grid>
          </Box>

          <Grid container spacing={3} sx={{ mt: 2 }}>
            {metrics.map((metric) => (
              <Grid key={metric.label} size={{ xs: 12, md: 4 }}>
                <Card sx={getMetricCardSx(darkMode, config.corPrimaria)}>
                  <Typography variant="h3" sx={{ color: palette.textMain }}>
                    {metric.value}
                  </Typography>
                  <Typography variant="body2" sx={{ ...getMutedTextSx(palette), mt: 1 }}>
                    {metric.label}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>

        <Container maxWidth="lg" sx={{ mt: { xs: 8, md: 10 } }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <SectionLabel>{copy.templatesLabel}</SectionLabel>
            </Box>
            <Typography variant="h2" sx={{ ...getSectionTitleSx(palette), mt: 2 }}>
              {copy.templatesTitle}
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {templates.map((template) => (
              <Grid key={template.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                <Card sx={getGlassCardSx(darkMode, false, config.corPrimaria)}>
                  <CardActionArea onClick={() => setSelectedTemplate(template)}>
                    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                      <CardMedia component="img" height="240" image={template.imagem} alt={template.titulo} />
                      <Box
                        sx={{
                          position: 'absolute',
                          inset: 0,
                          background: 'linear-gradient(180deg, rgba(5,9,22,0.02), rgba(5,9,22,0.75))',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          opacity: 0,
                          transition: 'opacity 240ms ease',
                          '.MuiCardActionArea-root:hover &': { opacity: 1 },
                        }}
                      >
                        <PlayArrowIcon sx={{ color: '#fff', fontSize: 64 }} />
                      </Box>
                    </Box>
                    <CardContent sx={{ p: 3.5 }}>
                      <Typography variant="caption" sx={{ color: palette.accentSoft }}>
                        {template.tipo}
                      </Typography>
                      <Typography variant="h5" sx={{ color: palette.textMain, mt: 0.5 }}>
                        {template.titulo}
                      </Typography>
                      <Typography variant="body2" sx={{ ...getMutedTextSx(palette), mt: 1.25 }}>
                        {template.descricao}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>

        <Container maxWidth="lg" sx={{ mt: { xs: 8, md: 10 } }}>
          <Box sx={{ ...getGlassPanelSx(darkMode, false, config.corPrimaria), px: { xs: 3, md: 5 }, py: { xs: 4, md: 5 }, textAlign: 'center' }}>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <SectionLabel>{copy.readyLabel}</SectionLabel>
            </Box>
            <Typography variant="h3" sx={{ color: palette.textMain, mt: 2 }}>
              {copy.readyTitle}
            </Typography>
            <Typography variant="body1" sx={{ ...getMutedTextSx(palette), mt: 1.5, maxWidth: 680, mx: 'auto' }}>
              {copy.readyDescription}
            </Typography>
            <Box sx={{ mt: 4 }}>
              <AuralithButton onClick={onStart} style={{ minHeight: 52, minWidth: 220, justifyContent: 'center', paddingInline: 20 }} type="button">
              {copy.openBuilder}
              <ArrowForwardIcon fontSize="small" />
              </AuralithButton>
            </Box>
          </Box>
        </Container>
      </Box>

      <Dialog open={Boolean(selectedTemplate)} onClose={() => setSelectedTemplate(null)} maxWidth="md" fullWidth PaperProps={{ sx: getDialogPaperSx(darkMode, config.corPrimaria) }}>
        {selectedTemplate && (
          <Box>
            <Box sx={{ position: 'relative' }}>
              <CardMedia component="img" height="360" image={selectedTemplate.imagem} alt={selectedTemplate.titulo} />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(5,9,22,0.04), rgba(5,9,22,0.88))',
                  display: 'flex',
                  alignItems: 'flex-end',
                  p: 4,
                }}
              >
                <Box>
                  <Typography variant="caption" sx={{ color: palette.accentSoft }}>
                    {selectedTemplate.tipo}
                  </Typography>
                  <Typography variant="h3" sx={{ color: '#fff', mt: 1 }}>
                    {selectedTemplate.titulo}
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.8)', mt: 1 }}>
                    {selectedTemplate.descricao}
                  </Typography>
                </Box>
              </Box>
              <IconButton
                onClick={() => setSelectedTemplate(null)}
                sx={{ position: 'absolute', top: 16, right: 16, color: '#fff', backgroundColor: 'rgba(5,9,22,0.45)' }}
              >
                <CloseIcon />
              </IconButton>
            </Box>

            <Box sx={{ p: { xs: 3, md: 4 } }}>
              <Typography variant="body1" sx={{ ...getMutedTextSx(palette), mb: 3 }}>
                Esse modelo ja entra no builder com narrativa mais premium e pronto para receber seus textos, imagens e ajustes de layout.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <AuralithButton
                  onClick={() => {
                    setSelectedTemplate(null);
                    onStart();
                  }}
                  style={{ minHeight: 48, minWidth: 220, justifyContent: 'center', paddingInline: 20 }}
                  type="button"
                >
                  Personalizar template
                  <ArrowForwardIcon fontSize="small" />
                </AuralithButton>
                <AuralithButton
                  onClick={() => setSelectedTemplate(null)}
                  style={{ minHeight: 48, minWidth: 140, justifyContent: 'center', paddingInline: 16 }}
                  type="button"
                  variant="secondary"
                >
                  Fechar
                </AuralithButton>
              </Stack>
            </Box>
          </Box>
        )}
      </Dialog>
    </Box>
  );
};

export default LandingDemo;
