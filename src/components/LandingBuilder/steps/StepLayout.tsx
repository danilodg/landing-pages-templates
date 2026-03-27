import React from 'react';
import { Box, Card, CardActionArea, CardContent, Grid, Typography } from '@mui/material';

import { useLandingBuilder } from '../LandingBuilderContext';
import { LAYOUTS } from '../types';
import { getGlassCardSx, getMutedTextSx, getSectionLabelSx, getSectionTitleSx, getThemePalette } from '../visualIdentity';

const StepLayout: React.FC = () => {
  const { config, darkMode, language, setLayout } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);

  const previewBlock = (layoutKey: string) => {
    const tone = darkMode ? 'rgba(255,255,255,0.14)' : 'rgba(19,32,63,0.16)';
    const soft = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(19,32,63,0.08)';

    if (layoutKey === 'hero-split') {
      return (
        <Box sx={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 1.5, width: '100%', height: '100%' }}>
          <Box sx={{ borderRadius: 2, backgroundColor: soft, p: 1.5 }}>
            <Box sx={{ width: '70%', height: 10, borderRadius: 999, backgroundColor: tone, mb: 1 }} />
            <Box sx={{ width: '46%', height: 28, borderRadius: 2, backgroundColor: tone }} />
          </Box>
          <Box sx={{ borderRadius: 2, backgroundColor: tone }} />
        </Box>
      );
    }

    if (layoutKey === 'grid') {
      return (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, width: '100%', height: '100%' }}>
          {Array.from({ length: 6 }).map((_, index) => (
            <Box key={index} sx={{ borderRadius: 1.5, backgroundColor: index === 0 ? tone : soft }} />
          ))}
        </Box>
      );
    }

    if (layoutKey === 'sidebar') {
      return (
        <Box sx={{ display: 'grid', gridTemplateColumns: '0.32fr 0.68fr', gap: 1.2, width: '100%', height: '100%' }}>
          <Box sx={{ borderRadius: 2, backgroundColor: tone }} />
          <Box sx={{ borderRadius: 2, backgroundColor: soft, p: 1.4 }}>
            <Box sx={{ width: '72%', height: 10, borderRadius: 999, backgroundColor: tone, mb: 1 }} />
            <Box sx={{ width: '48%', height: 24, borderRadius: 2, backgroundColor: tone }} />
          </Box>
        </Box>
      );
    }

    return (
      <Box sx={{ width: '100%', height: '100%', borderRadius: 2, backgroundColor: soft, p: 1.5 }}>
        <Box sx={{ width: '68%', height: 10, borderRadius: 999, backgroundColor: tone, mb: 1 }} />
        <Box sx={{ width: layoutKey === 'hero-full' ? '80%' : '42%', height: layoutKey === 'hero-full' ? 62 : 24, borderRadius: 2, backgroundColor: tone }} />
      </Box>
    );
  };

  return (
    <Box sx={{ px: { xs: 1, md: 0 }, py: { xs: 2, md: 3 } }}>
      <Box sx={{ textAlign: 'center', mb: 4.5 }}>
        <Typography sx={{ ...getSectionLabelSx(darkMode, config.corPrimaria), justifyContent: 'center' }}>{language === 'pt' ? 'Etapa 3' : 'Step 3'}</Typography>
        <Typography variant="h2" sx={{ ...getSectionTitleSx(palette), mt: 2 }}>
          {language === 'pt' ? 'Escolha a estrutura principal.' : 'Choose the main structure.'}
        </Typography>
        <Typography variant="body1" sx={{ ...getMutedTextSx(palette), mt: 1.5, maxWidth: 640, mx: 'auto' }}>
          {language === 'pt'
            ? 'Cada layout altera a hierarquia visual da pagina. Selecione a composicao que mais combina com sua oferta.'
            : 'Each layout changes the page hierarchy. Select the composition that best fits your offer.'}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {LAYOUTS.map((layout) => {
          const selected = config.layout === layout.key;

          return (
            <Grid key={layout.key} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card sx={getGlassCardSx(darkMode, selected, config.corPrimaria)}>
                <CardActionArea
                  onClick={() => setLayout(layout.key)}
                  sx={{
                    height: '100%',
                    backgroundColor: 'transparent',
                    '&:hover': { backgroundColor: 'transparent' },
                  }}
                >
                  <CardContent sx={{ p: 3.5 }}>
                    <Box sx={{ height: 124, mb: 2.5 }}>{previewBlock(layout.key)}</Box>
                    <Typography variant="h6" sx={{ color: palette.textMain }}>
                      {layout.label[language]}
                    </Typography>
                    <Typography variant="body2" sx={{ ...getMutedTextSx(palette), mt: 1 }}>
                      {layout.descricao[language]}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default StepLayout;
