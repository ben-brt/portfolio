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
  palette: {
    mode: 'dark',
    primary: { main: colors.accent },
    background: { default: colors.bg, paper: colors.bg },
    text: { primary: colors.textBright, secondary: colors.text },
  },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    body1: { fontSize: '1rem', lineHeight: 1.65, color: colors.text },
    body2: { fontSize: '0.875rem', lineHeight: 1.6, color: colors.text },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: { backgroundColor: colors.bg, color: colors.text },
        '::selection': { backgroundColor: colors.accent, color: colors.bg },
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
