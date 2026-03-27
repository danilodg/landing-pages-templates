import { alpha, createTheme } from '@mui/material/styles';

import type { Theme } from '@mui/material/styles';

import type { CorPrimaria, EstiloVisual } from './types';

type BrandPalette = {
  pageBg: string;
  pageGradient: string;
  radial: string;
  grid: string;
  glowLeft: string;
  glowRight: string;
  textMain: string;
  textSoft: string;
  textMuted: string;
  panelBorder: string;
  panelBg: string;
  panelShadow: string;
  cardBorder: string;
  cardBg: string;
  cardShadow: string;
  inputBg: string;
  inputBorder: string;
  navBg: string;
  navBorder: string;
  chipBg: string;
  chipBorder: string;
  buttonSecondaryBg: string;
  buttonSecondaryBorder: string;
  buttonSecondaryText: string;
  accentSoft: string;
  accentLine: string;
  accentStart: string;
  accentMid: string;
  accentEnd: string;
  accentShadow: string;
};

const brandPalettes: Record<'dark' | 'light', BrandPalette> = {
  dark: {
    pageBg: '#050916',
    pageGradient: 'linear-gradient(180deg,#040716 0%,#071028 45%,#060917 100%)',
    radial: 'rgba(37,60,148,0.45)',
    grid: 'rgba(112,151,255,0.07)',
    glowLeft: 'rgba(72,205,255,0.42)',
    glowRight: 'rgba(138,92,255,0.34)',
    textMain: '#f8fbff',
    textSoft: '#c5d0ef',
    textMuted: '#94a3c7',
    panelBorder: 'rgba(255,255,255,0.08)',
    panelBg: 'linear-gradient(180deg,rgba(18,29,76,0.76),rgba(8,14,37,0.62))',
    panelShadow:
      'inset 0 1px 0 rgba(255,255,255,0.08),0 28px 80px rgba(2,6,20,0.45),0 0 0 1px rgba(59,87,180,0.12)',
    cardBorder: 'rgba(127,160,255,0.18)',
    cardBg: 'linear-gradient(180deg,rgba(29,45,108,0.34),rgba(8,14,37,0.18))',
    cardShadow:
      'inset 0 1px 0 rgba(255,255,255,0.12),0 18px 60px rgba(7,12,32,0.38)',
    inputBg: 'rgba(9,16,43,0.52)',
    inputBorder: 'rgba(255,255,255,0.1)',
    navBg: 'transparent',
    navBorder: 'rgba(255,255,255,0.08)',
    chipBg: 'transparent',
    chipBorder: 'rgba(122,151,255,0.16)',
    buttonSecondaryBg: 'transparent',
    buttonSecondaryBorder: 'rgba(126,162,255,0.18)',
    buttonSecondaryText: '#eef4ff',
    accentSoft: '#9be8ff',
    accentLine: '#7ee7ff',
    accentStart: '#6fe0ff',
    accentMid: '#687eff',
    accentEnd: '#8b66ff',
    accentShadow: 'rgba(72,133,255,0.35)',
  },
  light: {
    pageBg: '#edf4ff',
    pageGradient: 'linear-gradient(180deg,#f9fbff 0%,#edf4ff 42%,#e4eeff 100%)',
    radial: 'rgba(87,151,255,0.22)',
    grid: 'rgba(74,113,205,0.08)',
    glowLeft: 'rgba(98,201,255,0.24)',
    glowRight: 'rgba(131,118,255,0.18)',
    textMain: '#13203f',
    textSoft: '#42557d',
    textMuted: '#607297',
    panelBorder: 'rgba(130,155,222,0.16)',
    panelBg: 'linear-gradient(180deg,rgba(255,255,255,0.82),rgba(232,240,255,0.74))',
    panelShadow:
      'inset 0 1px 0 rgba(255,255,255,0.8),0 24px 70px rgba(84,113,173,0.14),0 0 0 1px rgba(132,161,226,0.1)',
    cardBorder: 'rgba(126,156,226,0.18)',
    cardBg: 'linear-gradient(180deg,rgba(255,255,255,0.62),rgba(232,240,255,0.42))',
    cardShadow:
      'inset 0 1px 0 rgba(255,255,255,0.95),0 16px 40px rgba(90,118,170,0.14),0 0 24px rgba(133,188,255,0.14)',
    inputBg: 'rgba(255,255,255,0.84)',
    inputBorder: 'rgba(126,156,226,0.2)',
    navBg: 'transparent',
    navBorder: 'rgba(141,166,232,0.16)',
    chipBg: 'transparent',
    chipBorder: 'rgba(122,151,255,0.18)',
    buttonSecondaryBg: 'transparent',
    buttonSecondaryBorder: 'rgba(121,148,222,0.18)',
    buttonSecondaryText: '#17305f',
    accentSoft: '#1b78d4',
    accentLine: '#49a6ff',
    accentStart: '#38bdf8',
    accentMid: '#4f7cff',
    accentEnd: '#7c69ff',
    accentShadow: 'rgba(88,137,255,0.24)',
  },
};

const primaryAccents: Record<CorPrimaria, { solid: string; soft: string; start: string; mid: string; end: string; gradient: string }> = {
  blue: { solid: '#49a6ff', soft: '#9be8ff', start: '#6fe0ff', mid: '#687eff', end: '#8b66ff', gradient: 'linear-gradient(135deg,#6fe0ff,#687eff 55%,#8b66ff)' },
  green: { solid: '#4fd1a1', soft: '#b2ffe2', start: '#7df5c1', mid: '#37c58f', end: '#1f8f83', gradient: 'linear-gradient(135deg,#7df5c1,#37c58f 55%,#1f8f83)' },
  red: { solid: '#ff7373', soft: '#ffd4d4', start: '#ff9b8c', mid: '#ff7373', end: '#d84d7a', gradient: 'linear-gradient(135deg,#ff9b8c,#ff7373 55%,#d84d7a)' },
  purple: { solid: '#9f7cff', soft: '#e0d3ff', start: '#a78bfa', mid: '#7c69ff', end: '#5468ff', gradient: 'linear-gradient(135deg,#a78bfa,#7c69ff 55%,#5468ff)' },
  orange: { solid: '#ff9a57', soft: '#ffe0c8', start: '#ffbf69', mid: '#ff8a57', end: '#ff5f6d', gradient: 'linear-gradient(135deg,#ffbf69,#ff8a57 55%,#ff5f6d)' },
  teal: { solid: '#35c8c8', soft: '#c4fffb', start: '#6fe0ff', mid: '#35c8c8', end: '#1d9eb6', gradient: 'linear-gradient(135deg,#6fe0ff,#35c8c8 55%,#1d9eb6)' },
  pink: { solid: '#ff6ea8', soft: '#ffd7e7', start: '#ff92c2', mid: '#ff6ea8', end: '#9f7cff', gradient: 'linear-gradient(135deg,#ff92c2,#ff6ea8 55%,#9f7cff)' },
  indigo: { solid: '#6f88ff', soft: '#d5ddff', start: '#8ea2ff', mid: '#6f88ff', end: '#4f7cff', gradient: 'linear-gradient(135deg,#8ea2ff,#6f88ff 55%,#4f7cff)' },
};

export const getBrandPalette = (darkMode: boolean) =>
  darkMode ? brandPalettes.dark : brandPalettes.light;

export const getPrimaryAccent = (cor: CorPrimaria) => primaryAccents[cor];

export const getThemePalette = (darkMode: boolean, cor?: CorPrimaria): BrandPalette => {
  const base = getBrandPalette(darkMode);

  if (!cor) {
    return base;
  }

  const accent = getPrimaryAccent(cor);

  return {
    ...base,
    glowLeft: alpha(accent.start, darkMode ? 0.3 : 0.18),
    glowRight: alpha(accent.end, darkMode ? 0.24 : 0.14),
      panelBorder: alpha(accent.solid, darkMode ? 0.16 : 0.14),
      cardBorder: alpha(accent.solid, darkMode ? 0.18 : 0.16),
      inputBorder: alpha(accent.solid, darkMode ? 0.2 : 0.18),
      navBorder: alpha(accent.solid, darkMode ? 0.14 : 0.12),
      chipBorder: alpha(accent.solid, darkMode ? 0.2 : 0.18),
      buttonSecondaryBorder: alpha(accent.solid, darkMode ? 0.16 : 0.14),
    accentSoft: accent.soft,
    accentLine: accent.solid,
    accentStart: accent.start,
    accentMid: accent.mid,
    accentEnd: accent.end,
    accentShadow: alpha(accent.solid, darkMode ? 0.34 : 0.24),
  };
};

export const getVisualStyleTheme = (estiloVisual?: EstiloVisual | null) => {
  switch (estiloVisual) {
    case 'minimalista':
      return {
        titleFont: 'Outfit, Segoe UI, sans-serif',
        bodyFont: 'Outfit, Segoe UI, sans-serif',
        radius: 14,
        titleWeight: 600,
        titleTracking: '-0.02em',
      };
    case 'corporativo':
      return {
        titleFont: 'Outfit, Segoe UI, sans-serif',
        bodyFont: 'Outfit, Segoe UI, sans-serif',
        radius: 8,
        titleWeight: 600,
        titleTracking: '-0.01em',
      };
    case 'classico':
      return {
        titleFont: 'Outfit, Segoe UI, sans-serif',
        bodyFont: 'Outfit, Segoe UI, sans-serif',
        radius: 18,
        titleWeight: 600,
        titleTracking: '-0.015em',
      };
    case 'vibrante':
      return {
        titleFont: 'Space Grotesk, Trebuchet MS, sans-serif',
        bodyFont: 'Outfit, Segoe UI, sans-serif',
        radius: 30,
        titleWeight: 700,
        titleTracking: '-0.05em',
      };
    case 'criativo':
      return {
        titleFont: 'Space Grotesk, Trebuchet MS, sans-serif',
        bodyFont: 'Outfit, Segoe UI, sans-serif',
        radius: 34,
        titleWeight: 700,
        titleTracking: '-0.045em',
      };
    case 'moderno':
    default:
      return {
        titleFont: 'Space Grotesk, Trebuchet MS, sans-serif',
        bodyFont: 'Outfit, Segoe UI, sans-serif',
        radius: 28,
        titleWeight: 700,
        titleTracking: '-0.04em',
      };
  }
};

export const createLandingBuilderTheme = (darkMode: boolean, cor?: CorPrimaria, estiloVisual?: EstiloVisual | null) => {
  const palette = getThemePalette(darkMode, cor);
  const accent = cor ? getPrimaryAccent(cor) : null;
  const primaryMain = accent?.solid ?? palette.accentMid;
  const secondaryMain = accent?.soft ?? palette.accentStart;
  const visualStyle = getVisualStyleTheme(estiloVisual);

  return createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: { main: primaryMain },
      secondary: { main: secondaryMain },
      background: {
        default: palette.pageBg,
        paper: darkMode ? '#0d1532' : '#f7faff',
      },
      text: {
        primary: palette.textMain,
        secondary: palette.textSoft,
      },
    },
    shape: {
      borderRadius: visualStyle.radius,
    },
    typography: {
      fontFamily: visualStyle.bodyFont,
      h1: {
        fontFamily: visualStyle.titleFont,
        fontWeight: visualStyle.titleWeight,
        letterSpacing: visualStyle.titleTracking,
      },
      h2: {
        fontFamily: visualStyle.titleFont,
        fontWeight: visualStyle.titleWeight,
        letterSpacing: visualStyle.titleTracking,
      },
      h3: {
        fontFamily: visualStyle.titleFont,
        fontWeight: visualStyle.titleWeight,
        letterSpacing: visualStyle.titleTracking,
      },
      h4: {
        fontFamily: visualStyle.titleFont,
        fontWeight: visualStyle.titleWeight,
        letterSpacing: visualStyle.titleTracking,
      },
      h5: {
        fontFamily: visualStyle.titleFont,
        fontWeight: visualStyle.titleWeight,
      },
      h6: {
        fontFamily: visualStyle.titleFont,
        fontWeight: visualStyle.titleWeight,
      },
      button: {
        fontWeight: 600,
        textTransform: 'none',
      },
      caption: {
        fontFamily: 'IBM Plex Mono, monospace',
      },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            color: palette.textSoft,
            backgroundColor: palette.pageBg,
          },
          '::selection': {
            backgroundColor: alpha(primaryMain, 0.3),
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingInline: 22,
            paddingBlock: 12,
            boxShadow: 'none',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            background: 'transparent',
            backgroundColor: 'transparent',
            border: `1px solid ${palette.cardBorder}`,
            boxShadow: palette.cardShadow,
            backdropFilter: 'blur(22px)',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  });
};

export const getShellBackgroundSx = (darkMode: boolean, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);

  return {
    position: 'relative',
    minHeight: '100vh',
    overflow: 'hidden',
    isolation: 'isolate',
    color: palette.textSoft,
    backgroundColor: palette.pageBg,
  };
};

export const getGridOverlaySx = (darkMode: boolean, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);

  return {
    position: 'fixed',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 0,
    background: `radial-gradient(circle at top, ${palette.radial}, transparent 34%), ${palette.pageGradient}`,
  };
};

export const getBackdropGridSx = (darkMode: boolean, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);

  return {
    position: 'fixed',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 0,
    backgroundImage: `linear-gradient(${palette.grid} 1px, transparent 1px), linear-gradient(90deg, ${palette.grid} 1px, transparent 1px)`,
    backgroundSize: '72px 72px',
    opacity: 0.3,
    maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.35), transparent 85%)',
  };
};

export const getGlowSx = (darkMode: boolean, side: 'left' | 'right' | 'bottom-left' | 'bottom-right', cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);
  const accent = cor ? getPrimaryAccent(cor) : null;
  const primaryGlow = accent
    ? alpha(accent.solid, darkMode ? 0.24 : 0.16)
    : alpha(palette.accentMid, darkMode ? 0.2 : 0.14);
  const accentGlow = accent
    ? alpha(accent.start, darkMode ? 0.2 : 0.14)
    : alpha(palette.accentStart, darkMode ? 0.18 : 0.12);
  const glow = side === 'left'
    ? palette.glowLeft
    : side === 'right'
      ? palette.glowRight
      : side === 'bottom-left'
        ? primaryGlow
        : accentGlow;
  const position = side === 'left'
    ? '22% 28%'
    : side === 'right'
      ? '78% 28%'
      : side === 'bottom-left'
        ? '32% 84%'
        : '68% 84%';
  const stop = side === 'left' ? '28%' : side === 'right' ? '24%' : '30%';

  return {
    position: 'fixed',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 0,
    background: `radial-gradient(circle at ${position}, ${glow}, transparent ${stop})`,
    filter: side === 'bottom-left' || side === 'bottom-right' ? 'blur(72px)' : 'blur(58px)',
    opacity: side === 'bottom-left' || side === 'bottom-right' ? 0.7 : 0.9,
  };
};

export const getGlassPanelSx = (darkMode: boolean, selected = false, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);

  return {
    borderRadius: '28px',
    border: `1px solid ${selected ? palette.accentLine : palette.panelBorder}`,
    background: 'transparent',
    backgroundColor: 'transparent',
    boxShadow: palette.panelShadow,
    backdropFilter: 'blur(22px)',
  };
};

export const getGlassCardSx = (darkMode: boolean, selected = false, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);

  return {
    height: '100%',
    borderRadius: '28px',
    border: `1px solid ${selected ? palette.accentLine : palette.cardBorder}`,
    background: 'transparent',
    backgroundColor: 'transparent',
    boxShadow: palette.cardShadow,
    backdropFilter: 'blur(22px)',
    transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
    '&:hover': {
      transform: 'translateY(-4px)',
    },
  };
};

export const getSectionLabelSx = (darkMode: boolean, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);

  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 1.25,
    color: palette.accentSoft,
    textTransform: 'uppercase',
    letterSpacing: '0.18em',
    fontSize: '0.78rem',
    fontFamily: 'IBM Plex Mono, monospace',
    '&::before': {
      content: '""',
      width: 28,
      height: 1,
      background: `linear-gradient(90deg, ${palette.accentLine}, transparent)`,
    },
  };
};

export const getPrimaryButtonSx = (darkMode: boolean, cor?: CorPrimaria) => {
  const brandPalette = getBrandPalette(darkMode);
  const accentPalette = cor ? getPrimaryAccent(cor) : null;
  const background = accentPalette
    ? accentPalette.gradient
    : `linear-gradient(135deg, ${brandPalette.accentStart}, ${brandPalette.accentMid} 55%, ${brandPalette.accentEnd})`;
  const shadow = accentPalette ? alpha(accentPalette.solid, 0.32) : brandPalette.accentShadow;

  return {
    color: '#fff',
    background,
    backgroundImage: background,
    boxShadow: `0 14px 28px ${shadow}`,
    '&:hover': {
      background,
      backgroundImage: background,
      transform: 'translateY(-2px)',
      boxShadow: `0 18px 34px ${shadow}`,
    },
  };
};

export const getSecondaryButtonSx = (darkMode: boolean, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);

  return {
    color: palette.buttonSecondaryText,
    borderColor: palette.buttonSecondaryBorder,
    background: 'transparent',
    backgroundImage: 'none',
    '&:hover': {
      borderColor: palette.accentLine,
      background: 'transparent',
      backgroundImage: 'none',
      transform: 'translateY(-2px)',
    },
  };
};

export const getChipSx = (darkMode: boolean, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);
  const accent = cor ? getPrimaryAccent(cor) : null;

  return {
    borderRadius: 999,
    px: 1.4,
    py: 0.75,
    color: accent?.soft ?? palette.textSoft,
    border: `1px solid ${accent ? alpha(accent.solid, 0.28) : palette.chipBorder}`,
    backgroundColor: accent ? alpha(accent.solid, darkMode ? 0.16 : 0.12) : palette.chipBg,
    fontSize: '0.74rem',
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    fontFamily: 'IBM Plex Mono, monospace',
  };
};

export const getInputSx = (darkMode: boolean, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);
  const accentColor = cor ? getPrimaryAccent(cor).solid : palette.accentMid;

  return {
    '& .MuiOutlinedInput-root': {
      color: palette.textMain,
      backgroundColor: palette.inputBg,
      borderRadius: '20px',
      '& fieldset': {
        borderColor: palette.inputBorder,
      },
      '&:hover fieldset': {
        borderColor: alpha(accentColor, 0.7),
      },
      '&.Mui-focused fieldset': {
        borderColor: accentColor,
      },
    },
    '& .MuiInputLabel-root': {
      color: palette.textMuted,
    },
    '& .MuiInputLabel-root.Mui-focused': {
      color: accentColor,
    },
    '& .MuiInputBase-input::placeholder': {
      color: palette.textMuted,
      opacity: 1,
    },
  };
};

export const getSectionTitleSx = (palette: BrandPalette) => ({
  color: palette.textMain,
  fontSize: { xs: '2rem', md: '2.8rem' },
  lineHeight: 1.02,
  letterSpacing: '-0.04em',
});

export const getMutedTextSx = (palette: BrandPalette) => ({
  color: palette.textMuted,
  lineHeight: 1.7,
});

export const getMetricCardSx = (darkMode: boolean, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);
  const accent = cor ? getPrimaryAccent(cor).solid : palette.accentLine;

  return {
    ...getGlassCardSx(darkMode, false, cor),
    p: 2.5,
    borderColor: alpha(accent, 0.24),
  };
};

export const getMonoTextSx = (palette: BrandPalette) => ({
  fontFamily: 'IBM Plex Mono, monospace',
  color: palette.textMuted,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  fontSize: '0.78rem',
});

export const getDialogPaperSx = (darkMode: boolean, cor?: CorPrimaria) => {
  const palette = getThemePalette(darkMode, cor);

  return {
    ...getGlassPanelSx(darkMode, false, cor),
    background: palette.panelBg,
    overflow: 'hidden',
  };
};

export const getAccentLine = (theme: Theme, cor?: CorPrimaria) =>
  cor ? getPrimaryAccent(cor).solid : theme.palette.primary.main;
