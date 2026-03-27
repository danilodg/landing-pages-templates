import React, { useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Grid,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';

import { useLandingBuilder } from '../LandingBuilderContext';
import type { ImagemUpload } from '../types';
import {
  getGlassCardSx,
  getGlassPanelSx,
  getInputSx,
  getMutedTextSx,
  getSectionLabelSx,
  getSectionTitleSx,
  getThemePalette,
} from '../visualIdentity';

const tiposImagem = [
  { key: 'hero', label: { pt: 'Imagem hero', en: 'Hero image' }, descricao: { pt: 'Banner principal da abertura', en: 'Main opening banner' } },
  { key: 'logo', label: { pt: 'Logo', en: 'Logo' }, descricao: { pt: 'Marca ou assinatura visual', en: 'Brand mark or visual signature' } },
  { key: 'galeria', label: { pt: 'Galeria', en: 'Gallery' }, descricao: { pt: 'Fotos de ambiente, equipe ou portfolio', en: 'Photos of space, team or portfolio' } },
  { key: 'produto', label: { pt: 'Produtos', en: 'Products' }, descricao: { pt: 'Imagens para cards e vitrines', en: 'Images for cards and showcases' } },
  { key: 'depoimento', label: { pt: 'Depoimentos', en: 'Testimonials' }, descricao: { pt: 'Pessoas ou marcas atendidas', en: 'People or brands served' } },
  { key: 'banner', label: { pt: 'Banner secundario', en: 'Secondary banner' }, descricao: { pt: 'Pecas extras para reforco visual', en: 'Extra assets for visual support' } },
];

const StepImagens: React.FC = () => {
  const { addImagem, config, darkMode, language, removeImagem, setCtaTexto, setDescricao, setSubtitulo, setTitulo } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);

  const handleUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>, tipo: ImagemUpload['tipo']) => {
      const files = event.target.files;
      if (!files) {
        return;
      }

      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          addImagem({
            id: `${tipo}-${Date.now()}-${Math.random()}`,
            file,
            preview: reader.result as string,
            tipo,
          });
        };
        reader.readAsDataURL(file);
      });
    },
    [addImagem],
  );

  const imagesByType = (tipo: ImagemUpload['tipo']) => config.imagens.filter((image) => image.tipo === tipo);

  return (
    <Box sx={{ px: { xs: 1, md: 0 }, py: { xs: 2, md: 3 } }}>
      <Box sx={{ textAlign: 'center', mb: 4.5 }}>
        <Typography sx={{ ...getSectionLabelSx(darkMode, config.corPrimaria), justifyContent: 'center' }}>{language === 'pt' ? 'Etapa 4' : 'Step 4'}</Typography>
        <Typography variant="h2" sx={{ ...getSectionTitleSx(palette), mt: 2 }}>
          {language === 'pt' ? 'Personalize textos e imagens.' : 'Customize text and images.'}
        </Typography>
        <Typography variant="body1" sx={{ ...getMutedTextSx(palette), mt: 1.5, maxWidth: 680, mx: 'auto' }}>
          {language === 'pt'
            ? 'Preencha a narrativa principal e envie os ativos visuais que vao dar personalidade ao preview final.'
            : 'Fill in the main narrative and upload the visual assets that will give personality to the final preview.'}
        </Typography>
      </Box>

      <Box sx={{ ...getGlassPanelSx(darkMode, false, config.corPrimaria), p: { xs: 2.5, md: 3.5 }, mb: 3.5 }}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField fullWidth label={language === 'pt' ? 'Titulo principal' : 'Main title'} value={config.titulo} onChange={(event) => setTitulo(event.target.value)} sx={getInputSx(darkMode, config.corPrimaria)} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField fullWidth label={language === 'pt' ? 'Subtitulo' : 'Subtitle'} value={config.subtitulo} onChange={(event) => setSubtitulo(event.target.value)} sx={getInputSx(darkMode, config.corPrimaria)} />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField fullWidth multiline rows={4} label={language === 'pt' ? 'Descricao' : 'Description'} value={config.descricao} onChange={(event) => setDescricao(event.target.value)} sx={getInputSx(darkMode, config.corPrimaria)} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField fullWidth label={language === 'pt' ? 'Texto do CTA' : 'CTA text'} value={config.ctaTexto} onChange={(event) => setCtaTexto(event.target.value)} sx={getInputSx(darkMode, config.corPrimaria)} />
          </Grid>
        </Grid>
      </Box>

      <Grid container spacing={3}>
        {tiposImagem.map((tipo) => {
          const images = imagesByType(tipo.key as ImagemUpload['tipo']);

          return (
            <Grid key={tipo.key} size={{ xs: 12, md: 6 }}>
              <Card sx={getGlassCardSx(darkMode, false, config.corPrimaria)}>
                <CardContent sx={{ p: 3.5 }}>
                  <Typography variant="h6" sx={{ color: palette.textMain }}>
                    {tipo.label[language]}
                  </Typography>
                  <Typography variant="body2" sx={{ ...getMutedTextSx(palette), mt: 0.75, mb: 2 }}>
                    {tipo.descricao[language]}
                  </Typography>

                  <Box
                    component="label"
                    sx={{
                      display: 'flex',
                      minHeight: 144,
                      cursor: 'pointer',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '24px',
                      border: `1px dashed ${palette.cardBorder}`,
                      backgroundColor: palette.chipBg,
                      transition: 'border-color 220ms ease, transform 220ms ease',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        borderColor: palette.accentLine,
                      },
                    }}
                  >
                    <input hidden multiple accept="image/*" type="file" onChange={(event) => handleUpload(event, tipo.key as ImagemUpload['tipo'])} />
                    <CloudUploadIcon sx={{ color: palette.accentSoft, fontSize: 42 }} />
                    <Typography variant="body2" sx={{ ...getMutedTextSx(palette), mt: 1 }}>
                      {language === 'pt' ? 'Clique para enviar arquivos' : 'Click to upload files'}
                    </Typography>
                  </Box>

                  {images.length > 0 && (
                    <Grid container spacing={1.5} sx={{ mt: 2 }}>
                      {images.map((image) => (
                        <Grid key={image.id} size={6}>
                          <Box sx={{ position: 'relative' }}>
                            <CardMedia component="img" image={image.preview} height="112" sx={{ borderRadius: '18px' }} />
                            <IconButton
                              size="small"
                              onClick={() => removeImagem(image.id)}
                              sx={{
                                position: 'absolute',
                                top: 8,
                                right: 8,
                                color: '#fff',
                                backgroundColor: 'rgba(5,9,22,0.55)',
                              }}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  )}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default StepImagens;
