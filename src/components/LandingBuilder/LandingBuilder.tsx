import React, { useEffect, useMemo, useState } from 'react';
import {
  AppBar,
  Box,
  Button,
  CssBaseline,
  Fab,
  IconButton,
  Paper,
  Step,
  StepLabel,
  Stepper,
  Toolbar,
  Typography,
} from '@mui/material';
import { ThemeProvider, alpha } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import HomeIcon from '@mui/icons-material/Home';
import LightModeIcon from '@mui/icons-material/LightMode';

import LandingDemo from './LandingDemo';
import { LandingBuilderProvider, useLandingBuilder } from './LandingBuilderContext';
import LandingPreview from './LandingPreview';
import StepEstiloVisual from './steps/StepEstiloVisual';
import StepImagens from './steps/StepImagens';
import StepLayout from './steps/StepLayout';
import StepTipoNegocio from './steps/StepTipoNegocio';
import {
  getBackdropGridSx,
  createLandingBuilderTheme,
  getGlassPanelSx,
  getGlowSx,
  getGridOverlaySx,
  getPrimaryButtonSx,
  getSecondaryButtonSx,
  getShellBackgroundSx,
  getThemePalette,
} from './visualIdentity';

const steps = [
  { label: 'Tipo de Negocio', component: <StepTipoNegocio /> },
  { label: 'Estilo visual', component: <StepEstiloVisual /> },
  { label: 'Layout', component: <StepLayout /> },
  { label: 'Imagens e conteudo', component: <StepImagens /> },
  { label: 'Preview', component: <LandingPreview /> },
];

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => void;
};

const runThemeTransition = (nextDarkMode: boolean, setDarkMode: (dark: boolean) => void) => {
  if (typeof window === 'undefined') {
    setDarkMode(nextDarkMode);
    return;
  }

  const canAnimate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const documentWithTransition = document as DocumentWithTransition;

  if (canAnimate && documentWithTransition.startViewTransition) {
    documentWithTransition.startViewTransition(() => {
      setDarkMode(nextDarkMode);
    });
    return;
  }

  setDarkMode(nextDarkMode);
};

const canProceed = (step: number, config: { tipoNegocio: unknown; estiloVisual: unknown; layout: unknown }) => {
  switch (step) {
    case 0:
      return Boolean(config.tipoNegocio);
    case 1:
      return Boolean(config.estiloVisual);
    case 2:
      return Boolean(config.layout);
    default:
      return true;
  }
};

interface BuilderHeaderProps {
  onBackToDemo: () => void;
  onToggleDarkMode: () => void;
}

const BuilderHeader: React.FC<BuilderHeaderProps> = ({ onBackToDemo, onToggleDarkMode }) => {
  const { config, darkMode } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        mx: 'auto',
        mt: { xs: 2, md: 3 },
        width: 'min(1180px, calc(100% - 24px))',
        background: palette.navBg,
        border: `1px solid ${palette.navBorder}`,
        boxShadow: 'none',
        backdropFilter: 'blur(18px)',
        borderRadius: '999px',
      }}
    >
      <Toolbar sx={{ minHeight: 72, px: { xs: 2, md: 3 }, justifyContent: 'space-between', gap: 2 }}>
        <Box onClick={onBackToDemo} sx={{ cursor: 'pointer' }}>
          <Typography variant="caption" sx={{ color: palette.accentSoft, letterSpacing: '0.16em' }}>
            Landing Builder
          </Typography>
          <Typography variant="h6" sx={{ color: palette.textMain }}>
            Templates com atmosfera premium
          </Typography>
        </Box>

        <IconButton
          onClick={onToggleDarkMode}
          sx={{
            color: palette.textMain,
            border: `1px solid ${palette.navBorder}`,
            backgroundColor: alpha(palette.textMain, darkMode ? 0.06 : 0.4),
            '&:hover': {
              backgroundColor: alpha(palette.textMain, darkMode ? 0.12 : 0.55),
            },
          }}
        >
          {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

const BuilderContent: React.FC<{ onBackToDemo: () => void }> = ({ onBackToDemo }) => {
  const { config, darkMode, nextStep, prevStep, reset, setDarkMode, step } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);
  const isPreview = step === steps.length - 1;
  const handleThemeToggle = () => runThemeTransition(!darkMode, setDarkMode);

  return (
    <Box sx={getShellBackgroundSx(darkMode, config.corPrimaria)}>
      <Box sx={getGridOverlaySx(darkMode, config.corPrimaria)} />
      <Box sx={getBackdropGridSx(darkMode, config.corPrimaria)} />
      <Box sx={getGlowSx(darkMode, 'left', config.corPrimaria)} />
      <Box sx={getGlowSx(darkMode, 'right', config.corPrimaria)} />

      <Box sx={{ position: 'relative', zIndex: 1, px: { xs: 2, md: 3 }, pb: { xs: 10, md: 6 } }}>
        <BuilderHeader onBackToDemo={onBackToDemo} onToggleDarkMode={handleThemeToggle} />

        {!isPreview && (
          <Paper
            sx={{
              ...getGlassPanelSx(darkMode, false, config.corPrimaria),
              maxWidth: 1180,
              mx: 'auto',
              mt: 3,
              px: { xs: 2, md: 3 },
              py: 2.5,
            }}
          >
            <Stepper activeStep={step} alternativeLabel>
              {steps.slice(0, -1).map((item) => (
                <Step key={item.label} completed={step > steps.findIndex((stepItem) => stepItem.label === item.label)}>
                  <StepLabel
                    sx={{
                      '& .MuiStepLabel-label': {
                        color: palette.textMuted,
                        fontWeight: 500,
                      },
                      '& .MuiStepLabel-label.Mui-active': {
                        color: palette.textMain,
                        fontWeight: 700,
                      },
                      '& .MuiStepLabel-label.Mui-completed': {
                        color: palette.accentSoft,
                      },
                      '& .MuiStepIcon-root': {
                        color: alpha(palette.textMuted, 0.45),
                      },
                      '& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed': {
                        color: palette.accentMid,
                      },
                    }}
                  >
                    {item.label}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Paper>
        )}

        <Box sx={{ maxWidth: isPreview ? '100%' : 1180, mx: 'auto', mt: 3 }}>
          {steps[step].component}
        </Box>

        {!isPreview && (
          <Box
            sx={{
              maxWidth: 1180,
              mx: 'auto',
              mt: 3,
              display: 'flex',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              disabled={step === 0}
              onClick={prevStep}
              sx={getSecondaryButtonSx(darkMode, config.corPrimaria)}
            >
              Voltar
            </Button>

            <Button
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              disabled={!canProceed(step, config)}
              onClick={nextStep}
              sx={getPrimaryButtonSx(darkMode, config.corPrimaria)}
            >
              {step === steps.length - 2 ? 'Ver preview' : 'Proximo'}
            </Button>
          </Box>
        )}

        {isPreview && (
          <Fab
            onClick={() => {
              reset();
              onBackToDemo();
            }}
            sx={{
              position: 'fixed',
              right: 24,
              bottom: 24,
              ...getPrimaryButtonSx(darkMode, config.corPrimaria),
            }}
          >
            <HomeIcon />
          </Fab>
        )}
      </Box>
    </Box>
  );
};

const BuilderShell: React.FC = () => {
  const { config, darkMode, setDarkMode } = useLandingBuilder();
  const [showDemo, setShowDemo] = useState(true);
  const theme = useMemo(() => createLandingBuilderTheme(darkMode, config.corPrimaria, config.estiloVisual), [config.corPrimaria, config.estiloVisual, darkMode]);
  const handleThemeToggle = () => runThemeTransition(!darkMode, setDarkMode);

  useEffect(() => {
    document.documentElement.style.colorScheme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {showDemo ? (
        <LandingDemo onStart={() => setShowDemo(false)} onToggleDarkMode={handleThemeToggle} />
      ) : (
        <BuilderContent onBackToDemo={() => setShowDemo(true)} />
      )}
    </ThemeProvider>
  );
};

const LandingBuilder: React.FC = () => (
  <LandingBuilderProvider>
    <BuilderShell />
  </LandingBuilderProvider>
);

export default LandingBuilder;
