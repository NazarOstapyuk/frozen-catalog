import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  breakpoints: {
    values: { xs: 0, sm: 640, md: 1024, lg: 1280, xl: 1536 },
  },
  palette: {
    background: {
      default: '#F4F5F3',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#16181D',
      secondary: '#5C6068',
      disabled: '#9AA0A8',
    },
    primary: {
      main: '#1E40C0',
      dark: '#16319A',
      light: '#E7ECFB',
      contrastText: '#FFFFFF',
    },
    divider: 'rgba(22,24,29,0.10)',
  },
  typography: {
    fontFamily: 'var(--font-manrope), system-ui, sans-serif',
    h1: { fontSize: 'inherit', fontWeight: 'inherit', lineHeight: 'inherit', letterSpacing: 'inherit' },
    h2: { fontSize: 'inherit', fontWeight: 'inherit', lineHeight: 'inherit', letterSpacing: 'inherit' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @keyframes sheetIn {
          from { transform: translateY(101%); }
          to   { transform: translateY(0); }
        }
        @keyframes scrimIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        *, *::before, *::after { box-sizing: border-box; }
      `,
    },
  },
});

export default theme;
