import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    primary: { main: '#244c9c', dark: '#173775', contrastText: '#fff' },
    background: { default: '#f5f7fb', paper: '#fff' },
    text: { primary: '#17243e', secondary: '#4e5e75' },
    divider: '#dce4ef',
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    h1: { fontWeight: 760, letterSpacing: '-0.045em', lineHeight: 1.07 },
    h2: { fontWeight: 730, letterSpacing: '-0.025em' },
    h3: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 690 },
  },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
  },
});
