import React, { useEffect, useMemo, useState } from 'react';
import {
  AppBar,
  Box,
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
import { Button as AuralithButton } from 'auralith-ui';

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
  getShellBackgroundSx,
  getThemePalette,
} from './visualIdentity';
import type { Language } from './types';

const steps = [
  { key: 'business', component: <StepTipoNegocio /> },
  { key: 'style', component: <StepEstiloVisual /> },
  { key: 'layout', component: <StepLayout /> },
  { key: 'assets', component: <StepImagens /> },
  { key: 'preview', component: <LandingPreview /> },
] as const;

const uiCopy = {
  pt: {
    brandLabel: 'Landing Builder',
    brandTitle: 'Templates com atmosfera premium',
    themeLight: 'Light',
    themeDark: 'Dark',
    languageLabel: 'Idioma',
    stepLabels: { business: 'Tipo de Negocio', style: 'Estilo visual', layout: 'Layout', assets: 'Imagens e conteudo', preview: 'Preview' },
    back: 'Voltar',
    next: 'Proximo',
    preview: 'Ver preview',
  },
  en: {
    brandLabel: 'Landing Builder',
    brandTitle: 'Templates with premium atmosphere',
    themeLight: 'Light',
    themeDark: 'Dark',
    languageLabel: 'Language',
    stepLabels: { business: 'Business Type', style: 'Visual Style', layout: 'Layout', assets: 'Images and Content', preview: 'Preview' },
    back: 'Back',
    next: 'Next',
    preview: 'See preview',
  },
} as const;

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
  const { config, darkMode, language } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);
  const copy = uiCopy[language];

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
            {copy.brandLabel}
          </Typography>
          <Typography variant="h6" sx={{ color: palette.textMain }}>
            {copy.brandTitle}
          </Typography>
        </Box>

        <IconButton
          onClick={onToggleDarkMode}
          sx={{
            display: { xs: 'inline-flex', lg: 'none' },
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

const BuilderContent: React.FC<{ onBackToDemo: () => void }> = ({ onBackToDemo }) => {
  const { config, darkMode, language, nextStep, prevStep, reset, setDarkMode, setLanguage, step } = useLandingBuilder();
  const palette = getThemePalette(darkMode, config.corPrimaria);
  const isPreview = step === steps.length - 1;
  const handleThemeToggle = () => runThemeTransition(!darkMode, setDarkMode);
  const copy = uiCopy[language];
  const accentGradient = `linear-gradient(135deg,${palette.accentStart},${palette.accentMid} 55%,${palette.accentEnd})`;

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
        <FloatingThemeButton darkMode={darkMode} onToggleDarkMode={handleThemeToggle} themeLabel={darkMode ? copy.themeLight : copy.themeDark} accentGradient={accentGradient} accentShadow={palette.accentShadow} borderColor={palette.panelBorder} />
        <FloatingLanguageSelector language={language} label={copy.languageLabel} onSelectLanguage={setLanguage} accentGradient={accentGradient} accentShadow={palette.accentShadow} />
      </Box>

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
                <Step key={item.key} completed={step > steps.findIndex((stepItem) => stepItem.key === item.key)}>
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
                    {copy.stepLabels[item.key]}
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
              flexDirection: { xs: 'column-reverse', sm: 'row' },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <AuralithButton
              disabled={step === 0}
              onClick={prevStep}
              style={{ minHeight: 48, minWidth: 160, justifyContent: 'center', paddingInline: 16 }}
              type="button"
              variant="secondary"
            >
              <ArrowBackIcon fontSize="small" />
              {copy.back}
            </AuralithButton>

            <AuralithButton
              disabled={!canProceed(step, config)}
              onClick={nextStep}
              style={{ minHeight: 48, minWidth: 200, justifyContent: 'center', paddingInline: 20 }}
              type="button"
            >
              {step === steps.length - 2 ? copy.preview : copy.next}
              <ArrowForwardIcon fontSize="small" />
            </AuralithButton>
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
