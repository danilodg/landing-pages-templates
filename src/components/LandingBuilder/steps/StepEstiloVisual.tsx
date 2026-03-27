import React from 'react';
import { Box, Card, CardActionArea, CardContent, Grid, Stack, Typography } from '@mui/material';

import { useLandingBuilder } from '../LandingBuilderContext';
import { CORES_PRIMARIAS, ESTILOS_VISUAIS } from '../types';
import type { CorPrimaria } from '../types';
import { getGlassCardSx, getMutedTextSx, getPrimaryAccent, getSectionLabelSx, getSectionTitleSx, getThemePalette } from '../visualIdentity';

const StepEstiloVisual: React.FC = () => {
  const { config, darkMode, language, setCorPrimaria, setEstiloVisual } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);

  return (
    <Box sx={{ px: { xs: 1, md: 0 }, py: { xs: 2, md: 3 } }}>
      <Box sx={{ textAlign: 'center', mb: 4.5 }}>
        <Typography sx={{ ...getSectionLabelSx(darkMode, config.corPrimaria), justifyContent: 'center' }}>{language === 'pt' ? 'Etapa 2' : 'Step 2'}</Typography>
        <Typography variant="h2" sx={{ ...getSectionTitleSx(palette), mt: 2 }}>
          {language === 'pt' ? 'Defina a direcao visual.' : 'Define the visual direction.'}
        </Typography>
        <Typography variant="body1" sx={{ ...getMutedTextSx(palette), mt: 1.5, maxWidth: 680, mx: 'auto' }}>
          {language === 'pt'
            ? 'Combine o tom da comunicacao com uma cor de destaque para gerar um preview mais coerente com a marca.'
            : 'Combine the communication tone with an accent color to generate a preview that feels closer to the brand.'}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {ESTILOS_VISUAIS.map((estilo) => {
          const selected = config.estiloVisual === estilo.key;

          return (
            <Grid key={estilo.key} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card sx={getGlassCardSx(darkMode, selected, config.corPrimaria)}>
                <CardActionArea
                  onClick={() => setEstiloVisual(estilo.key)}
                  sx={{
                    height: '100%',
                    backgroundColor: 'transparent',
                    '&:hover': { backgroundColor: 'transparent' },
                  }}
                >
                  <CardContent sx={{ p: 3.5 }}>
                    <Typography variant="h4">{estilo.icon}</Typography>
                    <Typography variant="h6" sx={{ color: palette.textMain, mt: 1.75 }}>
                      {estilo.label[language]}
                    </Typography>
                    <Typography variant="body2" sx={{ ...getMutedTextSx(palette), mt: 1 }}>
                      {estilo.descricao[language]}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Box sx={{ mt: 5 }}>
        <Typography variant="h5" sx={{ color: palette.textMain, textAlign: 'center', mb: 1.5 }}>
          {language === 'pt' ? 'Cor de destaque' : 'Accent color'}
        </Typography>
        <Typography variant="body2" sx={{ ...getMutedTextSx(palette), textAlign: 'center', mb: 3 }}>
          {language === 'pt' ? 'O acento ajusta CTA, chips e pontos de enfase do preview.' : 'The accent color adjusts CTAs, chips and emphasis points across the preview.'}
        </Typography>
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'center', flexWrap: 'wrap' }}>
          {(Object.keys(CORES_PRIMARIAS) as CorPrimaria[]).map((key) => {
            const accent = getPrimaryAccent(key);
            const selected = config.corPrimaria === key;

            return (
              <Box
                key={key}
                onClick={() => setCorPrimaria(key)}
                sx={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  cursor: 'pointer',
                  border: `2px solid ${selected ? palette.textMain : palette.cardBorder}`,
                  background: accent.gradient,
                  boxShadow: selected ? `0 0 0 6px ${accent.soft}22` : 'none',
                  transition: 'transform 220ms ease, box-shadow 220ms ease',
                  '&:hover': { transform: 'scale(1.06)' },
                }}
                title={key}
                aria-label={language === 'pt' ? `Selecionar ${key}` : `Select ${key}`}
              />
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
};

export default StepEstiloVisual;
