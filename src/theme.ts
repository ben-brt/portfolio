import { createTheme } from '@mui/material/styles';

export const colors = {
  bg: '#0f172a',
  text: '#94a3b8',
  textBright: '#e2e8f0',
  accent: '#5eead4',
  accentBg: 'rgba(45, 212, 191, 0.1)',
  cardHover: 'rgba(30, 41, 59, 0.5)',
};

export const theme = createTheme({
  breakpoints: {
    values: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280 },
  },
  palette: {
    mode: 'dark',
    primary: { main: colors.accent },
    background: { default: colors.bg, paper: colors.bg },
    text: { primary: colors.textBright, secondary: colors.text },
  },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    body1: { fontSize: '1rem', lineHeight: 1.625, color: colors.text },
    body2: { fontSize: '0.875rem', lineHeight: 1.5, color: colors.text },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: { backgroundColor: colors.bg, color: colors.text, lineHeight: 1.625 },
        '::selection': { backgroundColor: colors.accent, color: colors.bg },
        '@keyframes reveal': {
          from: { opacity: 0, filter: 'blur(4px)', transform: 'translateY(10px)' },
          to: { opacity: 1, filter: 'blur(0)', transform: 'translateY(0)' },
        },
        '@media (prefers-reduced-motion: reduce)': {
          html: { scrollBehavior: 'auto' },
        },
      },
    },
    MuiLink: {
      defaultProps: { underline: 'none' },
    },
  },
});

/** Grille 8 colonnes des listes (date sur 2 colonnes, contenu sur 6). */
export const rowGrid = {
  display: 'grid',
  gridTemplateColumns: { sm: 'repeat(8, minmax(0, 1fr))' },
  columnGap: { sm: '32px', md: '16px' },
  '& > .row-meta': { gridColumn: { sm: 'span 2' } },
  '& > .row-body': { gridColumn: { sm: 'span 6' } },
} as const;

/**
 * Animation d'entrée : l'élément apparaît en fondu, se défloute et remonte de 10px.
 * `step` décale le départ (70 ms par pas, plafonné) pour enchaîner les éléments les uns après les autres.
 * `backwards` applique l'état de départ pendant le délai, puis rend la main aux styles de l'élément
 * une fois l'animation finie (le survol qui atténue les expériences continue donc de fonctionner).
 */
export const reveal = (step: number) =>
  ({
    animation: 'reveal 0.7s cubic-bezier(0.16, 1, 0.3, 1) backwards',
    animationDelay: `${Math.min(step, 12) * 70}ms`,
    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  }) as const;

/** Libellé de date / catégorie en petites capitales. */
export const metaLabel = {
  mt: '4px',
  mb: '8px',
  fontSize: '12px',
  lineHeight: '16px',
  fontWeight: 600,
  letterSpacing: '0.025em',
  textTransform: 'uppercase',
  color: '#64748b',
} as const;
