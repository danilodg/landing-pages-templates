import React from 'react';
import { Box, Card, CardActionArea, CardContent, Grid, Typography } from '@mui/material';

import { useLandingBuilder } from '../LandingBuilderContext';
import { TIPOS_NEGOCIO } from '../types';
import { getGlassCardSx, getMutedTextSx, getSectionLabelSx, getSectionTitleSx, getThemePalette } from '../visualIdentity';

const StepTipoNegocio: React.FC = () => {
  const { config, darkMode, language, setTipoNegocio } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);

  return (
    <Box sx={{ px: { xs: 1, md: 0 }, py: { xs: 2, md: 3 } }}>
      <Box sx={{ textAlign: 'center', mb: 4.5 }}>
        <Typography sx={{ ...getSectionLabelSx(darkMode, config.corPrimaria), justifyContent: 'center' }}>{language === 'pt' ? 'Etapa 1' : 'Step 1'}</Typography>
        <Typography variant="h2" sx={{ ...getSectionTitleSx(palette), mt: 2 }}>
          {language === 'pt' ? 'Qual o contexto da sua landing?' : 'What is the context of your landing page?'}
        </Typography>
        <Typography variant="body1" sx={{ ...getMutedTextSx(palette), mt: 1.5, maxWidth: 640, mx: 'auto' }}>
          {language === 'pt'
            ? 'Escolha a categoria que mais se aproxima do seu negocio para orientar estrutura, textos e exemplos do preview.'
            : 'Choose the category that best matches your business to guide structure, copy and preview examples.'}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {TIPOS_NEGOCIO.map((tipo) => {
          const selected = config.tipoNegocio === tipo.key;

          return (
            <Grid key={tipo.key} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card sx={getGlassCardSx(darkMode, selected, config.corPrimaria)}>
                <CardActionArea
                  onClick={() => setTipoNegocio(tipo.key)}
                  sx={{
                    height: '100%',
                    backgroundColor: 'transparent',
                    '&:hover': { backgroundColor: 'transparent' },
                  }}
                >
                  <CardContent sx={{ p: 3.5 }}>
                    <Typography variant="h3">{tipo.icon}</Typography>
                    <Typography variant="h5" sx={{ color: palette.textMain, mt: 2 }}>
                      {tipo.label[language]}
                    </Typography>
                    <Typography variant="body2" sx={{ ...getMutedTextSx(palette), mt: 1.25 }}>
                      {tipo.descricao[language]}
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

export default StepTipoNegocio;
