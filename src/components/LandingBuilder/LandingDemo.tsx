import React, { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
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
  getPrimaryButtonSx,
  getSecondaryButtonSx,
  getSectionLabelSx,
  getSectionTitleSx,
  getShellBackgroundSx,
  getThemePalette,
} from './visualIdentity';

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

interface LandingDemoProps {
  onStart: () => void;
  onToggleDarkMode: () => void;
}

const LandingDemo: React.FC<LandingDemoProps> = ({ onStart, onToggleDarkMode }) => {
  const { config, darkMode } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplatePreview | null>(null);

  const metrics = useMemo(
    () => [
      { value: '12+', label: 'estruturas prontas para personalizar' },
      { value: '3 min', label: 'para montar um preview funcional' },
      { value: '100%', label: 'foco em narrativa visual e conversao' },
    ],
    [],
  );

  return (
    <Box sx={getShellBackgroundSx(darkMode, config.corPrimaria)}>
      <Box sx={getGridOverlaySx(darkMode, config.corPrimaria)} />
      <Box sx={getBackdropGridSx(darkMode, config.corPrimaria)} />
      <Box sx={getGlowSx(darkMode, 'left', config.corPrimaria)} />
      <Box sx={getGlowSx(darkMode, 'right', config.corPrimaria)} />

      <Box sx={{ position: 'relative', zIndex: 1, py: { xs: 3, md: 5 } }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <IconButton
              onClick={onToggleDarkMode}
              sx={{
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
                <Typography sx={getSectionLabelSx(darkMode, config.corPrimaria)}>Sistema visual aplicado</Typography>
                <Typography variant="h1" sx={{ ...getSectionTitleSx(palette), mt: 2, fontSize: { xs: '2.5rem', md: '4.25rem' } }}>
                  Monte landing pages com a nova identidade premium do sistema.
                </Typography>
                <Typography variant="h6" sx={{ ...getMutedTextSx(palette), mt: 2.5, maxWidth: 640 }}>
                  O builder agora herda a mesma atmosfera tecnologica, paines glass, gradientes e tipografia expressiva do portfolio.
                </Typography>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
                  <Button variant="contained" endIcon={<ArrowForwardIcon />} onClick={onStart} sx={getPrimaryButtonSx(darkMode, config.corPrimaria)}>
                    Comecar personalizacao
                  </Button>
                  <Button variant="outlined" onClick={() => setSelectedTemplate(templates[0])} sx={getSecondaryButtonSx(darkMode, config.corPrimaria)}>
                    Ver template em destaque
                  </Button>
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
                    <Chip label="Preview shell" sx={{ mb: 2, color: palette.accentSoft }} />
                    <Typography variant="h5" sx={{ color: palette.textMain }}>
                      Hero, secoes, cards e formulario no mesmo idioma visual.
                    </Typography>
                  </Box>

                  <Stack spacing={1.5}>
                    {['Glassmorphism equilibrado', 'Grid tecnico de fundo', 'CTA com gradiente de marca'].map((item) => (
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
            <Typography sx={{ ...getSectionLabelSx(darkMode, config.corPrimaria), justifyContent: 'center' }}>Templates disponiveis</Typography>
            <Typography variant="h2" sx={{ ...getSectionTitleSx(palette), mt: 2 }}>
              Estruturas prontas para adaptar ao seu negocio.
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
            <Typography sx={{ ...getSectionLabelSx(darkMode, config.corPrimaria), justifyContent: 'center' }}>Pronto para montar</Typography>
            <Typography variant="h3" sx={{ color: palette.textMain, mt: 2 }}>
              Escolha um template e ajuste o conteudo no fluxo guiado.
            </Typography>
            <Typography variant="body1" sx={{ ...getMutedTextSx(palette), mt: 1.5, maxWidth: 680, mx: 'auto' }}>
              O preview final segue a mesma direcao visual do sistema e preserva a flexibilidade para negocio, layout e imagens.
            </Typography>
            <Button variant="contained" endIcon={<ArrowForwardIcon />} onClick={onStart} sx={{ ...getPrimaryButtonSx(darkMode, config.corPrimaria), mt: 3.5 }}>
              Abrir builder
            </Button>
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
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => {
                    setSelectedTemplate(null);
                    onStart();
                  }}
                  sx={getPrimaryButtonSx(darkMode, config.corPrimaria)}
                >
                  Personalizar template
                </Button>
                <Button variant="outlined" onClick={() => setSelectedTemplate(null)} sx={getSecondaryButtonSx(darkMode, config.corPrimaria)}>
                  Fechar
                </Button>
              </Stack>
            </Box>
          </Box>
        )}
      </Dialog>
    </Box>
  );
};

export default LandingDemo;
