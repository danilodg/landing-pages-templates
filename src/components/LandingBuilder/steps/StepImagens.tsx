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
  { key: 'hero', label: 'Imagem hero', descricao: 'Banner principal da abertura' },
  { key: 'logo', label: 'Logo', descricao: 'Marca ou assinatura visual' },
  { key: 'galeria', label: 'Galeria', descricao: 'Fotos de ambiente, equipe ou portfolio' },
  { key: 'produto', label: 'Produtos', descricao: 'Imagens para cards e vitrines' },
  { key: 'depoimento', label: 'Depoimentos', descricao: 'Pessoas ou marcas atendidas' },
  { key: 'banner', label: 'Banner secundario', descricao: 'Pecas extras para reforco visual' },
];

const StepImagens: React.FC = () => {
  const { addImagem, config, darkMode, removeImagem, setCtaTexto, setDescricao, setSubtitulo, setTitulo } = useLandingBuilder();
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
        <Typography sx={{ ...getSectionLabelSx(darkMode, config.corPrimaria), justifyContent: 'center' }}>Etapa 4</Typography>
        <Typography variant="h2" sx={{ ...getSectionTitleSx(palette), mt: 2 }}>
          Personalize textos e imagens.
        </Typography>
        <Typography variant="body1" sx={{ ...getMutedTextSx(palette), mt: 1.5, maxWidth: 680, mx: 'auto' }}>
          Preencha a narrativa principal e envie os ativos visuais que vao dar personalidade ao preview final.
        </Typography>
      </Box>

      <Box sx={{ ...getGlassPanelSx(darkMode, false, config.corPrimaria), p: { xs: 2.5, md: 3.5 }, mb: 3.5 }}>
        <Grid container spacing={2.5}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField fullWidth label="Titulo principal" value={config.titulo} onChange={(event) => setTitulo(event.target.value)} sx={getInputSx(darkMode, config.corPrimaria)} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField fullWidth label="Subtitulo" value={config.subtitulo} onChange={(event) => setSubtitulo(event.target.value)} sx={getInputSx(darkMode, config.corPrimaria)} />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <TextField fullWidth multiline rows={4} label="Descricao" value={config.descricao} onChange={(event) => setDescricao(event.target.value)} sx={getInputSx(darkMode, config.corPrimaria)} />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField fullWidth label="Texto do CTA" value={config.ctaTexto} onChange={(event) => setCtaTexto(event.target.value)} sx={getInputSx(darkMode, config.corPrimaria)} />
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
                    {tipo.label}
                  </Typography>
                  <Typography variant="body2" sx={{ ...getMutedTextSx(palette), mt: 0.75, mb: 2 }}>
                    {tipo.descricao}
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
                      Clique para enviar arquivos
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
